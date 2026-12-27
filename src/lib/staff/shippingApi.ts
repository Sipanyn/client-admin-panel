import { staffApi } from "./client";

export type ShippingMethod = "air" | "sea" | "land";

export type ShippingRate = {
  id: number;
  country_code: string;
  method: ShippingMethod;
  base_cost: string | number;
  per_kg: string | number | null;
  currency: string | null;
  estimated_days: number | null;
};

export type RateInput = {
  country_code: string;
  method: ShippingMethod;
  base_cost: number;
  per_kg: number;
  currency: string;
  estimated_days?: number;
  is_active: boolean;
};

export const listRates = (country: string) =>
  staffApi.get<ShippingRate[]>("/shipping/options", {
    params: { country_code: country },
  });

export const saveRate = (input: RateInput) =>
  staffApi.post<ShippingRate>("/admin/shipping/rates", input);
