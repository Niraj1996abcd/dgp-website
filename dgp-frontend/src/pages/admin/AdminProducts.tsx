import { useState } from "react";
import {
  useAdminProducts,
  useAddProduct,
  useDeleteProduct,
} from "../../api/admin";
import { formatCurrency } from "../../lib/utils";
import { Plus, Trash2, X, Package } from "lucide-react";
import type { Product } from "../../types";

export default function AdminProducts() {
  const { data: products = [], isLoading } = useAdminProducts();
  const addProduct = useAddProduct();
  const deleteProduct = useDeleteProduct();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    price: "",
    discountedPrice: "",
    category: "cakes",
    description: "",
    images: "",
    city: "delhi",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name,
      price: Number(form.price),
      discountedPrice: form.discountedPrice ? Number(form.discountedPrice) : undefined,
      category: form.category,
      description: form.description,
      images: form.images
        ? form.images.split(",").map((s) => s.trim()).filter(Boolean)
        : [],
      city: form.city,   // ← must be a string, not [form.city]
    };
    try {
      await addProduct.mutateAsync(payload);
      setShowForm(false);
      setForm({
        name: "",
        price: "",
        discountedPrice: "",
        category: "cakes",
        description: "",
        images: "",
        city: "delhi",
      });
    } catch {
      // toast in mutation
    }
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="section-title">Products</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {isLoading ? "Loading..." : `${products.length} products`}
          </p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <Plus size={18} /> Add Product
        </button>
      </div>

      {/* Add Product Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="card max-h-[90vh] w-full max-w-lg overflow-y-auto p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-dark dark:text-white">Add Product</h3>
              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-1.5 hover:bg-gray-100 dark:hover:bg-white/10"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">Name *</label>
                <input
                  required
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Product name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium">Price (₹) *</label>
                  <input
                    required
                    type="number"
                    min="0"
                    className="input"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Discounted Price</label>
                  <input
                    type="number"
                    min="0"
                    className="input"
                    value={form.discountedPrice}
                    onChange={(e) => setForm({ ...form, discountedPrice: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium">Category</label>
                  <select
                    className="input"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    <option value="cakes">Cakes</option>
                    <option value="bouquets">Bouquets</option>
                    <option value="decorations">Decorations</option>
                    <option value="personalized">Personalized</option>
                    <option value="candlelight">Candlelight</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">City</label>
                  <select
                    className="input"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  >
                    <option value="delhi">Delhi</option>
                    <option value="mumbai">Mumbai</option>
                    <option value="bangalore">Bangalore</option>
                    <option value="hyderabad">Hyderabad</option>
                    <option value="allindia">All India</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Image URLs (comma separated)</label>
                <input
                  className="input"
                  value={form.images}
                  onChange={(e) => setForm({ ...form, images: e.target.value })}
                  placeholder="https://..., https://..."
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Description</label>
                <textarea
                  className="input min-h-[80px]"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Product description"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addProduct.isPending}
                  className="btn-primary flex-1"
                >
                  {addProduct.isPending ? "Saving..." : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Products table */}
      {isLoading ? (
        <div className="card animate-pulse p-8 text-center text-gray-400">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="card flex flex-col items-center py-16 text-center">
          <Package className="mb-3 text-gray-300 dark:text-gray-600" size={48} />
          <p className="text-gray-500 dark:text-gray-400">No products yet</p>
          <button onClick={() => setShowForm(true)} className="btn-primary mt-4">
            <Plus size={18} /> Add first product
          </button>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/50">
              <tr>
                <th className="px-4 py-3 font-semibold">Product</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Price</th>
                <th className="px-4 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p: Product) => (
                <tr
                  key={p._id}
                  className="border-b border-gray-50 dark:border-gray-800/50"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images?.[0] || "https://placehold.co/48x48"}
                        alt={p.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <span className="font-medium text-dark dark:text-white line-clamp-1">
                        {p.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 capitalize text-gray-500 dark:text-gray-400">
                    {p.category || "—"}
                  </td>
                  <td className="px-4 py-3 font-medium">
                    {formatCurrency(p.discountedPrice || p.price)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => {
                        if (confirm("Delete this product?")) {
                          deleteProduct.mutate(p._id);
                        }
                      }}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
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
