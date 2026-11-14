import { create } from "zustand";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded";

export type ShippingStatus =
  | "not_shipped"
  | "preparing"
  | "shipped"
  | "delivered"
  | "returned"
  | "packed"
  | "in_transit";

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage?: string;
  sku: string;
  quantity: number;
  price: number;
  total: number;
}

export interface OrderCustomer {
  id?: string;
  name: string;
  phone: string;
  email?: string;
}

export interface OrderAddress {
  province?: string;
  city?: string;
  addressLine: string;
  postalCode?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customer: OrderCustomer;
  items: OrderItem[];

  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingStatus: ShippingStatus;

  paymentMethod?: string;
  shippingMethod?: string;

  subtotal: number;
  discount: number;
  shippingCost: number;
  tax: number;
  total: number;

  notes?: string;
  address?: OrderAddress;

  createdAt: string;
  updatedAt?: string;
}

interface OrdersStore {
  orders: Order[];
   setOrders: (orders: Order[]) => void;
  addOrder: (order: Order) => void;
  updateOrder: (id: string, updated: Partial<Order>) => void;
  deleteOrder: (id: string) => void;
}

const initialOrders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-1001",
    customer: {
      name: "John Doe",
      phone: "+1 202 555 0147",
      email: "john@example.com",
    },
    items: [
      {
        id: "1",
        productId: "p1",
        productName: "Modern Chair",
        productImage: "/images/chair1.png",
        sku: "CHR-001",
        quantity: 2,
        price: 120,
        total: 240,
      },
    ],
    status: "pending",
    paymentStatus: "paid",
    shippingStatus: "preparing",
    paymentMethod: "Card",
    shippingMethod: "Standard",
    subtotal: 240,
    discount: 10,
    shippingCost: 15,
    tax: 5,
    total: 250,
    address: {
      city: "New York",
      province: "NY",
      addressLine: "21 Jump Street",
      postalCode: "10001",
    },
    createdAt: "2026-07-25T10:15:00Z",
  },
  {
    id: "2",
    orderNumber: "ORD-1002",
    customer: {
      name: "Sarah Smith",
      phone: "+1 202 555 0119",
      email: "sarah@example.com",
    },
    items: [
      {
        id: "2",
        productId: "p2",
        productName: "Wooden Table",
        productImage: "/images/table1.png",
        sku: "TBL-002",
        quantity: 1,
        price: 320,
        total: 320,
      },
    ],
    status: "delivered",
    paymentStatus: "paid",
    shippingStatus: "delivered",
    paymentMethod: "Card",
    shippingMethod: "Express",
    subtotal: 320,
    discount: 0,
    shippingCost: 20,
    tax: 8,
    total: 348,
    address: {
      city: "Los Angeles",
      province: "CA",
      addressLine: "Sunset Blvd",
      postalCode: "90001",
    },
    createdAt: "2026-07-20T14:30:00Z",
  },
  {
    id: "3",
    orderNumber: "ORD-1003",
    customer: {
      name: "Michael Brown",
      phone: "+1 202 555 0188",
      email: "michael@example.com",
    },
    items: [
      {
        id: "3",
        productId: "p3",
        productName: "Classic Lamp",
        productImage: "/images/chair1.png",
        sku: "LMP-003",
        quantity: 3,
        price: 45,
        total: 135,
      },
    ],
    status: "cancelled",
    paymentStatus: "failed",
    shippingStatus: "not_shipped",
    paymentMethod: "Card",
    shippingMethod: "Standard",
    subtotal: 135,
    discount: 0,
    shippingCost: 10,
    tax: 3,
    total: 148,
    createdAt: "2026-07-23T09:00:00Z",
  },
  {
    id: "4",
    orderNumber: "ORD-1004",
    customer: {
      name: "Emily Johnson",
      phone: "+1 202 555 0172",
      email: "emily@example.com",
    },
    items: [
      {
        id: "4",
        productId: "p4",
        productName: "Office Desk",
        productImage: "/images/table1.png",
        sku: "DSK-004",
        quantity: 1,
        price: 410,
        total: 410,
      },
      {
        id: "5",
        productId: "p5",
        productName: "Desk Lamp",
        productImage: "/images/chair1.png",
        sku: "LMP-005",
        quantity: 2,
        price: 55,
        total: 110,
      },
    ],
    status: "processing",
    paymentStatus: "paid",
    shippingStatus: "packed",
    paymentMethod: "Card",
    shippingMethod: "Express",
    subtotal: 520,
    discount: 20,
    shippingCost: 25,
    tax: 12,
    total: 537,
    address: {
      city: "Chicago",
      province: "IL",
      addressLine: "742 Evergreen Terrace",
      postalCode: "60601",
    },
    createdAt: "2026-07-26T11:45:00Z",
  },
  {
    id: "5",
    orderNumber: "ORD-1005",
    customer: {
      name: "David Wilson",
      phone: "+1 202 555 0133",
      email: "david@example.com",
    },
    items: [
      {
        id: "6",
        productId: "p6",
        productName: "Bookshelf",
        productImage: "/images/table1.png",
        sku: "BSH-006",
        quantity: 1,
        price: 260,
        total: 260,
      },
    ],
    status: "shipped",
    paymentStatus: "paid",
    shippingStatus: "in_transit",
    paymentMethod: "PayPal",
    shippingMethod: "Standard",
    subtotal: 260,
    discount: 15,
    shippingCost: 18,
    tax: 6,
    total: 269,
    address: {
      city: "Houston",
      province: "TX",
      addressLine: "88 Lake View Road",
      postalCode: "77001",
    },
    createdAt: "2026-07-24T16:10:00Z",
  },
  {
    id: "6",
    orderNumber: "ORD-1006",
    customer: {
      name: "Olivia Martinez",
      phone: "+1 202 555 0195",
      email: "olivia@example.com",
    },
    items: [
      {
        id: "7",
        productId: "p7",
        productName: "Dining Set",
        productImage: "/images/table1.png",
        sku: "DNG-007",
        quantity: 1,
        price: 780,
        total: 780,
      },
    ],
    status: "pending",
    paymentStatus: "unpaid",
    shippingStatus: "not_shipped",
    paymentMethod: "Cash on Delivery",
    shippingMethod: "Standard",
    subtotal: 780,
    discount: 50,
    shippingCost: 30,
    tax: 18,
    total: 778,
    address: {
      city: "Phoenix",
      province: "AZ",
      addressLine: "15 Desert Palm Ave",
      postalCode: "85001",
    },
    createdAt: "2026-07-27T08:20:00Z",
  },
  {
    id: "7",
    orderNumber: "ORD-1007",
    customer: {
      name: "James Anderson",
      phone: "+1 202 555 0104",
      email: "james@example.com",
    },
    items: [
      {
        id: "8",
        productId: "p8",
        productName: "Accent Chair",
        productImage: "/images/chair1.png",
        sku: "CHR-008",
        quantity: 2,
        price: 150,
        total: 300,
      },
      {
        id: "9",
        productId: "p9",
        productName: "Side Table",
        productImage: "/images/table1.png",
        sku: "TBL-009",
        quantity: 1,
        price: 95,
        total: 95,
      },
    ],
    status: "delivered",
    paymentStatus: "paid",
    shippingStatus: "delivered",
    paymentMethod: "Card",
    shippingMethod: "Express",
    subtotal: 395,
    discount: 25,
    shippingCost: 20,
    tax: 9,
    total: 399,
    address: {
      city: "Seattle",
      province: "WA",
      addressLine: "300 Pine Street",
      postalCode: "98101",
    },
    createdAt: "2026-07-21T13:55:00Z",
  },
];

const useAllOrdersStore = create<OrdersStore>((set) => ({
  orders: initialOrders,
  setOrders: (orders) => set({ orders }),
  addOrder: (order) =>
    set((state) => ({
      orders: [order, ...state.orders],
    })),

  updateOrder: (id, updated) =>
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === id
          ? { ...order, ...updated, updatedAt: new Date().toISOString() }
          : order,
      ),
    })),

  deleteOrder: (id) =>
    set((state) => ({
      orders: state.orders.filter((order) => order.id !== id),
    })),
}));

export default useAllOrdersStore;
