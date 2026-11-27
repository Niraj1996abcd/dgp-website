import { useSearchParams } from "react-router-dom";
import { useProducts } from "../api/products";
import ProductCard from "../components/ProductCard";
import { Gift, SlidersHorizontal } from "lucide-react";

export default function Products() {
  const [params] = useSearchParams();
  const category = params.get("category") || undefined;
  const search = params.get("search") || undefined;
  const city = localStorage.getItem("cityname") || undefined;

  const { data: products = [], isLoading, isError } = useProducts({ category, search, city });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="section-title">
          {search ? `Results for “${search}”` : category ? category.charAt(0).toUpperCase() + category.slice(1) : "All Gifts"}
        </h1>
        <p className="mt-1 text-gray-500 dark:text-gray-400">
          {isLoading ? "Loading..." : `${products.length} products found`}
        </p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters - simple */}
        <aside className="hidden w-56 shrink-0 lg:block">
          <div className="card sticky top-28 p-5">
            <h3 className="mb-4 flex items-center gap-2 font-semibold">
              <SlidersHorizontal size={16} /> Filters
            </h3>
            <div className="space-y-2 text-sm">
              {["cakes", "bouquets", "decorations", "personalized", "candlelight"].map((c) => (
                <a
                  key={c}
                  href={`/products?category=${c}`}
                  className={`block rounded-lg px-3 py-2 capitalize transition hover:bg-primary-50 ${
                    category === c ? "bg-primary-50 font-medium text-primary-600" : "text-gray-600 dark:text-gray-300 dark:text-gray-600"
                  }`}
                >
                  {c}
                </a>
              ))}
              <a href="/products" className="block rounded-lg px-3 py-2 text-gray-600 dark:text-gray-300 dark:text-gray-600 hover:bg-primary-50">
                All
              </a>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="aspect-square bg-gray-200 dark:bg-gray-700" />
                  <div className="space-y-2 p-4">
                    <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
                    <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div className="rounded-2xl border border-dashed border-red-200 bg-red-50 py-16 text-center">
              <p className="text-red-600">Failed to load products. Is the backend running?</p>
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 py-16 text-center">
              <Gift className="mx-auto mb-3 text-gray-300 dark:text-gray-600" size={48} />
              <p className="text-gray-500 dark:text-gray-400">No products found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
