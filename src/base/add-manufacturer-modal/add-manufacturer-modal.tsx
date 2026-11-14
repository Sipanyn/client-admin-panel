import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

interface AddManufacturerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    ceoName: string;
    email: string;
    phone: string;
    address: string;
  }) => Promise<void> | void;
}

export default function AddManufacturerModal({
  isOpen,
  onClose,
  onSubmit,
}: AddManufacturerModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    ceoName: "",
    email: "",
    phone: "",
    address: "",
  });

  const [submitting, setSubmitting] = useState(false);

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
    if (isOpen) {
      setFormData({
        name: "",
        ceoName: "",
        email: "",
        phone: "",
        address: "",
      });
    }
  }, [isOpen]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      console.error("Failed to submit manufacturer:", error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-black/40 backdrop-blur-sm" />

        <Dialog.Content className="fixed left-1/2 top-1/2 z-70 flex h-auto max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] max-w-[85%] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-xl focus:outline-none">
          <div className="mb-6 flex shrink-0 items-center justify-between">
            <div>
              <Dialog.Title className="text-2xl font-semibold text-gray-900">
                Add Manufacturer
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-gray-500">
                Create a new manufacturer profile and contact details.
              </Dialog.Description>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close modal"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100"
              >
                <i className="bi bi-x-lg" />
              </button>
            </Dialog.Close>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid flex-1 grid-cols-1 gap-4 overflow-y-auto pr-1 md:grid-cols-2"
          >
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">
                Manufacturer Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="e.g. Aras Wood"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-wood focus:ring-0"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">
                CEO Name *
              </label>
              <input
                type="text"
                name="ceoName"
                value={formData.ceoName}
                onChange={handleChange}
                required
                placeholder="e.g. Ali Karimi"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-wood focus:ring-0"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="info@araswood.com"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-wood focus:ring-0"
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">
                Phone Number *
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+98 912 123 4567"
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-wood focus:ring-0"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-sm font-medium text-gray-700">
                Address *
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows={3}
                placeholder="Enter full physical address..."
                className="w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-wood focus:ring-0"
              />
            </div>

            <div className="mt-2 flex items-center justify-end gap-3 border-t border-gray-100 pt-4 md:col-span-2">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="cursor-pointer rounded-xl border border-gray-300 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
              </Dialog.Close>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-wood px-4 py-2 text-sm font-medium text-white transition hover:bg-wood-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm" />
                    Saving...
                  </>
                ) : (
                  "Save Manufacturer"
                )}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
