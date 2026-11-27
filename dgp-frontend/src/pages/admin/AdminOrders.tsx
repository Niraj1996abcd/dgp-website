import { useAdminOrders } from "../../api/admin";
import { ShoppingBag } from "lucide-react";
import { formatCurrency } from "../../lib/utils";

export default function AdminOrders() {
  const { data: orders = [], isLoading, isError } = useAdminOrders();

  return (
    <div>
      <h2 className="section-title mb-6">Orders</h2>

      {isLoading ? (
        <div className="card animate-pulse p-8 text-center text-gray-400">Loading orders...</div>
      ) : isError ? (
        <div className="card border border-dashed border-red-200 bg-red-50 py-12 text-center dark:border-red-900 dark:bg-red-950/30">
          <p className="text-red-600 dark:text-red-400">
            Could not load orders. Check backend /orders route and admin token.
          </p>
        </div>
      ) : orders.length === 0 ? (
        <div className="card flex flex-col items-center py-16 text-center">
          <ShoppingBag className="mb-3 text-gray-300 dark:text-gray-600" size={48} />
          <p className="text-gray-500 dark:text-gray-400">No orders yet</p>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/50">
              <tr>
                <th className="px-4 py-3 font-semibold">Order ID</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o: any) => (
                <tr key={o._id} className="border-b border-gray-50 dark:border-gray-800/50">
                  <td className="px-4 py-3 font-mono text-xs">{o._id?.slice(-8)}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium capitalize text-primary-700 dark:bg-primary-500/15 dark:text-primary-300">
                      {o.status || "pending"}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium">
                    {formatCurrency(o.totalAmount || o.total || 0)}
                  </td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400">
                    {o.createdAt
                      ? new Date(o.createdAt).toLocaleDateString("en-IN")
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
