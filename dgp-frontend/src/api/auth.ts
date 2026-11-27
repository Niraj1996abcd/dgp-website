import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "./client";
import Cookies from "js-cookie";
import type { User } from "../types";
import toast from "react-hot-toast";

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export function useLogin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const { data } = await api.post("/auth/login", payload);
      return data;
    },
    onSuccess: (data) => {
      Cookies.set("token", data.token, { expires: 7 });
      localStorage.setItem("token", data.token);
      localStorage.setItem("userdetails", JSON.stringify(data.data));
      qc.invalidateQueries({ queryKey: ["user"] });
      toast.success("Welcome back!");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Login failed");
    },
  });
}

export function useRegister() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      const { data } = await api.post("/auth/register", payload);
      return data;
    },
    onSuccess: (data) => {
      Cookies.set("token", data.token, { expires: 7 });
      localStorage.setItem("token", data.token);
      localStorage.setItem("userdetails", JSON.stringify(data.data));
      qc.invalidateQueries({ queryKey: ["user"] });
      toast.success("Account created successfully!");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Registration failed");
    },
  });
}

export function getCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem("userdetails");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function logout() {
  Cookies.remove("token");
  localStorage.removeItem("token");
  localStorage.removeItem("userdetails");
  window.location.href = "/";
}
