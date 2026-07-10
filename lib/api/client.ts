import axios from "axios";
import { ApiError } from "./api-error";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (axios.isAxiosError(error)) {
      return Promise.reject(
        new ApiError(
          error.response?.data?.message ??
            "Something went wrong.",
          error.response?.status ?? 500,
          error
        )
      );
    }

    return Promise.reject(
      new ApiError(
        "Unexpected error.",
        500
      )
    );
  }
);