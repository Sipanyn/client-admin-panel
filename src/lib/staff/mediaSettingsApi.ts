import { staffApi } from "./client";

export type MediaSettings = { media_base_url: string | null };

export const getMediaSettings = () =>
  staffApi.get<MediaSettings>("/admin/settings/media");

export const updateMediaSettings = (input: MediaSettings) =>
  staffApi.put<MediaSettings>("/admin/settings/media", input);
