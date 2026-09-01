import { api, } from "@/lib/api";
import { User } from "@/types/user";
import { AuthResponse, RegisterData, LoginData, } from "@/types/auth";

class AuthService {
  async me(): Promise<User> {
    const { data } = await api.get<User>("/auth/me");
    return data;
  }

  async register(
    data: RegisterData
  ): Promise<AuthResponse> {
    const { data: response } =
      await api.post<AuthResponse>(
        "/auth/register",
        data
      );

    return response;
  }

  async login(data: LoginData): Promise<AuthResponse> {
    const { data: response } =
        await api.post<AuthResponse>(
            "/auth/login",
            data
        );

    return response;
  }

  async demoLogin(): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>(
    "/auth/demo"
  );

  return data;
}

  async logout() {
    await api.post("/auth/logout");
  }
}

export const authService = new AuthService();