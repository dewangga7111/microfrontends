import { apiClient } from "@/utils/api-client";
import { User } from "@/types/users";

export const getUsers = (params: Record<string, any> = {}, page = 1, limit = 10) =>
  apiClient.get("/users", {
    params: { ...params, limit, skip: (page - 1) * limit },
  });

export const getUserById = (id: number) =>
  apiClient.get<User>(`/users/${id}`);

export const createUser = (data: Omit<User, "id">) =>
  apiClient.post("/users", data);

export const updateUser = (id: number, data: Partial<User>) =>
  apiClient.put(`/users/${id}`, data);

export const deleteUser = (id: number) =>
  apiClient.delete(`/users/${id}`);
