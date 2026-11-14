// src/components/.../AdminDiscountFormModal.tsx

import styles from "./admin-discount-form-modal.module.css";
import React, { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useDiscountStore } from "@/stores/useDiscountStore";
import type { Discount } from "@/stores/useDiscountStore";
import { clx } from "@/utlities/clx";

export interface DiscountFormData {
  code: string;
  name: string;
  type: "percentage" | "fixed";
  value: number;
  minOrder?: number;
  usageLimit?: number;
  usedCount: number;
  status: "active" | "scheduled" | "expired";
  startDate: string;
  endDate: string;
}

interface DiscountFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: DiscountFormData) => Promise<void>;
  mode: "add" | "edit";
  discount: Discount | null;
}

type FormState = {
  code: string;
  name: string;
  type: "percentage" | "fixed";
  value: string;
  minOrder: string;
  usageLimit: string;
  status: "active" | "scheduled" | "expired";
  startDate: string;
  endDate: string;
};

const initialFormState: FormState = {
  code: "",
  name: "",
  type: "percentage",
  value: "",
  minOrder: "",
  usageLimit: "",
  status: "active",
  startDate: "",
  endDate: "",
};

const AdminDiscountFormModal: React.FC<DiscountFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  mode,
  discount,
}) => {
  const { discounts } = useDiscountStore();
  const [form, setForm] = useState<FormState>(initialFormState);

  // Prevent parent main layout container scroll when modal is active
  useEffect(() => {
    const scrollContainer = document.getElementById(
      "admin-main-scrollable-content",
    );
    if (!scrollContainer) return;

    scrollContainer.style.overflowY = isOpen ? "hidden" : "auto";

    return () => {
      scrollContainer.style.overflowY = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    if (mode === "edit" && discount) {
      setForm({
        code: discount.code,
        name: discount.name,
        type: discount.type,
        value: String(discount.value),
        minOrder:
          discount.minOrder !== undefined ? String(discount.minOrder) : "",
        usageLimit:
          discount.usageLimit !== undefined ? String(discount.usageLimit) : "",
        status: discount.status,
        startDate: discount.startDate,
        endDate: discount.endDate,
      });
    } else {
      setForm(initialFormState);
    }
  }, [mode, discount, isOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const code = form.code.trim().toUpperCase();
    const name = form.name.trim();

    if (!code || !name || !form.value || !form.startDate || !form.endDate) {
      alert("Please fill in all required fields.");
      return;
    }

    const isDuplicate = discounts.some(
      (d) => d.code.toUpperCase() === code && d.id !== discount?.id,
    );

    if (isDuplicate) {
      alert("This discount code already exists.");
      return;
    }

    const payload: DiscountFormData = {
      code,
      name,
      type: form.type,
      value: Number(form.value),
      minOrder: form.minOrder ? Number(form.minOrder) : undefined,
      usageLimit: form.usageLimit ? Number(form.usageLimit) : undefined,
      usedCount: mode === "edit" && discount ? discount.usedCount : 0,
      status: form.status,
      startDate: form.startDate,
      endDate: form.endDate,
    };

    await onSubmit(payload);
    onClose();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm" />

        <Dialog.Content
          className={clx(
            "fixed left-1/2 top-1/2 z-[61]",
            "flex h-[90vh] max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-2xl",
            "-translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden",
            "rounded-2xl bg-white p-6 shadow-xl focus:outline-none",
          )}
        >
          {/* Header (non-scrolling) */}
          <div className="mb-6 flex shrink-0 items-center justify-between">
            <div>
              <Dialog.Title className="text-2xl font-semibold text-gray-900">
                {mode === "edit" ? "Edit Discount" : "Create Discount"}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-gray-500">
                {mode === "edit"
                  ? "Update promotional details and active dates"
                  : "Add a new discount code for your store"}
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                className="cursor-pointer rounded-lg px-3 py-2 text-sm text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
              >
                Close
              </button>
            </Dialog.Close>
          </div>

          {/* Form wrapper containing scrollable fields and action buttons */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-1 flex-col overflow-hidden"
          >
            {/* Scrollable Form Fields */}
            <div
              className={clx(
                "grid flex-1 grid-cols-1 gap-4 overflow-y-auto pr-1 md:grid-cols-2",
                styles.custom_scrollBar,
              )}
            >
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Code *
                </label>
                <input
                  name="code"
                  value={form.code}
                  onChange={handleChange}
                  placeholder="SUMMER15"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#8B7355]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Name *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Summer Sale"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#8B7355]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Type *
                </label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#8B7355]"
                >
                  <option value="percentage">Percentage</option>
                  <option value="fixed">Fixed Amount</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Value *
                </label>
                <input
                  name="value"
                  type="number"
                  value={form.value}
                  onChange={handleChange}
                  placeholder="15"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#8B7355]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Min Order
                </label>
                <input
                  name="minOrder"
                  type="number"
                  value={form.minOrder}
                  onChange={handleChange}
                  placeholder="50"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#8B7355]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Usage Limit
                </label>
                <input
                  name="usageLimit"
                  type="number"
                  value={form.usageLimit}
                  onChange={handleChange}
                  placeholder="500"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#8B7355]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Status *
                </label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#8B7355]"
                >
                  <option value="active">Active</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="expired">Expired</option>
                </select>
              </div>

              <div className="hidden md:block" />

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Start Date *
                </label>
                <input
                  name="startDate"
                  type="date"
                  value={form.startDate}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#8B7355]"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  End Date *
                </label>
                <input
                  name="endDate"
                  type="date"
                  value={form.endDate}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#8B7355]"
                />
              </div>
            </div>

            {/* Footer (non-scrolling) */}
            <div className="mt-4 flex shrink-0 justify-end gap-3 border-t border-gray-100 pt-4">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
              </Dialog.Close>
              <button
                type="submit"
                className="cursor-pointer rounded-lg bg-[#8B7355] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#7a654a]"
              >
                {mode === "edit" ? "Save Changes" : "Save Discount"}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default AdminDiscountFormModal;
