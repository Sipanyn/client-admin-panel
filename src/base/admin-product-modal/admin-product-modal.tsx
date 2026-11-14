import styles from "./admin-product-modal.module.css";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";

import CustomSelect, {
  type SelectOption,
} from "@/base/custom-select/custom-select";
import {
  useAllProductsStore,
  type Product,
  type ProductFormData,
} from "@/stores/useAllProductsStore "; // ✅ removed trailing space
import { clx } from "@/utlities/clx";

interface ProductModalProps {
  isOpen: boolean;
  mode: "add" | "edit";
  product?: Product | null;
  onClose: () => void;
  onSubmit: (data: ProductFormData) => void;
}

interface ImagePreview {
  file?: File;
  url: string;
  name: string;
  isExisting: boolean;
}

const statusOptions: SelectOption<Product["status"]>[] = [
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
];

const initialFormData: ProductFormData = {
  name: "",
  sku: "",
  price: 0,
  stock: 0,
  category: "",
  manufacturerId: "",
  manufacturerName: "",
  status: "active",
  images: [],
  description: "",
};

export default function AdminProductModal({
  isOpen,
  mode,
  product,
  onClose,
  onSubmit,
}: ProductModalProps) {
  const categories = useAllProductsStore((state) => state.categories);

  const [formData, setFormData] = useState<ProductFormData>(initialFormData);
  const [imagePreviews, setImagePreviews] = useState<ImagePreview[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const categoryOptions = useMemo<SelectOption<string>[]>(() => {
    return categories.map((category) => ({
      value: category,
      label: category,
    }));
  }, [categories]);

  // Initialize form when mode changes or product changes
  useEffect(() => {
    if (!isOpen) return;

    if (mode === "edit" && product) {
      setFormData({
        name: product.name,
        sku: product.sku,
        price: product.price,
        stock: product.stock,
        category: product.category,
        manufacturerId: product.manufacturerId,
        manufacturerName: product.manufacturerName,
        status: product.status,
        images: product.images || [],
        description: product.description || "",
      });

      setImagePreviews(
        (product.images || []).map((url, index) => ({
          url,
          name: `image-${index + 1}`,
          isExisting: true,
        })),
      );
      return;
    }

    setFormData(initialFormData);
    setImagePreviews([]);
  }, [isOpen, mode, product]);

  // lock page scroll + main container scroll when dialog open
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

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // cleanup object URLs
  useEffect(() => {
    return () => {
      imagePreviews.forEach((preview) => {
        if (!preview.isExisting && preview.url.startsWith("blob:")) {
          URL.revokeObjectURL(preview.url);
        }
      });
    };
  }, [imagePreviews]);

  const imageCountLabel = useMemo(() => {
    const count = imagePreviews.length;
    return count === 1 ? "1 image selected" : `${count} images selected`;
  }, [imagePreviews.length]);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const nextPreviews = files.map((file) => ({
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      isExisting: false,
    }));

    setImagePreviews((prev) => [...prev, ...nextPreviews]);
    e.target.value = "";
  };

  const removeImage = (indexToRemove: number) => {
    setImagePreviews((prev) => {
      const target = prev[indexToRemove];
      if (target && !target.isExisting && target.url.startsWith("blob:")) {
        URL.revokeObjectURL(target.url);
      }
      return prev.filter((_, index) => index !== indexToRemove);
    });
  };

  const uploadImages = async (): Promise<string[]> => {
    const existingUrls = imagePreviews
      .filter((preview) => preview.isExisting)
      .map((preview) => preview.url);

    const newFiles = imagePreviews
      .filter((preview) => !preview.isExisting && preview.file)
      .map((preview) => preview.file as File);

    if (!newFiles.length) return existingUrls;

    const uploadFormData = new FormData();
    newFiles.forEach((file) => uploadFormData.append("images", file));

    const response = await fetch("/api/upload/products", {
      method: "POST",
      body: uploadFormData,
    });

    if (!response.ok) throw new Error("Failed to upload images");

    const result = (await response.json()) as { urls: string[] };
    return [...existingUrls, ...result.urls];
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setIsUploading(true);

      const uploadedImageUrls = await uploadImages();

      onSubmit({
        ...formData,
        category: formData.category.trim(),
        images: uploadedImageUrls,
      });

      // Close after successful submit (optional, but usually desired)
      onClose();
    } catch (error) {
      console.error(error);
      alert("Image upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" />

        <Dialog.Content
          onOpenAutoFocus={(e) => e.preventDefault()} // ✅ no auto focus
          className={clx(
            "fixed left-1/2 top-1/2 z-50 w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 px-4 py-6",
          )}
        >
          {/* Outer Modal Frame (does NOT scroll) */}
          <div className="flex h-full max-h-[90vh] flex-col rounded-2xl bg-white p-6 shadow-xl">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <Dialog.Title className="text-xl font-semibold text-gray-800">
                {mode === "add" ? "Add Product" : "Edit Product"}
              </Dialog.Title>

              <Dialog.Close asChild>
                <button
                  type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100"
                >
                  <i className="bi bi-x-lg" />
                </button>
              </Dialog.Close>
            </div>

            {/* Form (scrolls) */}
            <form
              onSubmit={handleSubmit}
              className={clx(
                "grid flex-1 grid-cols-1 gap-4 overflow-y-auto pr-1 md:grid-cols-2",
                styles.custom_scrollBar,
              )}
            >
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 outline-none transition focus:border-wood"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">SKU</label>
                <input
                  type="text"
                  value={formData.sku}
                  onChange={(e) =>
                    setFormData({ ...formData, sku: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 outline-none transition focus:border-wood"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Price
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 outline-none transition focus:border-wood"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Stock
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.stock}
                  onChange={(e) =>
                    setFormData({ ...formData, stock: Number(e.target.value) })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 outline-none transition focus:border-wood"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Category
                </label>
                <CustomSelect<string>
                  options={categoryOptions}
                  value={formData.category}
                  onChange={(value) =>
                    setFormData({ ...formData, category: value })
                  }
                  placeholder="Select category"
                  scrollParentToBottomOnOpen
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Status
                </label>
                <CustomSelect<Product["status"]>
                  options={statusOptions}
                  value={formData.status}
                  onChange={(value) =>
                    setFormData({
                      ...formData,
                      status: value,
                    })
                  }
                  placeholder="Select status"
                  scrollParentToBottomOnOpen
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Manufacturer ID
                </label>
                <input
                  type="text"
                  value={formData.manufacturerId}
                  onChange={(e) =>
                    setFormData({ ...formData, manufacturerId: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 outline-none transition focus:border-wood"
                  placeholder="e.g. 1"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Factory Name
                </label>
                <input
                  type="text"
                  value={formData.manufacturerName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      manufacturerName: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 outline-none transition focus:border-wood"
                  placeholder="e.g. Oakline Factory"
                  required
                />
              </div>

              <div className="space-y-3 md:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Product Images
                  </label>
                  <span className="text-xs text-gray-500">
                    {imageCountLabel}
                  </span>
                </div>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFilesChange}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 outline-none transition file:mr-4 file:rounded-lg file:border-0 file:bg-wood file:px-4 file:py-2 file:text-white hover:file:bg-wood-dark"
                />

                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {imagePreviews.length > 0 ? (
                    imagePreviews.map((preview, index) => (
                      <div
                        key={`${preview.name}-${index}`}
                        className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                      >
                        <img
                          src={preview.url}
                          alt={preview.name}
                          className="h-32 w-full object-cover"
                        />

                        <div className="flex items-center justify-between gap-2 p-2">
                          <p className="truncate text-xs text-gray-500">
                            {preview.name}
                          </p>

                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                          >
                            <i className="bi bi-trash3" />
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full flex h-40 flex-col items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-400">
                      <i className="bi bi-images text-3xl" />
                      <span>No images selected</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 outline-none transition focus:border-wood"
                />
              </div>

              {/* Footer */}
              <div className="mt-2 flex items-center justify-end gap-3 border-t border-gray-100 pt-4 md:col-span-2">
                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="cursor-pointer rounded-xl border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-50"
                    disabled={isUploading}
                  >
                    Cancel
                  </button>
                </Dialog.Close>

                <button
                  type="submit"
                  disabled={isUploading}
                  className="cursor-pointer rounded-xl bg-wood px-4 py-2 text-white transition hover:bg-wood-dark disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isUploading
                    ? "Uploading..."
                    : mode === "add"
                      ? "Add Product"
                      : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
