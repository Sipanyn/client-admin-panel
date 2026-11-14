export interface OrderItem {
  id: string;
  date: string;
  orderCode: string;
  productNameEn: string;
  productNameFa: string;
  price: number;
  status: "inProgress" | "canceled" | "delivered" | "returned";
  images: string[];
  progressStep?: number;
  factoryName?: string;
  canCancel?: boolean;
}

// Define the steps for the order progress
export const orderProgressSteps = [
  "orderConfirmed", // 0: سفارش تایید شده
  "inProduction", // 1: در حال تولید
  "qualityCheck", // 2: کنترل کیفیت
  "shipped", // 3: ارسال شده
  "delivered", // 4: تحویل داده شده
];

// Translation keys for each step (for i18next)
export const orderProgressStepKeys = {
  orderConfirmed: "orders.progress.confirmed",
  inProduction: "orders.progress.inProduction",
  qualityCheck: "orders.progress.qualityCheck",
  shipped: "orders.progress.shipped",
  delivered: "orders.progress.delivered",
};

export interface OrderAddress {
  receiverName: string;
  receiverPhone: string;
  country: string;
  city: string;
  street: string;
  postalCode: string;
}

export interface OrderDetail extends OrderItem {
  rawStatus: string;
  trackingNumber?: string;
  paymentStatus: string;
  description?: string;
  dimensions?: string;
  material?: string;
  designImage?: string;
  factoryNotes?: string;
  items: {
    productId: number;
    name: string;
    quantity: number;
    unitPrice: number;
    image?: string;
  }[];
  customer?: { name: string; phone: string; email: string };
  shippingAddress?: OrderAddress;
  billingAddress?: OrderAddress;
  paymentMethod?: string;
  shippingMethod?: string;
}
