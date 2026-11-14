// import styles from './admin-dashboard-products.module.css';

import { useEffect, useMemo, useState } from "react";
import {
  useAllProductsStore,
  type Product,
  type ProductFormData,
} from "@/stores/useAllProductsStore ";
import AdminProductModal from "@/base/admin-product-modal/admin-product-modal";
import AdminProductsTable from "@/components/admin-dashboard/admin-products-table/admin-products-table";
import AdminProductsHeader from "@/components/admin-dashboard/admin-products-header/admin-products-header";

export default function AdminDashboardProducts() {
  const { products, fetchProducts, addProduct, updateProduct, deleteProduct } =
    useAllProductsStore();

  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    if (!term) return products;

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(term) ||
        product.sku.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term),
    );
  }, [products, searchTerm]);

  const handleAddProduct = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: ProductFormData) => {
    if (editingProduct) {
      await updateProduct(editingProduct.id, data);
    } else {
      await addProduct(data);
    }

    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleDelete = async (id: string) => {
    await deleteProduct(id);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <>
      <div className="space-y-6">
        <AdminProductsHeader
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onAddProduct={handleAddProduct}
        />

        <AdminProductsTable
          products={filteredProducts}
          onEdit={handleEditProduct}
          onDelete={handleDelete}
        />
      </div>
      <AdminProductModal
        isOpen={isModalOpen}
        mode={editingProduct ? "edit" : "add"}
        product={editingProduct}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
      />
    </>
  );
}
