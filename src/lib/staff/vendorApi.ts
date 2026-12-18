import { staffApi } from "./client";

// What GET /admin/vendors returns for each manufacturer.
export type ServerVendor = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  status: string;
  wallet_balance: string | number;
  orders_count?: number;
  ceo_name?: string | null;
  address?: string | null;
};

export type VendorInput = {
  name: string;
  email: string;
  phone: string;
  password: string;
  ceo_name: string;
  address: string;
};

export const listVendors = (signal?: AbortSignal) =>
  staffApi.get<ServerVendor[]>("/admin/vendors", { signal });

export const createVendor = (input: VendorInput) =>
  staffApi.post<ServerVendor>("/admin/vendors", input);

export const updateVendor = (
  id: string,
  patch: { name?: string; phone?: string; status?: string },
) => staffApi.put<ServerVendor>(`/admin/vendors/${id}`, patch);

export const deleteVendor = (id: string) =>
  staffApi.delete(`/admin/vendors/${id}`);
