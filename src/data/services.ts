export type CategoryId =
  | "digital-presence"
  | "business-operations"
  | "sales-marketing"
  | "ai-automation";

export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  amountInr: number;
  sla: string;
  benefit: string;
}

export interface ServiceCategory {
  id: CategoryId;
  code: string;
  microLabel: string;
  title: string;
  items: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "digital-presence",
    code: "01",
    microLabel: "DIGITAL PRESENCE",
    title: "Digital Presence Setups",
    items: [
      {
        id: "whatsapp-business-setup",
        name: "WhatsApp Business Setup",
        price: "₹2,999",
        amountInr: 2999,
        sla: "Same day",
        benefit: "Verified profile, product catalog & quick-reply greetings.",
      },
      {
        id: "google-business-profile-setup",
        name: "Google Business Profile Setup",
        price: "₹3,999",
        amountInr: 3999,
        sla: "24 hours",
        benefit: "Rank on Google Maps with optimized categories & photos.",
      },
      {
        id: "one-page-business-website",
        name: "One-page Business Website",
        price: "₹7,999",
        amountInr: 7999,
        sla: "48 hours",
        benefit: "Fast, mobile-ready company site built to convert.",
      },
      {
        id: "landing-page-setup",
        name: "Landing Page Setup",
        price: "₹5,999",
        amountInr: 5999,
        sla: "24–48 hours",
        benefit: "High-converting offer page with lead capture form.",
      },
      {
        id: "digital-business-card",
        name: "Digital Business Card",
        price: "₹999",
        amountInr: 999,
        sla: "Same day",
        benefit: "Shareable NFC/QR contact card with one-tap WhatsApp.",
      },
      {
        id: "online-product-catalogue",
        name: "Online Product Catalogue",
        price: "₹2,999",
        amountInr: 2999,
        sla: "24 hours",
        benefit: "Clean browseable storefront link ready for WhatsApp.",
      },
      {
        id: "business-email-setup",
        name: "Business Email Setup",
        price: "₹1,999",
        amountInr: 1999,
        sla: "Same day",
        benefit: "Branded @yourdomain.com inbox with SPF/DKIM setup.",
      },
      {
        id: "qr-menu-digital-menu",
        name: "QR Menu / Digital Menu",
        price: "₹1,999",
        amountInr: 1999,
        sla: "Same day",
        benefit: "Instant scan-to-view menu for cafes, salons & clinics.",
      },
    ],
  },
  {
    id: "business-operations",
    code: "02",
    microLabel: "BUSINESS OPERATIONS",
    title: "Business Operations Setups",
    items: [
      {
        id: "sales-tracking-dashboard",
        name: "Sales Tracking Dashboard",
        price: "₹3,999",
        amountInr: 3999,
        sla: "24 hours",
        benefit: "Live daily revenue, product & payment-mode visibility.",
      },
      {
        id: "inventory-management-sheet",
        name: "Inventory Management Sheet",
        price: "₹4,999",
        amountInr: 4999,
        sla: "24 hours",
        benefit: "Real-time stock levels with low-inventory alerts.",
      },
      {
        id: "order-management-system",
        name: "Order Management System",
        price: "₹5,999",
        amountInr: 5999,
        sla: "24–48 hours",
        benefit: "Track orders from booking through dispatch & delivery.",
      },
      {
        id: "employee-attendance-tracker",
        name: "Employee Attendance Tracker",
        price: "₹2,999",
        amountInr: 2999,
        sla: "24 hours",
        benefit: "Daily check-ins, leave logs & monthly payout summary.",
      },
      {
        id: "expense-management-system",
        name: "Expense Management System",
        price: "₹2,999",
        amountInr: 2999,
        sla: "24 hours",
        benefit: "Categorized spend tracking with monthly burn view.",
      },
      {
        id: "invoice-quotation-system",
        name: "Invoice & Quotation System",
        price: "₹2,999",
        amountInr: 2999,
        sla: "24 hours",
        benefit: "1-click GST-ready PDF quotes and tax invoices.",
      },
      {
        id: "customer-database-setup",
        name: "Customer Database Setup",
        price: "₹3,999",
        amountInr: 3999,
        sla: "24 hours",
        benefit: "Centralized client directory with order & contact history.",
      },
      {
        id: "daily-business-reporting",
        name: "Daily Business Reporting",
        price: "₹4,999",
        amountInr: 4999,
        sla: "24 hours",
        benefit: "Automated end-of-day KPI summary in one view.",
      },
    ],
  },
  {
    id: "sales-marketing",
    code: "03",
    microLabel: "SALES & MARKETING",
    title: "Sales and Marketing Setups",
    items: [
      {
        id: "200-verified-business-leads",
        name: "200 Verified Business Leads",
        price: "₹3,999",
        amountInr: 3999,
        sla: "24 hours",
        benefit: "Targeted B2B decision-makers with phone & email.",
      },
      {
        id: "crm-setup",
        name: "CRM Setup",
        price: "₹5,999",
        amountInr: 5999,
        sla: "24–48 hours",
        benefit: "Structured deal stages, owner assignment & reminders.",
      },
      {
        id: "lead-management-system",
        name: "Lead Management System",
        price: "₹4,999",
        amountInr: 4999,
        sla: "24 hours",
        benefit: "Capture, qualify & route every inbound enquiry.",
      },
      {
        id: "email-marketing-setup",
        name: "Email Marketing Setup",
        price: "₹3,999",
        amountInr: 3999,
        sla: "24 hours",
        benefit: "Domain warmup, templates & first broadcast campaign.",
      },
      {
        id: "social-media-business-setup",
        name: "Social Media Business Setup",
        price: "₹2,999",
        amountInr: 2999,
        sla: "24 hours",
        benefit: "Aligned Instagram, LinkedIn & Facebook brand profiles.",
      },
      {
        id: "30-day-content-calendar",
        name: "30-Day Content Calendar",
        price: "₹2,499",
        amountInr: 2499,
        sla: "24 hours",
        benefit: "Ready-to-post hooks, captions & format plan.",
      },
      {
        id: "customer-follow-up-system",
        name: "Customer Follow-up System",
        price: "₹3,999",
        amountInr: 3999,
        sla: "24 hours",
        benefit: "Scheduled post-enquiry nudges so no deal goes cold.",
      },
      {
        id: "sales-pipeline-dashboard",
        name: "Sales Pipeline Dashboard",
        price: "₹4,999",
        amountInr: 4999,
        sla: "24 hours",
        benefit: "Visual funnel conversion rates & forecast by stage.",
      },
    ],
  },
  {
    id: "ai-automation",
    code: "04",
    microLabel: "AI & AUTOMATION",
    title: "AI and Automation Setups",
    items: [
      {
        id: "website-ai-chatbot",
        name: "Website AI Chatbot",
        price: "₹7,999",
        amountInr: 7999,
        sla: "24–48 hours",
        benefit: "24/7 trained assistant that answers & books leads.",
      },
      {
        id: "faq-chatbot",
        name: "FAQ Chatbot",
        price: "₹4,999",
        amountInr: 4999,
        sla: "24 hours",
        benefit: "Instant automated answers to top customer questions.",
      },
      {
        id: "ai-document-processing",
        name: "AI Document Processing",
        price: "₹9,999",
        amountInr: 9999,
        sla: "48 hours",
        benefit: "Extract data from invoices, PDFs & forms into sheets.",
      },
      {
        id: "automated-email-responses",
        name: "Automated Email Responses",
        price: "₹4,999",
        amountInr: 4999,
        sla: "24 hours",
        benefit: "Smart instant replies and routing for support inboxes.",
      },
      {
        id: "automated-lead-capture",
        name: "Automated Lead Capture",
        price: "₹5,999",
        amountInr: 5999,
        sla: "24 hours",
        benefit: "Sync web, ad & form leads straight to Sheet + WhatsApp.",
      },
      {
        id: "ai-customer-support-setup",
        name: "AI Customer Support Setup",
        price: "₹9,999",
        amountInr: 9999,
        sla: "48 hours",
        benefit: "Multi-channel AI helpdesk with human handoff rules.",
      },
      {
        id: "automated-google-sheets-reports",
        name: "Automated Google Sheets Reports",
        price: "₹4,999",
        amountInr: 4999,
        sla: "24 hours",
        benefit: "Scheduled daily/weekly metrics compiled automatically.",
      },
      {
        id: "whatsapp-enquiry-automation",
        name: "WhatsApp Enquiry Automation",
        price: "₹7,999",
        amountInr: 7999,
        sla: "24–48 hours",
        benefit: "Instant greeting, lead qualification & catalog flow.",
      },
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Choose Your Setup",
    description: "Pick from 32 fixed-price business systems built for immediate launch.",
  },
  {
    step: "02",
    title: "Instant Online Payment",
    description: "Check out in seconds using UPI, cards, or NetBanking.",
  },
  {
    step: "03",
    title: "We Build & Test",
    description: "Our team configures, integrates, and verifies every workflow.",
  },
  {
    step: "04",
    title: "24–48h Handover",
    description: "Receive your live system, full access, and a quick walkthrough.",
  },
];
