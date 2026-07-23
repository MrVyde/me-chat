import { api } from "@/lib/api";
import { SearchedUser } from "@/types/searched-user";

class UserService {
  async searchUsers(
    query: string
  ): Promise<SearchedUser[]> {
    const { data } = await api.get<SearchedUser[]>(
      "/users/search",
      {
        params: {
          q: query,
        },
      }
    );

    return data;
  }
}

export const userService = new UserService();