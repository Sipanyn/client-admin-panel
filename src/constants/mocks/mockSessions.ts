// src/mocks/mockSession.ts
import type { Session, User } from "@supabase/supabase-js";

export const mockUser: User = {
  id: "8f540a3f-8f26-4e24-9e22-0f6c662318d1",
  aud: "authenticated",
  role: "authenticated",
  email: "sipan@example.com",
  created_at: "2026-08-20T10:30:00.000Z",
  updated_at: "2026-08-20T10:30:00.000Z",
  last_sign_in_at: "2026-08-20T14:15:00.000Z",

  app_metadata: {
    provider: "email",
    providers: ["email"],
  },

  user_metadata: {
    full_name: "Sipan Younan",
    name: "Sipan",
    avatar_url:
      "https://ui-avatars.com/api/?name=Sipan+Younan&background=8b5e3c&color=fff&bold=true&size=128",
  },
};

export const mockSession: Session = {
  access_token: "mock-access-token",
  refresh_token: "mock-refresh-token",
  expires_in: 3600,
  expires_at: Math.floor(Date.now() / 1000) + 3600,
  token_type: "bearer",
  user: mockUser,
};
