// types/auth.ts

import { User } from "./user";

export interface AuthResponse {
  user: User;
}

export type LoginData = {
  emailOrUsername: string;
  password: string;
};

export type RegisterData = {
  email: string;
  username: string;
  password: string;
};