import { apiClient } from "./client";

interface ProductsResponse {
  status: boolean;
  data: unknown[];
}

export function getProducts() {
  return apiClient<ProductsResponse>("/products");
}
