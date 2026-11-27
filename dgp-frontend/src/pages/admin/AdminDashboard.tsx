import { Package, ShoppingBag, Users, TrendingUp } from "lucide-react";
import { useAdminProducts, useAdminOrders } from "../../api/admin";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const { data: products = [] } = useAdminProducts();
  const { data: orders = [] } = useAdminOrders();

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      color: "bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-400",
      to: "/admin/products",
    },
    {
      label: "Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400",
      to: "/admin/orders",
    },
    {
      label: "Customers",
      value: "—",
      icon: Users,
      color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
      to: "/admin/users",
    },
    {
      label: "Revenue",
      value: "—",
      icon: TrendingUp,
      color: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400",
      to: "/admin/orders",
    },
  ];

  return (
    <div>
      <h2 className="section-title mb-6">Dashboard</h2>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="card p-5 transition hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{s.label}</p>
                <p className="mt-1 text-2xl font-bold text-dark dark:text-white">{s.value}</p>
              </div>
              <div className={`rounded-xl p-2.5 ${s.color}`}>
                <s.icon size={22} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="mb-4 font-semibold text-dark dark:text-white">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <Link to="/admin/products" className="btn-primary">
              Manage Products
            </Link>
            <Link to="/admin/orders" className="btn-secondary">
              View Orders
            </Link>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="mb-4 font-semibold text-dark dark:text-white">Recent Activity</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Product and order activity will appear here when the backend is connected.
          </p>
        </div>
      </div>
    </div>
  );
}
