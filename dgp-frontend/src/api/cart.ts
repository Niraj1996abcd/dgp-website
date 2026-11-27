import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "./client";
import toast from "react-hot-toast";
import { getCurrentUser } from "./auth";

export const cartKeys = {
  all: ["cart"] as const,
  user: (userId: string) => [...cartKeys.all, userId] as const,
};

export function useCart() {
  const user = getCurrentUser();
  return useQuery({
    queryKey: cartKeys.user(user?._id || "guest"),
    queryFn: async () => {
      if (!user?._id) return [];
      const { data } = await api.get(`/cart/${user._id}`);
      return data.data || data || [];
    },
    enabled: !!user?._id,
  });
}

export function useAddToCart() {
  const qc = useQueryClient();
  const user = getCurrentUser();
  return useMutation({
    mutationFn: async (payload: { productId: string; quantity?: number }) => {
      if (!user?._id) throw new Error("Please login first");
      const { data } = await api.post("/cart/add", {
        userId: user._id,
        productId: payload.productId,
        quantity: payload.quantity || 1,
      });
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: cartKeys.all });
      toast.success("Added to cart");
    },
    onError: (err: any) => {
      toast.error(err?.message || err?.response?.data?.message || "Could not add to cart");
    },
  });
}

export function useRemoveFromCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (cartItemId: string) => {
      const { data } = await api.delete(`/cart/${cartItemId}`);
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: cartKeys.all });
      toast.success("Removed from cart");
    },
  });
}
