// import styles from './admin-products-header.module.css';

interface AdminProductsHeaderProps {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  onAddProduct: () => void;
}

export default function AdminProductsHeader({
  searchTerm,
  setSearchTerm,
  onAddProduct,
}: AdminProductsHeaderProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Products</h1>
        <p className="text-sm text-gray-500">
          Manage products, pricing, stock, and availability.
        </p>
      </div>

      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
        <div className="relative w-full md:w-80">
          <i className="bi bi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-gray-300 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-wood-dark"
          />
        </div>

        <button
          type="button"
          onClick={onAddProduct}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-wood px-4 py-2 text-white transition hover:bg-wood-dark"
        >
          <i className="bi bi-plus-lg"></i>
          Add Product
        </button>
      </div>
    </div>
  );
}
