/**
 * App config — all values come from Vite env (must start with VITE_)
 * Access via import.meta.env.VITE_*
 */
export const config = {
  apiUrl: import.meta.env.VITE_API_URL || "http://localhost:8080",

  // Payment / CCAvenue
  apiKey: import.meta.env.VITE_API_KEY as string | undefined,
  merchantId: import.meta.env.VITE_MERCHANT_ID as string | undefined,
  merchantNumericId: import.meta.env.VITE_MERCHANT_NUMERIC_ID as string | undefined,
} as const;
