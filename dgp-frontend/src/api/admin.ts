import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "./client";
import toast from "react-hot-toast";
import type { Product } from "../types";

// ─── Auth helpers ───────────────────────────────────────────
export function getAdminToken(): string {
  return localStorage.getItem("admin_token") || "";
}

export function isAdminLoggedIn(): boolean {
  return !!getAdminToken();
}

export function adminLogout() {
  localStorage.removeItem("admin_token");
  window.location.href = "/adminlogin";
}

// ─── Login / Register ───────────────────────────────────────
export function useAdminLogin() {
  return useMutation({
    mutationFn: async (payload: { email: string; password: string }) => {
      const { data } = await api.post("/admin/login", payload);
      return data;
    },
    onSuccess: (data) => {
      localStorage.setItem("admin_token", data.token);
      toast.success("Admin login successful");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Admin login failed");
    },
  });
}

export function useAdminRegister() {
  return useMutation({
    mutationFn: async (payload: {
      name: string;
      email: string;
      password: string;
      adminID?: string;
      adminPass?: string;
    }) => {
      const { data } = await api.post("/admin/register", payload);
      return data;
    },
    onSuccess: (data) => {
      if (data.token) {
        localStorage.setItem("admin_token", data.token);
      }
      toast.success("Admin registered successfully");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Registration failed");
    },
  });
}

// ─── Products (admin) ───────────────────────────────────────
const adminHeaders = () => ({
  authorization: getAdminToken(),
});

export function useAdminProducts() {
  return useQuery({
    queryKey: ["admin", "products"],
    queryFn: async () => {
      const { data } = await api.get("/products/all", {
        headers: adminHeaders(),
      });
      return (data.data || data || []) as Product[];
    },
    enabled: isAdminLoggedIn(),
  });
}

export function useAddProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: Partial<Product> & Record<string, any>) => {
      const { data } = await api.post("/products/add", payload, {
        headers: adminHeaders(),
      });
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      toast.success("Product added");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to add product");
    },
  });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      ...payload
    }: { id: string } & Partial<Product> & Record<string, any>) => {
      const { data } = await api.patch(`/products/update/${id}`, payload, {
        headers: adminHeaders(),
      });
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      toast.success("Product updated");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to update product");
    },
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await api.delete(`/products/delete/${id}`, {
        headers: adminHeaders(),
      });
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin", "products"] });
      toast.success("Product deleted");
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to delete product");
    },
  });
}

// ─── Orders (admin) ─────────────────────────────────────────
export function useAdminOrders() {
  return useQuery({
    queryKey: ["admin", "orders"],
    queryFn: async () => {
      const { data } = await api.get("/orders", {
        headers: adminHeaders(),
      });
      return data.data || data || [];
    },
    enabled: isAdminLoggedIn(),
  });
}
