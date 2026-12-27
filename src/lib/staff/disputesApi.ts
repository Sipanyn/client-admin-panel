import { staffApi } from "./client";

export type Dispute = {
  id: number;
  reason: string;
  description: string;
  status: string | null;
  resolution: string | null;
  created_at: string;
  order?: { order_code?: string } | null;
};

type Page = { data: Dispute[]; current_page: number; last_page: number };

export const listDisputes = (page: number) =>
  staffApi.get<Page>("/admin/disputes", { params: { page } });

export const resolveDispute = (
  id: number,
  input: { status: "resolved" | "rejected"; resolution: string },
) => staffApi.post<Dispute>(`/admin/disputes/${id}/resolve`, input);
