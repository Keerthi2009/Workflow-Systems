import api from "./axios";
import type { LoginRequest, LoginResponse } from "../types/auth.types";

export const loginApi = async (
  payload: LoginRequest,
): Promise<LoginResponse> => {
  const res = await api.post("/auth/login", payload);
  return res.data;
};

export const getProfile = async (): Promise<LoginResponse["user"]> => {
  const res = await api.get("/auth/profile");
  return res.data.user;
};
