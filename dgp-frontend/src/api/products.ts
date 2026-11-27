import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "./client";
import type { Product } from "../types";

export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: (filters: Record<string, string>) => [...productKeys.lists(), filters] as const,
  details: () => [...productKeys.all, "detail"] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
};

export function useProducts(params?: { city?: string; category?: string; search?: string }) {
  return useQuery({
    queryKey: productKeys.list(params || {}),
    queryFn: async () => {
      const searchParams = new URLSearchParams();
      if (params?.city) searchParams.set("city", params.city);
      if (params?.category) searchParams.set("category", params.category);
      if (params?.search) searchParams.set("search", params.search);
      const qs = searchParams.toString();
      const url = qs ? `/products/?${qs}` : "/products/all";
      const { data } = await api.get(url);
      return (data.data || data || []) as Product[];
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: async () => {
      const { data } = await api.get(`/products/${id}`);
      return (data.data || data) as Product;
    },
    enabled: !!id,
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: [...productKeys.all, "featured"],
    queryFn: async () => {
      const { data } = await api.get("/products/all");
      const products = (data.data || data || []) as Product[];
      return products.slice(0, 8);
    },
  });
}
