import React, { useState } from "react";
import { PencilLine, Trash2 } from "lucide-react";
import ConfirmDialog from "@/base/confirmDialog/ConfirmDialog"; // Adjust the import path as needed
import type { Discount } from "@/stores/useDiscountStore";

interface AdminDashboardDiscountTableProps {
  discounts: Discount[];
  onEdit: (discount: Discount) => void;
  onDelete: (id: string) => void;
}

const getStatusBadgeClasses = (status: Discount["status"]) => {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-700";
    case "scheduled":
      return "bg-amber-100 text-amber-700";
    case "expired":
      return "bg-gray-100 text-gray-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

const formatDiscountValue = (discount: Discount) => {
  return discount.type === "percentage"
    ? `${discount.value}%`
    : `$${discount.value}`;
};

const AdminDashboardDiscountTable: React.FC<
  AdminDashboardDiscountTableProps
> = ({ discounts, onEdit, onDelete }) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  if (discounts.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <h3 className="text-lg font-semibold text-gray-900">
          No discounts found
        </h3>
        <p className="mt-2 text-sm text-gray-500">
          Try changing your filter or create a new discount to get started.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Code
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  Usage
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200 bg-white">
              {discounts.map((discount) => (
                <tr key={discount.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="font-medium text-gray-900">
                      {discount.code}
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                    {discount.name}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700 capitalize">
                    {discount.type}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                    {formatDiscountValue(discount)}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${getStatusBadgeClasses(
                        discount.status,
                      )}`}
                    >
                      {discount.status}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                    {discount.usedCount}
                    {discount.usageLimit ? ` / ${discount.usageLimit}` : ""}
                  </td>

                  <td className="whitespace-nowrap px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit(discount)}
                        className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 cursor-pointer"
                      >
                        <PencilLine className="h-4 w-4" />
                        Edit
                      </button>

                      <button
                        onClick={() => setDeleteId(discount.id)}
                        className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        description={"Are you sure you want to remove this product?"}
        confirmText={"Yes,Delete"}
        cancelText={"Cancel"}
        onConfirm={() => {
          if (deleteId) {
            onDelete(deleteId);
            setDeleteId(null);
          }
        }}
        variant="trash"
      />
    </>
  );
};

export default AdminDashboardDiscountTable;
