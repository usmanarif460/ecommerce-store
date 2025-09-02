// src/hooks/useProducts.js
import { useMutation } from "@tanstack/react-query";
import { createUser, login } from "../api/user";

export const useCreateUser = () => {
  return useMutation({
    mutationFn: createUser,
  });
};
export const useLogin = () => {
  // New hook for login
  return useMutation({
    mutationFn: login,
  });
};
