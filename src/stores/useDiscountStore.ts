import { create } from "zustand";

// --- Types ---
export type DiscountStatus = "active" | "scheduled" | "expired";

export interface Discount {
  id: string;
  code: string;
  name: string;
  type: "percentage" | "fixed";
  value: number;
  minOrder?: number;
  usageLimit?: number;
  usedCount: number;
  status: DiscountStatus;
  startDate: string;
  endDate: string;
}

export interface DiscountFormData {
  code: string;
  name: string;
  type: "percentage" | "fixed";
  value: number;
  minOrder?: number;
  usageLimit?: number;
  startDate: string;
  endDate: string;
}

// --- Store ---
interface DiscountStore {
  discounts: Discount[];
  addDiscount: (newDiscount: DiscountFormData) => void;
  updateDiscount: (id: string, updates: Partial<Discount>) => void;
  deleteDiscount: (id: string) => void;
}

export const useDiscountStore = create<DiscountStore>((set) => ({
  discounts: [
    {
      id: "1",
      code: "SUMMER15",
      name: "Summer Sale",
      type: "percentage",
      value: 15,
      usageLimit: 500,
      usedCount: 124,
      status: "active",
      startDate: "2026-07-01",
      endDate: "2026-07-31",
    },
    {
      id: "2",
      code: "WELCOME50",
      name: "New User Welcome Discount",
      type: "fixed",
      value: 50,
      usageLimit: 1000,
      usedCount: 842,
      status: "active",
      startDate: "2026-01-01",
      endDate: "2026-12-31",
    },
    {
      id: "3",
      code: "FALL20",
      name: "Upcoming Autumn Promo",
      type: "percentage",
      value: 20,
      usageLimit: 200,
      usedCount: 0,
      status: "scheduled",
      startDate: "2026-09-01",
      endDate: "2026-09-30",
    },
    {
      id: "4",
      code: "BFCM2025",
      name: "Black Friday Cyber Monday 2025",
      type: "percentage",
      value: 30,
      usageLimit: 1500,
      usedCount: 1500,
      status: "expired",
      startDate: "2025-11-24",
      endDate: "2025-12-01",
    },
    {
      id: "5",
      code: "WOODLOVE",
      name: "Loyal Customer Fixed Discount",
      type: "fixed",
      value: 100,
      usageLimit: 100,
      usedCount: 12,
      status: "active",
      startDate: "2026-05-10",
      endDate: "2026-10-10",
    },
    {
      id: "6",
      code: "FLASH10",
      name: "Quick Flash Sale",
      type: "percentage",
      value: 10,
      usageLimit: 50,
      usedCount: 50,
      status: "expired",
      startDate: "2026-02-15",
      endDate: "2026-02-16",
    },
  ],
addDiscount: (newDiscount) =>
  set((state) => ({
    discounts: [
      ...state.discounts,
      {
        ...newDiscount,
        id: crypto.randomUUID(),
        usedCount: 0,
        status: "active",
      },
    ],
  })),

  updateDiscount: (id, updates) =>
    set((state) => ({
      discounts: state.discounts.map((d) =>
        d.id === id ? { ...d, ...updates } : d,
      ),
    })),

  deleteDiscount: (id) =>
    set((state) => ({
      discounts: state.discounts.filter((d) => d.id !== id),
    })),
}));
