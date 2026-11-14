import { useMemo, useState } from "react";
import { toast } from "react-hot-toast";

import ConfirmDialog from "@/base/confirmDialog/ConfirmDialog";
import type { SelectOption } from "@/base/custom-select/custom-select";
import ProductImagesModal from "@/base/product-images-modal/product-images-modal";
import FiltersBar, { type FilterField } from "@/base/filters-bar/filters-bar";

import {
  useAllProductsStore,
  type Product,
} from "@/stores/useAllProductsStore ";

import { AdminManageOptionsModal } from "@/base/admin-manage-options-modal/admin-manage-options-modal";

interface AdminProductsTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

interface ProductImageProps {
  src?: string;
  alt: string;
  onClick?: () => void;
}

type CategoryFilterValue = string;
type StatusFilterValue = "all" | Product["status"];

const statusClasses: Record<Product["status"], string> = {
  active: "bg-green-100 text-green-700",
  inactive: "bg-red-100 text-red-700",
  draft: "bg-yellow-100 text-yellow-700",
};

function getStockClasses(stock: number) {
  if (stock <= 0) return "bg-red-100 text-red-700";
  if (stock <= 5) return "bg-yellow-100 text-yellow-700";

  return "bg-blue-100 text-blue-700";
}

function ProductImage({ src, alt, onClick }: ProductImageProps) {
  const [imageError, setImageError] = useState(false);

  const hasImage = Boolean(src?.trim()) && !imageError;

  return (
    <button
      type="button"
      onClick={onClick}
      className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-50 transition hover:border-wood"
    >
      {hasImage ? (
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-gray-400">
          <i className="bi bi-image text-lg"></i>
        </div>
      )}
    </button>
  );
}

export default function AdminProductsTable({
  products,
  onEdit,
  onDelete,
}: AdminProductsTableProps) {
  // Store state/actions
  const categories = useAllProductsStore((state) => state.categories);
  const addCategory = useAllProductsStore((state) => state.addCategory);
  const deleteCategory = useAllProductsStore((state) => state.deleteCategory);

  // UI state
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [categoryFilter, setCategoryFilter] =
    useState<CategoryFilterValue>("all");

  const [statusFilter, setStatusFilter] = useState<StatusFilterValue>("all");

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  // Categories currently used by products
  const usedCategoriesSet = useMemo(() => {
    return new Set(
      products.map((product) => product.category.trim().toLowerCase()),
    );
  }, [products]);

  // Category handlers
  const handleAddCategory = (name: string) => {
    const added = addCategory(name);

    if (!added) {
      toast.error("This category already exists.");
      return;
    }

    toast.success(`Category "${name}" added.`);
  };

  const handleDeleteCategory = (name: string) => {
    const deleted = deleteCategory(name);

    if (!deleted) {
      toast.error(`Cannot delete "${name}". It may still be in use.`);
      return;
    }

    toast.success(`Category "${name}" removed.`);
  };

  // Filter options
  const categoryOptions = useMemo<SelectOption<CategoryFilterValue>[]>(
    () => [
      { value: "all", label: "All categories" },

      ...categories.map((category) => ({
        value: category,
        label: category,
      })),
    ],
    [categories],
  );

  const statusOptions = useMemo<SelectOption<StatusFilterValue>[]>(
    () => [
      {
        value: "all",
        label: "All statuses",
      },
      {
        value: "active",
        label: "Active",
        selectedClassName: "bg-green-100 text-green-700",
      },
      {
        value: "inactive",
        label: "Inactive",
        selectedClassName: "bg-red-100 text-red-700",
      },
      {
        value: "draft",
        label: "Draft",
        selectedClassName: "bg-yellow-100 text-yellow-700",
      },
    ],
    [],
  );

  const filters = useMemo<FilterField[]>(
    () => [
      {
        key: "category",
        label: "Category",
        value: categoryFilter,
        options: categoryOptions,
        onChange: (value) => setCategoryFilter(value),
        placeholder: "All categories",
        className: "sm:min-w-44",
      },
      {
        key: "status",
        label: "Status",
        value: statusFilter,
        options: statusOptions,
        onChange: (value) => setStatusFilter(value as StatusFilterValue),
        placeholder: "All statuses",
        className: "sm:min-w-40",
      },
    ],
    [categoryFilter, statusFilter, categoryOptions, statusOptions],
  );

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        categoryFilter === "all" || product.category === categoryFilter;

      const matchesStatus =
        statusFilter === "all" || product.status === statusFilter;

      return matchesCategory && matchesStatus;
    });
  }, [products, categoryFilter, statusFilter]);

  // Delete handler
  const handleConfirmDelete = () => {
    if (!deleteId) return;

    onDelete(deleteId);
    setDeleteId(null);
  };

  return (
    <>
      <div className="space-y-4">
        <FiltersBar
          filters={filters}
          onClear={() => {
            setCategoryFilter("all");
            setStatusFilter("all");
          }}
        >
          <button
            type="button"
            onClick={() => setIsCategoryModalOpen(true)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-wood px-4 text-sm font-medium text-white transition hover:bg-wood-dark"
          >
            <i className="bi bi-gear-wide-connected" />
            Manage Categories
          </button>
        </FiltersBar>

        <div className="overflow-x-auto rounded-2xl bg-white shadow-sm">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b bg-linear-to-r from-wood to-wood-dark text-sm text-white">
              <tr>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">SKU</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Factory</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => {
                const previewImage = product.images?.[0];

                return (
                  <tr
                    key={product.id}
                    className="border-b transition-colors hover:bg-gray-50/50 last:border-b-0"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <ProductImage
                          src={previewImage}
                          alt={product.name}
                          onClick={() => setSelectedProduct(product)}
                        />

                        <div className="min-w-0">
                          <p className="font-medium text-gray-800">
                            {product.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            SKU: {product.sku}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-gray-600">{product.sku}</td>

                    <td className="px-4 py-4 text-gray-600">
                      {product.category}
                    </td>

                    <td className="px-4 py-4">
                      <div className="min-w-0">
                        <p className="font-medium text-gray-800">
                          {product.manufacturerName || "-"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          ID: {product.manufacturerId || "-"}
                        </p>
                      </div>
                    </td>

                    <td className="px-4 py-4 font-medium text-gray-800">
                      ${product.price}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${getStockClasses(
                          product.stock,
                        )}`}
                      >
                        {product.stock}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                          statusClasses[product.status]
                        }`}
                      >
                        {product.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(product)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition hover:bg-gray-100 hover:text-wood"
                        >
                          <i className="bi bi-pencil-square"></i>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteId(product.id)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <i className="bi bi-trash3"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    No products match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Modal */}
      <ConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => !open && setDeleteId(null)}
        description="Are you sure you want to remove this product?"
        confirmText="Yes, Delete"
        cancelText="Cancel"
        onConfirm={handleConfirmDelete}
        variant="trash"
      />

      {/* Images Preview Modal */}
      <ProductImagesModal
        open={selectedProduct !== null}
        images={selectedProduct?.images ?? []}
        productName={selectedProduct?.name ?? ""}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Categories Management Modal */}
      <AdminManageOptionsModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        title="Manage Categories"
        inputLabel="Add New Category"
        inputPlaceholder="Enter category name..."
        items={categories}
        usedItems={usedCategoriesSet}
        onAddItem={handleAddCategory}
        onDeleteItem={handleDeleteCategory}
        addButtonText="Add"
        emptyText="No categories available yet."
        usedBadgeText="In use"
        availableBadgeText="Available"
        cannotDeleteText="Cannot delete category in use"
        deleteTitleText="Delete category"
      />
    </>
  );
}
