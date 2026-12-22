import { staffApi } from "./client";

export type ServerCustomer = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  status: string;
  orders_count?: number;
  created_at?: string;
};

export type ServerStaff = {
  id: number;
  name: string;
  email: string;
  role: string | null;
  phone: string | null;
  created_at?: string;
};

export const listCustomers = (signal?: AbortSignal) =>
  staffApi.get<ServerCustomer[]>("/admin/customers", { signal });

export const createCustomer = (input: {
  name: string;
  email: string;
  phone?: string;
  password: string;
  status: string;
}) => staffApi.post<ServerCustomer>("/admin/customers", input);

export const updateCustomer = (
  id: string,
  patch: { name: string; phone?: string; status: string },
) => staffApi.put<ServerCustomer>(`/admin/customers/${id}`, patch);

export const deleteCustomer = (id: string) =>
  staffApi.delete(`/admin/customers/${id}`);

export const listStaff = (signal?: AbortSignal) =>
  staffApi.get<ServerStaff[]>("/admin/staff", { signal });

export const createStaff = (input: {
  name: string;
  email: string;
  role: string;
  phone?: string;
  password: string;
}) => staffApi.post<ServerStaff>("/admin/staff", input);

export const updateStaff = (
  id: string,
  patch: { name: string; role: string; phone?: string },
) => staffApi.put<ServerStaff>(`/admin/staff/${id}`, patch);

export const deleteStaff = (id: string) =>
  staffApi.delete(`/admin/staff/${id}`);
