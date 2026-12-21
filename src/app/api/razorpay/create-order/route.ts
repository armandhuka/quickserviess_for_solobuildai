import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import {
  resolveSelectedServices,
  validateCustomerDetails,
} from "@/lib/order-utils";

export async function POST(request: Request) {
  try {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          error:
            "Payment gateway is not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const { services, totalInr } = resolveSelectedServices(body?.serviceIds);

    if (services.length === 0 || totalInr <= 0) {
      return NextResponse.json(
        { error: "Please select at least one valid service." },
        { status: 400 }
      );
    }

    const customerCheck = validateCustomerDetails(body?.customer);
    if (!customerCheck.ok) {
      return NextResponse.json(
        { error: customerCheck.error },
        { status: 400 }
      );
    }

    const customer = customerCheck.data;
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const serviceSummary = services.map((s) => s.name).join(", ");
    const order = await razorpay.orders.create({
      amount: totalInr * 100, // paise
      currency: "INR",
      receipt: `sb_${Date.now()}`,
      notes: {
        customerName: customer.fullName,
        businessName: customer.businessName,
        whatsapp: customer.whatsapp,
        email: customer.email,
        services: serviceSummary.slice(0, 250),
        customerNotes: customer.notes.slice(0, 250),
      },
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
    });
  } catch (error) {
    console.error("Razorpay create-order error:", error);
    return NextResponse.json(
      { error: "Unable to initiate payment. Please try again." },
      { status: 500 }
    );
  }
}
