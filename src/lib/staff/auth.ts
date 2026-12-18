import { staffApi } from "./client";

export type StaffRole = "admin" | "support";

export const isStaffRole = (role: unknown): role is StaffRole =>
  role === "admin" || role === "support";

export type StaffUser = {
  id: number;
  name: string;
  email: string;
  role: string | null;
  phone?: string | null;
  profile_image: string | null;
};

export const loginStaff = (payload: { email: string; password: string }) =>
  staffApi.post<{ message: string; token: string; user: StaffUser }>(
    "/staff/login",
    payload,
  );

export const fetchStaffProfile = () =>
  staffApi.get<{ status: boolean; user: StaffUser }>("/staff/profile");

export const logoutStaff = () => staffApi.post("/staff/logout");
