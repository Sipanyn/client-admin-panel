import type { FAQCategoryTab, FAQItem } from "@/components/types/types";

export const FAQ_CATEGORIES: FAQCategoryTab[] = [
  { id: "all", label: "All" },
  { id: "ordering-shipping", label: "Ordering & Shipping" },
  { id: "custom-furniture", label: "Custom Furniture" },
  { id: "materials-care", label: "Materials & Care" },
  { id: "returns-warranty", label: "Returns & Warranty" },
  { id: "account-billing", label: "Account & Billing" },
];

export const FAQ_ITEMS: FAQItem[] = [
  // Ordering & Shipping
  {
    id: "faq-1",
    category: "ordering-shipping",
    question: "How long does delivery take?",
    answer:
      "Orders are typically delivered within 7–14 business days depending on your location and product availability. Custom furniture and made-to-order pieces may take longer.",
    bulletPoints: [
      "In-stock items: 7–10 business days",
      "Made-to-order items: 3–6 weeks",
      "White-glove delivery & installation: Additional 1–3 days",
    ],
    footerNote:
      "You'll receive tracking details via email as soon as your order ships.",
  },
  {
    id: "faq-2",
    category: "ordering-shipping",
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship to select international destinations. International shipping rates and delivery times vary based on weight, dimensions, and local customs regulations.",
    bulletPoints: [
      "North America: 10–14 business days",
      "Europe & UK: 12–18 business days",
      "Customs duties and import taxes are calculated at checkout",
    ],
  },
  {
    id: "faq-3",
    category: "ordering-shipping",
    question: "How can I track my shipment?",
    answer:
      "Once your order has been dispatched from our workshop, you will receive an email containing your tracking number and carrier link. You can also view real-time tracking directly in your account dashboard under 'My Orders'.",
  },
  {
    id: "faq-4",
    category: "ordering-shipping",
    question: "What is White-Glove Delivery?",
    answer:
      "White-Glove Delivery includes scheduled room-of-choice placement, complete unboxing, furniture assembly by our trained technicians, and removal of all packaging debris.",
  },
  {
    id: "faq-5",
    category: "ordering-shipping",
    question:
      "Can I change or cancel my delivery address after placing an order?",
    answer:
      "You can modify your shipping address within 24 hours of placing the order before dispatch. Contact support immediately with your order ID.",
  },

  // Custom Furniture
  {
    id: "faq-6",
    category: "custom-furniture",
    question: "Do you offer custom furniture dimensions and finishes?",
    answer:
      "Yes, we specialize in bespoke woodworking. Most of our dining tables, desks, and shelving units can be customized to exact dimensions, wood species, and finish options.",
    bulletPoints: [
      "Custom length, width, and height options",
      "Wood choices: Walnut, White Oak, Ash, Teak, and Maple",
      "Matte, satin, or hardwax-oil organic finishes",
    ],
    footerNote:
      "Custom commissions require a 50% non-refundable deposit to begin milling.",
  },
  {
    id: "faq-7",
    category: "custom-furniture",
    question: "What is the lead time for custom commission pieces?",
    answer:
      "Custom pieces generally take 4 to 8 weeks depending on timber seasoning, complexity of joinery, and current workshop queue.",
  },
  {
    id: "faq-8",
    category: "custom-furniture",
    question: "Can I provide my own architectural drawings or CAD files?",
    answer:
      "Absolutely. Our craftsmen and CAD designers can review your blueprints (.DWG, .DXF, or PDF sketches) to ensure structural integrity and provide an accurate quote.",
  },
  {
    id: "faq-9",
    category: "custom-furniture",
    question: "Can I order wood material and finish samples before buying?",
    answer:
      "Yes, we offer sample boxes containing 4x4-inch timber swatches treated with our standard finishes so you can inspect grain and color in your room's natural lighting.",
  },

  // Materials & Care
  {
    id: "faq-10",
    category: "materials-care",
    question: "How should I care for and maintain my solid wood furniture?",
    answer:
      "Proper care helps preserve the natural beauty and structural stability of your solid wood furniture for generations.",
    bulletPoints: [
      "Dust regularly with a soft, lint-free dry cloth.",
      "Clean liquid spills immediately with a slightly damp cloth.",
      "Avoid direct prolonged sunlight, radiator heat, and extreme humidity swings.",
      "Use coasters, placemats, and felt pads to prevent scratches and ring stains.",
    ],
    footerNote:
      "We recommend our WoodCraft Natural Care Wax Kit every 6 months for optimal protection.",
  },
  {
    id: "faq-11",
    category: "materials-care",
    question: "Is your timber sustainably sourced?",
    answer:
      "100% of our timber is FSC-certified (Forest Stewardship Council) sourced from responsibly managed, renewable forests with zero illegal logging practices.",
  },
  {
    id: "faq-12",
    category: "materials-care",
    question: "Are your finishes and stains non-toxic?",
    answer:
      "Yes, we exclusively utilize low-VOC, solvent-free plant-based hardwax oils and food-safe wax finishes that are safe for children and pets.",
  },
  {
    id: "faq-13",
    category: "materials-care",
    question: "Will natural wood grain and tone vary between items?",
    answer:
      "Yes. Because real timber is an organic material, every piece features unique variations in grain patterns, subtle tone shifts, and natural mineral streaks.",
  },
  {
    id: "faq-14",
    category: "materials-care",
    question: "How do I treat minor surface scratches?",
    answer:
      "Minor surface scratches can easily be buffed out using a fine grain scouring pad (0000 steel wool) and applying our wood restoration oil in the direction of the grain.",
  },

  // Returns & Warranty
  {
    id: "faq-15",
    category: "returns-warranty",
    question: "What is your return policy?",
    answer:
      "We want you to be confident with your furniture. If you are not completely satisfied, we offer straightforward returns under the following conditions:",
    bulletPoints: [
      "Returns accepted within 30 days of delivery for in-stock items.",
      "Items must be unused and in original protective packaging.",
      "Custom and made-to-order bespoke items are non-returnable unless defective.",
    ],
    footerNote:
      "To initiate a return, contact our support team to receive a prepaid return freight label.",
  },
  {
    id: "faq-16",
    category: "returns-warranty",
    question: "What does the WoodCraft warranty cover?",
    answer:
      "All standard catalog furniture includes a comprehensive 10-year structural warranty covering mortise & tenon joinery, frame integrity, and hardware failure.",
    bulletPoints: [
      "10-year coverage on frame, legs, and joinery",
      "2-year warranty on drawer runners, hinges, and moving hardware",
      "Excludes normal cosmetic wear, chemical spills, or unauthorized modifications",
    ],
  },
  {
    id: "faq-17",
    category: "returns-warranty",
    question: "What happens if an item arrives damaged?",
    answer:
      "If any crate or package shows shipping damage, note it on the delivery receipt and contact us within 48 hours with clear photos. We will arrange an immediate replacement or repair at zero cost to you.",
  },
  {
    id: "faq-18",
    category: "returns-warranty",
    question: "Who pays for return shipping fees?",
    answer:
      "For damaged or defective items, WoodCraft covers 100% of return freight. For standard preference returns, a flat return freight fee is deducted from the refund.",
  },

  // Account & Billing
  {
    id: "faq-19",
    category: "account-billing",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), Apple Pay, Google Pay, PayPal, and flexible financing installments via Klarna or Affirm.",
  },
  {
    id: "faq-20",
    category: "account-billing",
    question:
      "Do you offer trade discounts for interior designers and architects?",
    answer:
      "Yes, we offer an exclusive Trade Program for registered architects, interior designers, and general contractors offering tiered volume discounts and tax exemptions.",
  },
  {
    id: "faq-21",
    category: "account-billing",
    question: "When is my credit card charged?",
    answer:
      "For in-stock items, your card is charged at the moment of order placement. For custom commission items, 50% is charged upon order confirmation and the remainder upon final shipping dispatch.",
  },
  {
    id: "faq-22",
    category: "account-billing",
    question: "Can I request a commercial invoice with VAT / Tax ID?",
    answer:
      "Yes. During checkout you can enter your company details and VAT/Tax registration number, and an official PDF invoice will be automatically attached to your confirmation email.",
  },
];
