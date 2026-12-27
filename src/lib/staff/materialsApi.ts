import { staffApi } from "./client";

export type Material = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  base_price: string | number | null;
  currency: string | null;
  specifications: Record<string, unknown> | null;
  is_active: boolean;
};

export type MaterialInput = {
  name: string;
  slug?: string;
  description: string;
  base_price?: number;
  currency?: string;
  specifications: Record<string, unknown>;
  is_active: boolean;
};

export const listMaterials = () => staffApi.get<Material[]>("/materials");
export const createMaterial = (input: MaterialInput) =>
  staffApi.post<Material>("/admin/materials", input);
export const updateMaterial = (id: number, input: MaterialInput) =>
  staffApi.put<Material>(`/admin/materials/${id}`, input);
