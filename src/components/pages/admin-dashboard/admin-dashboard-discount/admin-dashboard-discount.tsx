import { useState, useMemo } from "react";
// Store import
import {
  useDiscountStore,
  type Discount,
  type DiscountFormData,
} from "@/stores/useDiscountStore";
// Component imports
import AdminDiscountHeader from "@/components/admin-dashboard/admin-discount-header/admin-discount-header";
import AdminDiscountFormModal from "@/base/admin-discount-form-modal/admin-discount-form-modal";
import AdminDashboardDiscountTable from "@/components/admin-dashboard/admin-dashboard-discount-table/admin-dashboard-discount-table";
import DiscountStats from "@/components/admin-dashboard/admin-discount-stats/admin-discount-stats";
import FiltersBar, { type FilterField } from "@/base/filters-bar/filters-bar";

export default function AdminDiscount() {
  // 1. Get state and actions from useDiscountStore
  const { discounts, addDiscount, updateDiscount, deleteDiscount } =
    useDiscountStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDiscount, setEditingDiscount] = useState<Discount | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  // 2. Perform combined Status and Search filtering locally using useMemo
  const filteredDiscounts = useMemo(() => {
    let result = discounts;

    // Apply Status Filter
    if (statusFilter !== "all") {
      result = result.filter((discount) => discount.status === statusFilter);
    }

    // Apply Search Term Filter (Code or Name matching)
    const term = search.trim().toLowerCase();
    if (term) {
      result = result.filter(
        (discount) =>
          discount.code.toLowerCase().includes(term) ||
          discount.name.toLowerCase().includes(term),
      );
    }

    return result;
  }, [discounts, statusFilter, search]);

  // 3. Define filters config for FiltersBar
  const filters: FilterField[] = useMemo(
    () => [
      {
        key: "status",
        label: "Filter Status",
        value: statusFilter,
        options: [
          { value: "all", label: "All Statuses" },
          {
            value: "active",
            label: "Active",
          },
          {
            value: "scheduled",
            label: "Scheduled",
          },
          {
            value: "expired",
            label: "Expired",
          },
        ],
        onChange: (val) => setStatusFilter(val),
      },
    ],
    [statusFilter],
  );

  // 4. Action handlers
  const handleAddDiscount = () => {
    setEditingDiscount(null);
    setIsModalOpen(true);
  };

  const handleEditDiscount = (discount: Discount) => {
    setEditingDiscount(discount);
    setIsModalOpen(true);
  };

  const handleDeleteDiscount = async (id: string) => {
    await deleteDiscount(id);
  };

  const handleSubmit = async (data: DiscountFormData) => {
    if (editingDiscount) {
      await updateDiscount(editingDiscount.id, data);
    } else {
      await addDiscount(data);
    }
    setIsModalOpen(false);
    setEditingDiscount(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDiscount(null);
  };

  const handleClearFilters = () => {
    setStatusFilter("all");
    setSearch("");
  };

  return (
    <>
      <div className="space-y-6 ">
        {/* Page Header */}
        <AdminDiscountHeader
          search={search}
          setSearch={setSearch}
          onCreate={handleAddDiscount}
        />

        {/* Stats display (Calculates based on the full list of discounts) */}
        <DiscountStats discounts={discounts} />

        {/* Generic Filters Bar */}
        <FiltersBar filters={filters} onClear={handleClearFilters} />

        {/* Presentation Table with pre-filtered data and action callbacks */}
        <AdminDashboardDiscountTable
          discounts={filteredDiscounts}
          onEdit={handleEditDiscount}
          onDelete={handleDeleteDiscount}
        />
      </div>
      {/* Form Modal (Handles both Add & Edit modes) */}
      <AdminDiscountFormModal
        isOpen={isModalOpen}
        mode={editingDiscount ? "edit" : "add"}
        discount={editingDiscount}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
      />
    </>
  );
}
