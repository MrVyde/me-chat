import { api } from "@/lib/api";

class AuthService {
  async me() {
    const { data } = await api.get("/auth/me");
    return data;
  }
}

export const authService = new AuthService();