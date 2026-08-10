import { api } from "@/lib/api";

import type { SearchedUser } from "@/types/searched-user";
import type { User } from "@/types/user";
import type { UpdateProfileData } from "@/schemas/user.schema";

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

  async updateProfile(
    profile: UpdateProfileData
  ): Promise<User> {
    const { data } = await api.patch<User>(
      "/users/profile",
      profile
    );

    return data;
  }
}

export const userService =
  new UserService();