import { api } from "./api";
import type { AddressData } from "@/components/types/types";

type ServerAddress = {
  id: number;
  customer_id: number;
  receiver_name: string;
  receiver_phone: string;
  country: string | null;
  province: string | null;
  city: string;
  street: string;
  street2: string | null;
  postal_code: string | null;
  is_default: boolean;
  created_at: string;
  updated_at: string;
};

const formServer = (a: ServerAddress): AddressData => ({
  id: String(a.id),
  receiverName: a.receiver_name,
  receiverPhone: a.receiver_phone,
  country: a.country ?? "",
  province: a.province ?? "",
  city: a.city,
  street: a.street,
  street2: a.street2 ?? "",
  postalCode: a.postal_code ?? "",
  isDefault: a.is_default,
});

const toServer = (a: Omit<AddressData, "id">) => ({
  receiver_name: a.receiverName,
  receiver_phone: a.receiverPhone,
  country: a.country || null,
  province: a.province || null,
  city: a.city,
  street: a.street,
  street2: a.street2 || null,
  postal_code: a.postalCode || null,
  is_default: a.isDefault,
});

export const getAddresses = async () =>
  (await api.get<ServerAddress[]>("/customer/addresses")).map(formServer);

export const createAddress = async (address: Omit<AddressData, "id">) =>
  formServer(
    await api.post<ServerAddress>("/customer/addresses", toServer(address)),
  );

export const updateAddressApi = async (address: AddressData) =>
  formServer(
    await api.put<ServerAddress>(
      `/customer/addresses/${address.id}`,
      toServer(address),
    ),
  );

export const deleteAddressApi = (id: string) =>
  api.delete<{ message: string }>(`/customer/addresses/${id}`);

export const setDefaultAddressApi = (id: string) =>
  api.post<{ message: string }>(`/customer/addresses/${id}/default`);
