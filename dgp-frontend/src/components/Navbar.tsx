import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  User,
  Search,
  Menu,
  X,
  MapPin,
  LogOut,
  Package,
  Sun,
  Moon,
} from "lucide-react";
import Logo from "./Logo";
import { cn } from "../lib/utils";
import { getCurrentUser, logout } from "../api/auth";
import { useCart } from "../api/cart";
import { useTheme } from "../context/ThemeContext";

const cities = ["Delhi", "Mumbai", "Bangalore", "Hyderabad", "All India"];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cityOpen, setCityOpen] = useState(false);
  const [search, setSearch] = useState("");
  const user = getCurrentUser();
  const { data: cart = [] } = useCart();
  const navigate = useNavigate();
  const city = localStorage.getItem("cityname") || "Delhi";
  const { theme, toggleTheme } = useTheme();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products?search=${encodeURIComponent(search.trim())}`);
      setSearch("");
      setMobileOpen(false);
    }
  };

  const setCity = (c: string) => {
    localStorage.setItem("cityname", c.toLowerCase().replace(" ", ""));
    setCityOpen(false);
    window.location.reload();
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "text-sm font-medium transition hover:text-primary-600 dark:hover:text-primary-400",
      isActive ? "text-primary-600 dark:text-primary-400" : "text-dark/80 dark:text-gray-300"
    );

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md transition-colors dark:border-gray-800 dark:bg-gray-950/95">
      {/* Top bar */}
      <div className="hidden border-b border-primary-600/20 bg-primary-500 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs">
          <p>🎁 Free delivery on orders above ₹999 | Same-day available in select cities</p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
            <Link to="/faq" className="hover:underline">FAQ</Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <button
          className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-white/10 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <Logo size="md" />

        {/* City selector */}
        <div className="relative hidden sm:block">
          <button
            onClick={() => setCityOpen(!cityOpen)}
            className="flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700 transition hover:bg-primary-100 dark:bg-primary-500/15 dark:text-primary-300 dark:hover:bg-primary-500/25"
          >
            <MapPin size={16} />
            <span className="capitalize">{city}</span>
          </button>
          {cityOpen && (
            <div className="absolute left-0 top-full z-20 mt-1 w-40 rounded-xl border border-gray-100 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-900">
              {cities.map((c) => (
                <button
                  key={c}
                  onClick={() => setCity(c)}
                  className="block w-full px-4 py-2 text-left text-sm hover:bg-primary-50 dark:hover:bg-white/10"
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="mx-auto hidden max-w-md flex-1 md:flex">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search gifts, cakes, decorations..."
              className="input pl-10 pr-4"
            />
          </div>
        </form>

        {/* Right actions */}
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          {/* Dark mode toggle */}
          <button
            onClick={toggleTheme}
            className="btn-ghost relative"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? (
              <Sun size={20} className="text-amber-400" />
            ) : (
              <Moon size={20} />
            )}
          </button>

          <Link to="/wishlist" className="btn-ghost relative hidden sm:inline-flex" title="Wishlist">
            <Heart size={20} />
          </Link>

          <Link to="/cart" className="btn-ghost relative" title="Cart">
            <ShoppingCart size={20} />
            {cart.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-secondary-500 text-[10px] font-bold text-white">
                {cart.length}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative group">
              <button className="btn-ghost">
                <User size={20} />
                <span className="hidden text-sm sm:inline">{user.name?.split(" ")[0]}</span>
              </button>
              <div className="invisible absolute right-0 top-full z-20 mt-1 w-48 rounded-xl border border-gray-100 bg-white py-1 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 dark:border-gray-700 dark:bg-gray-900">
                <Link to="/orders" className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-primary-50 dark:hover:bg-white/10">
                  <Package size={16} /> My Orders
                </Link>
                <button
                  onClick={logout}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="btn-primary !px-4 !py-2 text-xs sm:text-sm">
              Login
            </Link>
          )}
        </div>
      </div>

      {/* Desktop nav links */}
      <nav className="mx-auto hidden max-w-7xl items-center gap-6 border-t border-gray-50 px-4 py-2 dark:border-gray-800 lg:flex">
        <NavLink to="/" className={navLinkClass} end>Home</NavLink>
        <NavLink to="/products" className={navLinkClass}>All Gifts</NavLink>
        <NavLink to="/products?category=cakes" className={navLinkClass}>Cakes</NavLink>
        <NavLink to="/products?category=bouquets" className={navLinkClass}>Bouquets</NavLink>
        <NavLink to="/products?category=decorations" className={navLinkClass}>Decorations</NavLink>
        <NavLink to="/products?category=personalized" className={navLinkClass}>Personalized</NavLink>
        <NavLink to="/blogs" className={navLinkClass}>Blogs</NavLink>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 dark:border-gray-800 dark:bg-gray-950 lg:hidden">
          <form onSubmit={handleSearch} className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="input pl-10"
              />
            </div>
          </form>
          <div className="flex flex-col gap-2">
            <NavLink to="/" className={navLinkClass} onClick={() => setMobileOpen(false)}>Home</NavLink>
            <NavLink to="/products" className={navLinkClass} onClick={() => setMobileOpen(false)}>All Gifts</NavLink>
            <NavLink to="/products?category=cakes" className={navLinkClass} onClick={() => setMobileOpen(false)}>Cakes</NavLink>
            <NavLink to="/wishlist" className={navLinkClass} onClick={() => setMobileOpen(false)}>Wishlist</NavLink>
            <NavLink to="/orders" className={navLinkClass} onClick={() => setMobileOpen(false)}>My Orders</NavLink>
            <NavLink to="/contact" className={navLinkClass} onClick={() => setMobileOpen(false)}>Contact</NavLink>
            <button
              onClick={() => {
                toggleTheme();
                setMobileOpen(false);
              }}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-dark/80 hover:bg-primary-50 dark:text-gray-300 dark:hover:bg-white/10"
            >
              {theme === "dark" ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} />}
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
