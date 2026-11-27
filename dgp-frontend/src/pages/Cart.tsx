import { Link } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart, useRemoveFromCart } from "../api/cart";
import { formatCurrency } from "../lib/utils";
import { getCurrentUser } from "../api/auth";

export default function Cart() {
  const user = getCurrentUser();
  const { data: cart = [], isLoading } = useCart();
  const remove = useRemoveFromCart();

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <ShoppingBag className="mx-auto mb-4 text-gray-300 dark:text-gray-600" size={56} />
        <h1 className="section-title">Your cart is waiting</h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">Please login to view your cart</p>
        <Link to="/login" className="btn-primary mt-6">Login</Link>
      </div>
    );
  }

  const total = cart.reduce((sum: number, item: any) => {
    const price = item.price || item.product?.discountedPrice || item.product?.price || 0;
    return sum + price * (item.quantity || 1);
  }, 0);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="section-title mb-8">Shopping Cart</h1>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="card flex animate-pulse gap-4 p-4">
              <div className="h-24 w-24 rounded-xl bg-gray-200 dark:bg-gray-700" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-700" />
                <div className="h-3 w-1/4 rounded bg-gray-200 dark:bg-gray-700" />
              </div>
            </div>
          ))}
        </div>
      ) : cart.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 py-16 text-center">
          <ShoppingBag className="mx-auto mb-3 text-gray-300 dark:text-gray-600" size={48} />
          <p className="text-gray-500 dark:text-gray-400">Your cart is empty</p>
          <Link to="/products" className="btn-primary mt-4">Continue Shopping</Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cart.map((item: any) => {
              const product = item.product || item;
              const name = product.name || item.name || "Product";
              const image = product.images?.[0] || item.image || "https://placehold.co/100";
              const price = item.price || product.discountedPrice || product.price || 0;
              return (
                <div key={item._id} className="card flex gap-4 p-4">
                  <img src={image} alt={name} className="h-24 w-24 rounded-xl object-cover" />
                  <div className="flex flex-1 flex-col">
                    <h3 className="font-semibold">{name}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Qty: {item.quantity || 1}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="font-bold text-primary-600">{formatCurrency(price)}</span>
                      <button
                        onClick={() => remove.mutate(item._id)}
                        className="rounded-full p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card h-fit p-6">
            <h3 className="mb-4 font-semibold">Order Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Delivery</span>
                <span className="text-green-600">Calculated at checkout</span>
              </div>
              <div className="border-t border-gray-100 dark:border-gray-800 pt-3 flex justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-primary-600">{formatCurrency(total)}</span>
              </div>
            </div>
            <Link to="/checkout" className="btn-primary mt-6 w-full !py-3">
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
