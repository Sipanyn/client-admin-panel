import type { OrderAddress, OrderDetail, OrderItem } from "../orders";

// FAKE DATA. Not connected to the API.
// To remove it: delete this file, then fix the imports that tsc reports.

const customer = {
  name: "Sample Customer",
  phone: "09120000000",
  email: "customer@example.com",
};
const address: OrderAddress = {
  receiverName: "Sample Customer",
  receiverPhone: "09120000000",
  country: "Iran",
  city: "Tehran",
  street: "Valiasr St., No. 12",
  postalCode: "1234567890",
};
const img = "/images/chair1.png";

const STEP: Record<string, number> = {
  confirmed: 0,
  in_production: 1,
  quality_check: 2,
  shipped: 3,
  delivered: 4,
};

const uiStatus = (s: string): OrderItem["status"] =>
  s === "delivered" || s === "canceled" || s === "returned" ? s : "inProgress";

type Spec = {
  id: number;
  orderCode: string;
  date: string;
  rawStatus: string;
  items: OrderDetail["items"];
  paymentStatus?: string;
  factoryName?: string;
  trackingNumber?: string;
  description?: string;
  dimensions?: string;
  material?: string;
  designImage?: string;
  factoryNotes?: string;
  full?: boolean;
};

const make = (s: Spec): OrderDetail => {
  const name = s.items.map((i) => i.name).join(", ");
  return {
    id: String(s.id),
    date: s.date,
    orderCode: s.orderCode,
    productNameEn: name,
    productNameFa: name,
    price: s.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0),
    status: uiStatus(s.rawStatus),
    images: s.designImage ? [s.designImage] : [],
    progressStep: STEP[s.rawStatus],
    factoryName: s.factoryName,
    canCancel: s.rawStatus === "pending" || s.rawStatus === "confirmed",
    rawStatus: s.rawStatus,
    trackingNumber: s.trackingNumber,
    paymentStatus: s.paymentStatus ?? "unpaid",
    description: s.description,
    dimensions: s.dimensions,
    material: s.material,
    designImage: s.designImage,
    factoryNotes: s.factoryNotes,
    items: s.items,
    customer,
    shippingAddress: s.full ? address : undefined,
    billingAddress: s.full ? address : undefined,
    paymentMethod: s.full ? "online" : undefined,
    shippingMethod: s.full ? "courier" : undefined,
  };
};

export const MOCK_ORDERS: OrderDetail[] = [
  // Pending
  make({
    id: 1,
    orderCode: "WC-261031-P1ND1",
    date: "2026-10-31",
    rawStatus: "pending",
    items: [
      {
        productId: 1,
        name: "Custom oak dining table",
        quantity: 1,
        unitPrice: 7000000,
      },
    ],
  }),
  make({
    id: 2,
    orderCode: "WC-261029-C0NF2",
    date: "2026-10-29",
    rawStatus: "confirmed",
    factoryName: "Tehran Wood Factory",
    designImage: img,
    description: "Round coffee table with a low shelf",
    dimensions: "90 x 90 x 45 cm",
    material: "Oak",
    items: [
      {
        productId: 2,
        name: "Oak coffee table",
        quantity: 1,
        unitPrice: 3500000,
      },
    ],
  }),
  // In production
  make({
    id: 3,
    orderCode: "WC-261024-1NPR3",
    date: "2026-10-24",
    rawStatus: "in_production",
    factoryName: "Tabriz Wood Factory",
    paymentStatus: "paid",
    designImage: img,
    full: true,
    factoryNotes: "Frame assembled, sanding next.",
    description: "کمد دیواری با درهای کشویی",
    dimensions: "200 x 60 x 220 cm",
    material: "گردو",
    items: [
      {
        productId: 3,
        name: "کمد دیواری گردو",
        quantity: 1,
        unitPrice: 9800000,
        image: img,
      },
    ],
  }),
  make({
    id: 4,
    orderCode: "WC-261018-QC004",
    date: "2026-10-18",
    rawStatus: "quality_check",
    factoryName: "Shiraz Wood Factory",
    designImage: img,
    description: "Two bar stools",
    dimensions: "40 x 40 x 75 cm",
    material: "Beech",
    items: [
      {
        productId: 4,
        name: "Beech bar stool",
        quantity: 2,
        unitPrice: 1200000,
      },
    ],
  }),
  make({
    id: 5,
    orderCode: "WC-261010-SH005",
    date: "2026-10-10",
    rawStatus: "shipped",
    trackingNumber: "TRK-77881234",
    factoryName: "Tehran Wood Factory",
    paymentStatus: "paid",
    designImage: img,
    full: true,
    description: "Wall bookshelf",
    dimensions: "180 x 30 x 200 cm",
    material: "Pine",
    items: [
      {
        productId: 5,
        name: "Pine bookshelf",
        quantity: 1,
        unitPrice: 5600000,
        image: img,
      },
    ],
  }),
  // Delivered
  make({
    id: 6,
    orderCode: "WC-260928-DL006",
    date: "2026-09-28",
    rawStatus: "delivered",
    factoryName: "Tabriz Wood Factory",
    paymentStatus: "paid",
    designImage: img,
    full: true,
    items: [
      {
        productId: 6,
        name: "Oak chair",
        quantity: 2,
        unitPrice: 900000,
        image: img,
      },
      {
        productId: 7,
        name: "Oak side table",
        quantity: 1,
        unitPrice: 1500000,
        image: img,
      },
    ],
  }),
  make({
    id: 7,
    orderCode: "WC-260915-CN007",
    date: "2026-09-15",
    rawStatus: "canceled",
    items: [
      { productId: 8, name: "Garden bench", quantity: 1, unitPrice: 1200000 },
    ],
  }),
  make({
    id: 8,
    orderCode: "WC-260901-RT008",
    date: "2026-09-01",
    rawStatus: "returned",
    factoryName: "Tehran Wood Factory",
    paymentStatus: "paid",
    full: true,
    factoryNotes: "Returned: surface damaged in transit.",
    items: [
      { productId: 9, name: "MDF TV unit", quantity: 1, unitPrice: 4500000 },
    ],
  }),
  // Layout stress test: long names, three items, long description
  make({
    id: 9,
    orderCode: "WC-260820-LG009",
    date: "2026-08-20",
    rawStatus: "confirmed",
    factoryName: "Shiraz Wood Factory",
    designImage: img,
    description:
      "Solid oak dining set for a large family: an extendable table, six upholstered chairs with removable covers and a matching sideboard, finished in a warm natural oil with rounded edges throughout.",
    dimensions: "260 x 110 x 76 cm",
    material: "Solid oak",
    items: [
      {
        productId: 10,
        name: "Handcrafted solid oak extendable dining table with butterfly leaf",
        quantity: 1,
        unitPrice: 12500000,
      },
      {
        productId: 11,
        name: "Upholstered oak dining chair with removable cover",
        quantity: 6,
        unitPrice: 1800000,
      },
      {
        productId: 12,
        name: "Matching oak sideboard with three drawers",
        quantity: 1,
        unitPrice: 6200000,
      },
    ],
  }),
];

export const getMockOrder = (id: string) =>
  MOCK_ORDERS.find((o) => o.id === id);
