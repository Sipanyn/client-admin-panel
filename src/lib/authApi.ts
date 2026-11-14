import { api } from "./api";

export type Customer = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  profile_image: string | null;
  address: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  phone?: string;
  password: string;
  password_confirmation: string;
};

type AuthResponse = { message: string; token: string; user: Customer };

export const registerCustomer = (payload: RegisterPayload) =>
  api.post<AuthResponse>("/customer/register", payload);

export const loginCustomer = (payload: { email: string; password: string }) =>
  api.post<AuthResponse>("/customer/login", payload);

export const fetchProfile = () =>
  api.get<{ status: boolean; user: Customer }>("/customer/profile");

export const displayName = (user: Customer | null) =>
  user?.name || user?.email?.split("@")[0] || "WoodCraft member";

export type UpdateProfilePayload = {
  name?: string;
  phone?: string | null;
  profile_image?: string | null;
  address?: string | null;
};

export const updateCustomerProfile = (payload: UpdateProfilePayload) =>
  api.put<{ message: string; user: Customer }>("/customer/profile", payload);
