import { create } from "zustand";

// statuses:
// active — the product is live and visible to customers
// inactive — the product exists in admin, but it is hidden
// draft — the product is still being prepared; usually incomplete

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  manufacturerId: string;
  manufacturerName: string;
  status: "active" | "inactive" | "draft";
  images: string[];
  description?: string;
  createdAt: string;
}

export interface ProductFormData {
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  manufacturerId: string;
  manufacturerName: string;
  status: Product["status"];
  images: string[];
  description?: string;
}

interface AllProductsState {
  products: Product[];
  categories: string[];
  isLoading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (data: ProductFormData) => Promise<void>;
  updateProduct: (id: string, data: ProductFormData) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  addCategory: (categoryName: string) => boolean;
  deleteCategory: (categoryName: string) => boolean;
}

const mockProducts: Product[] = [
  {
    id: "1",
    name: "Modern Chair",
    sku: "CHR-001",
    price: 120,
    stock: 18,
    category: "Chairs",
    manufacturerId: "1",
    manufacturerName: "Oakline Factory",
    status: "active",
    images: ["/images/chair1.png", "/images/chair2.png"],
    description: "Comfortable modern chair for dining spaces.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Wooden Table",
    sku: "TBL-002",
    price: 340,
    stock: 6,
    category: "Tables",
    manufacturerId: "2",
    manufacturerName: "Nordic Wood Works",
    status: "draft",
    images: ["/images/table1.png", "/images/table2.png"],
    description: "Solid wood table with matte finish.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Wooden Chair",
    sku: "CHR-002",
    price: 440,
    stock: 16,
    category: "Chairs",
    manufacturerId: "2",
    manufacturerName: "Nordic Wood Works",
    status: "inactive",
    images: ["/images/chair3.png"],
    description: "Solid wood chair with matte finish.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Minimalist Bookshelf",
    sku: "BSH-004",
    price: 210,
    stock: 12,
    category: "Shelving",
    manufacturerId: "3",
    manufacturerName: "Elegance Pine Co.",
    status: "active",
    images: ["/images/shelf1.png"],
    description: "Five-tier pine wood bookshelf with a natural finish.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "5",
    name: "Rustic Coffee Table",
    sku: "TBL-005",
    price: 185,
    stock: 0,
    category: "Tables",
    manufacturerId: "1",
    manufacturerName: "Oakline Factory",
    status: "inactive",
    images: ["/images/coffee-table1.png", "/images/coffee-table2.png"],
    description: "Reclaimed oak coffee table with industrial metal legs.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "6",
    name: "Velvet Accent Chair",
    sku: "CHR-006",
    price: 290,
    stock: 25,
    category: "Chairs",
    manufacturerId: "4",
    manufacturerName: "ComfortCraft Ltd",
    status: "active",
    images: ["/images/velvet-chair1.png"],
    description: "Deep emerald velvet chair with dark walnut legs.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "7",
    name: "Luxe Sideboard",
    sku: "SBD-007",
    price: 520,
    stock: 4,
    category: "Storage",
    manufacturerId: "2",
    manufacturerName: "Nordic Wood Works",
    status: "draft",
    images: ["/images/sideboard1.png", "/images/sideboard-detail.png"],
    description: "Handcrafted sideboard featuring geometric wood patterns.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "8",
    name: "Outdoor Bench",
    sku: "BNC-008",
    price: 150,
    stock: 30,
    category: "Outdoor",
    manufacturerId: "3",
    manufacturerName: "Elegance Pine Co.",
    status: "active",
    images: ["/images/bench1.png"],
    description: "Weather-resistant teak bench suitable for garden or patio.",
    createdAt: new Date().toISOString(),
  },
];

const initialCategories = Array.from(
  new Set(
    mockProducts.map((product) => product.category.trim()).filter(Boolean),
  ),
);

function hasCategory(categories: string[], categoryName: string) {
  return categories.some(
    (category) => category.toLowerCase() === categoryName.toLowerCase(),
  );
}

export const useAllProductsStore = create<AllProductsState>((set, get) => ({
  products: mockProducts,
  categories: initialCategories,
  isLoading: false,
  error: null,

  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    // Mock API delay
    await new Promise((resolve) => setTimeout(resolve, 400));
    set({ isLoading: false });
  },

  addProduct: async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const trimmedCategory = data.category.trim();

    set((state) => {
      // Auto-add category if it doesn't exist when adding a product
      const nextCategories =
        trimmedCategory && !hasCategory(state.categories, trimmedCategory)
          ? [...state.categories, trimmedCategory]
          : state.categories;

      return {
        products: [
          {
            ...data,
            category: trimmedCategory,
            images: data.images ?? [],
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
          },
          ...state.products,
        ],
        categories: nextCategories,
      };
    });
  },

  updateProduct: async (id, data) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const trimmedCategory = data.category.trim();

    set((state) => {
      const nextCategories =
        trimmedCategory && !hasCategory(state.categories, trimmedCategory)
          ? [...state.categories, trimmedCategory]
          : state.categories;

      return {
        products: state.products.map((product) =>
          product.id === id
            ? {
                ...product,
                ...data,
                category: trimmedCategory,
                images: data.images ?? [],
              }
            : product,
        ),
        categories: nextCategories,
      };
    });
  },

  deleteProduct: async (id) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    set((state) => ({
      products: state.products.filter((product) => product.id !== id),
    }));
  },

  addCategory: (categoryName) => {
    const trimmed = categoryName.trim();
    if (!trimmed) return false;

    const exists = get().categories.some(
      (category) => category.toLowerCase() === trimmed.toLowerCase(),
    );

    if (exists) return false;

    set((state) => ({
      categories: [...state.categories, trimmed],
    }));

    return true;
  },

  deleteCategory: (categoryName) => {
    const trimmed = categoryName.trim();
    if (!trimmed) return false;

    // Safety check: Prevent deletion if ANY product is using this category
    const isUsed = get().products.some(
      (product) => product.category.toLowerCase() === trimmed.toLowerCase(),
    );

    if (isUsed) {
      console.warn(
        `Cannot delete category "${trimmed}": it is in use by products.`,
      );
      return false;
    }

    const exists = get().categories.some(
      (category) => category.toLowerCase() === trimmed.toLowerCase(),
    );

    if (!exists) return false;

    set((state) => ({
      categories: state.categories.filter(
        (category) => category.toLowerCase() !== trimmed.toLowerCase(),
      ),
    }));

    return true;
  },
}));
