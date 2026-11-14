import styles from "./admin-manage-options-modal.module.css";

import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { clx } from "@/utlities/clx";

interface AdminManageOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  inputLabel: string;
  inputPlaceholder?: string;
  items: string[];
  usedItems?: Set<string>;
  onAddItem: (item: string) => void;
  onDeleteItem: (item: string) => void;
  addButtonText?: string;
  emptyText?: string;
  usedBadgeText?: string;
  availableBadgeText?: string;
  cannotDeleteText?: string;
  deleteTitleText?: string;
}

export const AdminManageOptionsModal = ({
  isOpen,
  onClose,
  title,
  inputLabel,
  inputPlaceholder = "Enter value...",
  items,
  usedItems = new Set<string>(),
  onAddItem,
  onDeleteItem,
  addButtonText = "Add",
  emptyText = "No items available yet.",
  usedBadgeText = "In use",
  availableBadgeText = "Available",
  cannotDeleteText = "Cannot delete item in use",
  deleteTitleText = "Delete item",
}: AdminManageOptionsModalProps) => {
  const [newItem, setNewItem] = useState("");

  useEffect(() => {
    const scrollContainer = document.getElementById(
      "admin-main-scrollable-content",
    );
    if (!scrollContainer) return;

    if (isOpen) {
      scrollContainer.style.overflowY = "hidden";
    } else {
      scrollContainer.style.overflowY = "auto";
    }

    return () => {
      scrollContainer.style.overflowY = "auto";
    };
  }, [isOpen]);

  const handleAdd = () => {
    const value = newItem.trim();
    if (!value) return;

    onAddItem(value);
    setNewItem("");
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" />

        <Dialog.Content
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 px-4 py-6"
        >
          <div className="flex h-full max-h-[90vh] flex-col rounded-2xl bg-white p-6 shadow-xl">
            {/* Header */}
            <div className="mb-5 flex items-center justify-between">
              <Dialog.Title className="text-lg font-semibold text-gray-800">
                {title}
              </Dialog.Title>

              <Dialog.Close asChild>
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100"
                >
                  <i className="bi bi-x-lg" />
                </button>
              </Dialog.Close>
            </div>

            <div className="space-y-4">
              {/* Add Input Section */}
              <div className="space-y-2">
                <label
                  htmlFor="manage-options-input"
                  className="text-sm font-medium text-gray-700"
                >
                  {inputLabel}
                </label>

                <div className="flex gap-2">
                  <input
                    id="manage-options-input"
                    type="text"
                    value={newItem}
                    onChange={(e) => setNewItem(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAdd();
                      }
                    }}
                    placeholder={inputPlaceholder}
                    className="h-11 w-full rounded-xl border border-gray-300 px-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#8B7355]"
                  />

                  <button
                    type="button"
                    onClick={handleAdd}
                    disabled={!newItem.trim()}
                    className="rounded-xl bg-[#8B7355] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#6F5C44] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {addButtonText}
                  </button>
                </div>
              </div>

              {/* List Section */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Existing Items
                  </label>
                  <span className="text-xs text-gray-500">
                    {items.length} total
                  </span>
                </div>

                <div
                  className={clx(
                    "max-h-64 space-y-2 overflow-y-auto pr-1",
                    styles.custom_scrollBar,
                  )}
                >
                  {items.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-gray-300 p-4 text-center text-sm text-gray-500">
                      {emptyText}
                    </div>
                  ) : (
                    items.map((item) => {
                      const normalized = item.trim().toLowerCase();
                      const isInUse = usedItems.has(normalized);

                      return (
                        <div
                          key={item}
                          className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 transition-colors hover:border-gray-300"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="truncate text-sm font-medium text-gray-800">
                              {item}
                            </span>

                            {isInUse ? (
                              <span className="rounded-full border border-amber-100 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
                                {usedBadgeText}
                              </span>
                            ) : (
                              <span className="rounded-full border border-green-100 bg-green-50 px-2.5 py-0.5 text-[11px] font-medium text-green-700">
                                {availableBadgeText}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => onDeleteItem(item)}
                            disabled={isInUse}
                            title={isInUse ? cannotDeleteText : deleteTitleText}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <i className="bi bi-trash3" />
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
