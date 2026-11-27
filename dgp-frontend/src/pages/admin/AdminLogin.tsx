import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAdminLogin, useAdminRegister, isAdminLoggedIn } from "../../api/admin";
import Logo from "../../components/Logo";
import { useEffect } from "react";

export default function AdminLogin() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    adminID: "",
    adminPass: "",
  });
  const login = useAdminLogin();
  const register = useAdminRegister();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdminLoggedIn()) {
      navigate("/admin", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isRegister) {
        await register.mutateAsync({
          name: form.name,
          email: form.email,
          password: form.password,
          adminID: form.adminID,
          adminPass: form.adminPass,
        });
      } else {
        await login.mutateAsync({
          email: form.email,
          password: form.password,
        });
      }
      navigate("/admin");
    } catch {
      // toast handled in mutation
    }
  };

  const loading = login.isPending || register.isPending;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo size="lg" className="[&_span]:text-white [&_.text-primary-600]:text-primary-200" />
        </div>

        <div className="card p-8 shadow-2xl">
          <div className="mb-2 text-center">
            <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-600 dark:bg-primary-500/20 dark:text-primary-300">
              Admin Panel
            </span>
          </div>
          <h1 className="text-center font-display text-2xl font-semibold text-dark dark:text-white">
            {isRegister ? "Create Admin Account" : "Admin Login"}
          </h1>
          <p className="mt-1 text-center text-sm text-gray-500 dark:text-gray-400">
            Desi Gift Portal — Management Console
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {isRegister && (
              <div>
                <label className="mb-1 block text-sm font-medium">Full Name</label>
                <input
                  required
                  className="input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Admin name"
                />
              </div>
            )}
            <div>
              <label className="mb-1 block text-sm font-medium">Email</label>
              <input
                required
                type="email"
                className="input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="admin@desigiftportal.com"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Password</label>
              <input
                required
                type="password"
                className="input"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                minLength={6}
              />
            </div>
            {isRegister && (
              <>
                <div>
                  <label className="mb-1 block text-sm font-medium">Admin ID (secret)</label>
                  <input
                    className="input"
                    value={form.adminID}
                    onChange={(e) => setForm({ ...form, adminID: e.target.value })}
                    placeholder="Admin registration ID"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium">Admin Pass (secret)</label>
                  <input
                    type="password"
                    className="input"
                    value={form.adminPass}
                    onChange={(e) => setForm({ ...form, adminPass: e.target.value })}
                    placeholder="Admin registration password"
                  />
                </div>
              </>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full !py-3">
              {loading ? "Please wait..." : isRegister ? "Register Admin" : "Login to Admin"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
            {isRegister ? "Already an admin?" : "Need an admin account?"}{" "}
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="font-medium text-primary-600 hover:underline dark:text-primary-400"
            >
              {isRegister ? "Login" : "Register"}
            </button>
          </p>

          <div className="mt-4 text-center">
            <Link to="/" className="text-xs text-gray-400 hover:text-primary-500">
              ← Back to store
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
