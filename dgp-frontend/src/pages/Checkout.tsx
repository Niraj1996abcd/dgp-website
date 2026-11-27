import { Link } from "react-router-dom";
import { useCart } from "../api/cart";
import { formatCurrency } from "../lib/utils";
import { getCurrentUser } from "../api/auth";

export default function Checkout() {
  const user = getCurrentUser();
  const { data: cart = [] } = useCart();

  if (!user) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500 dark:text-gray-400">Please login to checkout</p>
        <Link to="/login" className="btn-primary mt-4">Login</Link>
      </div>
    );
  }

  const total = cart.reduce((sum: number, item: any) => {
    const price = item.price || item.product?.discountedPrice || item.product?.price || 0;
    return sum + price * (item.quantity || 1);
  }, 0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="section-title mb-8">Checkout</h1>
      <div className="card p-6">
        <h2 className="mb-4 font-semibold">Shipping Address</h2>
        <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <input className="input sm:col-span-2" placeholder="Full Name" defaultValue={user.name} required />
          <input className="input" placeholder="Phone" defaultValue={user.phone} required />
          <input className="input" placeholder="Pincode" required />
          <input className="input sm:col-span-2" placeholder="Address Line 1" required />
          <input className="input sm:col-span-2" placeholder="Address Line 2 (optional)" />
          <input className="input" placeholder="City" required />
          <input className="input" placeholder="State" required />
        </form>

        <div className="mt-8 border-t border-gray-100 dark:border-gray-800 pt-6">
          <div className="flex justify-between text-lg font-bold">
            <span>Total Payable</span>
            <span className="text-primary-600">{formatCurrency(total)}</span>
          </div>
          <button className="btn-primary mt-6 w-full !py-3">
            Place Order (Payment Gateway Integration)
          </button>
          <p className="mt-3 text-center text-xs text-gray-400 dark:text-gray-500 dark:text-gray-400">
            Payment integration (CCAvenue etc.) can be wired to the existing backend routes.
          </p>
        </div>
      </div>
    </div>
  );
}
