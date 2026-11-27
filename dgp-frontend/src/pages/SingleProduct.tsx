import { useParams, Link } from "react-router-dom";
import { useProduct } from "../api/products";
import { useAddToCart } from "../api/cart";
import { formatCurrency } from "../lib/utils";
import { ShoppingCart, Heart, ArrowLeft, Star } from "lucide-react";
import { getCurrentUser } from "../api/auth";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function SingleProduct() {
  const { name: id } = useParams<{ category: string; name: string }>();
  const { data: product, isLoading, isError } = useProduct(id || "");
  const addToCart = useAddToCart();
  const user = getCurrentUser();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid animate-pulse gap-8 md:grid-cols-2">
          <div className="aspect-square rounded-2xl bg-gray-200 dark:bg-gray-700" />
          <div className="space-y-4">
            <div className="h-6 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-8 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700" />
            <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-700" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500 dark:text-gray-400">Product not found</p>
        <Link to="/products" className="btn-primary mt-4">Back to products</Link>
      </div>
    );
  }

  const image = product.images?.[0] || "https://placehold.co/600x600/FFF8F0/E85D04?text=DGP";
  const price = product.discountedPrice || product.price;
  const hasDiscount = product.discountedPrice && product.discountedPrice < product.price;

  const handleAdd = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    addToCart.mutate({ productId: product._id, quantity: qty });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link to="/products" className="mb-6 inline-flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600">
        <ArrowLeft size={16} /> Back to products
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-gray-50 dark:bg-gray-800">
          <img src={image} alt={product.name} className="aspect-square w-full object-cover" />
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-primary-600">
            {product.category || "Gift"}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold">{product.name}</h1>

          {product.rating && (
            <div className="mt-2 flex items-center gap-1 text-amber-500">
              <Star size={16} fill="currentColor" />
              <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
              {product.reviews && <span className="text-sm text-gray-400">({product.reviews} reviews)</span>}
            </div>
          )}

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-dark">{formatCurrency(price)}</span>
            {hasDiscount && (
              <span className="text-lg text-gray-400 line-through">{formatCurrency(product.price)}</span>
            )}
          </div>

          {product.description && (
            <p className="mt-6 leading-relaxed text-gray-600 dark:text-gray-300">{product.description}</p>
          )}

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-4 py-2 text-lg font-medium hover:bg-gray-50 dark:hover:bg-white/10 dark:bg-gray-800"
              >
                −
              </button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                className="px-4 py-2 text-lg font-medium hover:bg-gray-50 dark:hover:bg-white/10 dark:bg-gray-800"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={handleAdd}
              disabled={addToCart.isPending}
              className="btn-primary flex-1 !py-3 sm:flex-none"
            >
              <ShoppingCart size={18} />
              {addToCart.isPending ? "Adding..." : "Add to Cart"}
            </button>
            <button className="btn-secondary !py-3">
              <Heart size={18} /> Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
