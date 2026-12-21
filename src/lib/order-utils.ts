import { SERVICE_CATEGORIES, type ServiceItem } from "@/data/services";

export interface CustomerDetails {
  fullName: string;
  businessName: string;
  whatsapp: string;
  email: string;
  notes: string;
}

const SERVICE_MAP = new Map<string, ServiceItem>(
  SERVICE_CATEGORIES.flatMap((cat) => cat.items.map((item) => [item.id, item]))
);

export function resolveSelectedServices(serviceIds: unknown): {
  services: ServiceItem[];
  totalInr: number;
} {
  if (!Array.isArray(serviceIds) || serviceIds.length === 0) {
    return { services: [], totalInr: 0 };
  }

  const uniqueIds = Array.from(
    new Set(
      serviceIds.filter((id): id is string => typeof id === "string" && id.trim().length > 0)
    )
  );

  const services: ServiceItem[] = [];
  for (const id of uniqueIds) {
    const found = SERVICE_MAP.get(id);
    if (found) {
      services.push(found);
    }
  }

  const totalInr = services.reduce((sum, item) => sum + item.amountInr, 0);
  return { services, totalInr };
}

export function validateCustomerDetails(input: unknown): {
  ok: true;
  data: CustomerDetails;
} | {
  ok: false;
  error: string;
} {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Customer details are required." };
  }

  const raw = input as Record<string, unknown>;
  const fullName = typeof raw.fullName === "string" ? raw.fullName.trim() : "";
  const businessName =
    typeof raw.businessName === "string" ? raw.businessName.trim() : "";
  const whatsapp = typeof raw.whatsapp === "string" ? raw.whatsapp.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const notes = typeof raw.notes === "string" ? raw.notes.trim() : "";

  if (!fullName || !businessName || !whatsapp || !email) {
    return {
      ok: false,
      error: "Full Name, Business Name, WhatsApp Number, and Email are required.",
    };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  return {
    ok: true,
    data: { fullName, businessName, whatsapp, email, notes },
  };
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
