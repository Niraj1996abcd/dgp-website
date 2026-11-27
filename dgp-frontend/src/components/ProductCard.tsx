import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import type { Product } from "../types";
import { formatCurrency, cn } from "../lib/utils";
import { useAddToCart } from "../api/cart";
import { getCurrentUser } from "../api/auth";
import { useNavigate } from "react-router-dom";

interface Props {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: Props) {
  const addToCart = useAddToCart();
  const user = getCurrentUser();
  const navigate = useNavigate();

  const image = product.images?.[0] || "https://placehold.co/400x400/FFF8F0/E85D04?text=DGP";
  const price = product.discountedPrice || product.price;
  const hasDiscount = product.discountedPrice && product.discountedPrice < product.price;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate("/login");
      return;
    }
    addToCart.mutate({ productId: product._id });
  };

  return (
    <Link
      to={`/experiences/${product.category || "gifts"}/${product._id}`}
      className={cn("card group flex flex-col", className)}
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50 dark:bg-gray-800">
        <img
          src={image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {hasDiscount && (
          <span className="absolute left-3 top-3 rounded-full bg-secondary-500 px-2.5 py-0.5 text-xs font-semibold text-white">
            Sale
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 opacity-0 shadow transition group-hover:opacity-100 hover:bg-white"
        >
          <Heart size={16} className="text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-primary-600">
          {product.category || "Gift"}
        </p>
        <h3 className="line-clamp-2 text-sm font-semibold text-dark dark:text-white group-hover:text-primary-600">
          {product.name}
        </h3>

        {product.rating && (
          <div className="mt-1.5 flex items-center gap-1 text-xs text-amber-500">
            <Star size={12} fill="currentColor" />
            <span>{product.rating.toFixed(1)}</span>
            {product.reviews && <span className="text-gray-400 dark:text-gray-500">({product.reviews})</span>}
          </div>
        )}

        <div className="mt-auto flex items-end justify-between pt-3">
          <div>
            <span className="text-base font-bold text-dark dark:text-white">{formatCurrency(price)}</span>
            {hasDiscount && (
              <span className="ml-1.5 text-xs text-gray-400 dark:text-gray-500 line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>
          <button
            onClick={handleAdd}
            disabled={addToCart.isPending}
            className="rounded-full bg-primary-500 p-2 text-white shadow transition hover:bg-primary-600 disabled:opacity-60"
            title="Add to cart"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </Link>
  );
}
