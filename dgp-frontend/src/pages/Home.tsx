import { Link } from "react-router-dom";
import { ArrowRight, Gift, Cake, Flower2, Sparkles, Truck, Shield, Clock } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { useFeaturedProducts } from "../api/products";

const categories = [
  { name: "Cakes", slug: "cakes", icon: Cake, color: "from-pink-400 to-rose-500", img: "https://images.unsplash.com/photo-1578985546476-ada9126d656f?w=400&h=300&fit=crop" },
  { name: "Bouquets", slug: "bouquets", icon: Flower2, color: "from-red-400 to-pink-500", img: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400&h=300&fit=crop" },
  { name: "Decorations", slug: "decorations", icon: Sparkles, color: "from-purple-400 to-indigo-500", img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop" },
  { name: "Personalized", slug: "personalized", icon: Gift, color: "from-amber-400 to-orange-500", img: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=400&h=300&fit=crop" },
];

const features = [
  { icon: Truck, title: "Same Day Delivery", desc: "In Delhi, Mumbai, Bangalore & Hyderabad" },
  { icon: Shield, title: "Quality Assured", desc: "Handpicked products & verified partners" },
  { icon: Clock, title: "24/7 Support", desc: "We're here whenever you need us" },
];

export default function Home() {
  const { data: products = [], isLoading } = useFeaturedProducts();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-16 text-center md:flex-row md:text-left lg:py-24">
          <div className="flex-1">
            <span className="mb-4 inline-block rounded-full bg-white dark:bg-gray-900/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
              🎉 Celebrating every moment, the desi way
            </span>
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Gifts & Decorations<br />
              <span className="text-gold-400">That Speak from the Heart</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-white/85">
              From surprise candle-light dinners to birthday cakes and personalized gifts — 
              make every occasion unforgettable with DGP.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-gray-900 px-7 py-3 text-sm font-semibold text-primary-600 shadow-lg transition hover:bg-gold-400 hover:text-dark">
                Shop Now <ArrowRight size={18} />
              </Link>
              <Link to="/products?category=decorations" className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white dark:bg-gray-900/10">
                Explore Decor
              </Link>
            </div>
          </div>
          <div className="relative hidden flex-1 md:block">
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=600&h=600&fit=crop"
                alt="Gift celebration"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white dark:bg-gray-900/95 p-4 text-dark shadow-lg backdrop-blur">
                <p className="text-sm font-semibold">Trending this week</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 dark:text-gray-500">Personalized photo frames & cake combos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <f.icon size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-dark">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 dark:text-gray-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="section-title">Shop by Category</h2>
            <p className="mt-1 text-gray-500 dark:text-gray-400 dark:text-gray-500">Find the perfect gift for every occasion</p>
          </div>
          <Link to="/products" className="btn-ghost hidden text-primary-600 sm:inline-flex">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products?category=${cat.slug}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md"
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-70 transition group-hover:opacity-80`} />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <cat.icon size={32} className="mb-2 drop-shadow" />
                <span className="text-lg font-semibold drop-shadow">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white dark:bg-gray-900 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="section-title">Bestsellers</h2>
              <p className="mt-1 text-gray-500 dark:text-gray-400 dark:text-gray-500">Loved by thousands of happy customers</p>
            </div>
            <Link to="/products" className="btn-ghost hidden text-primary-600 sm:inline-flex">
              See more <ArrowRight size={16} />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="aspect-square bg-gray-200 dark:bg-gray-700" />
                  <div className="space-y-2 p-4">
                    <div className="h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-700" />
                    <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-700" />
                    <div className="h-4 w-1/4 rounded bg-gray-200 dark:bg-gray-700" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 py-16 text-center">
              <Gift className="mx-auto mb-3 text-gray-300 dark:text-gray-600" size={48} />
              <p className="text-gray-500 dark:text-gray-400 dark:text-gray-500">Products will appear here once the backend is connected.</p>
              <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">Make sure the API is running at localhost:8080</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-secondary-600 to-primary-500 px-8 py-12 text-center text-white md:px-16">
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            Planning a surprise?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">
            From candle-light dinners to balloon decorations and customized cakes — 
            we handle everything so you can focus on the moment.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white dark:bg-gray-900 px-7 py-3 text-sm font-semibold text-primary-600 shadow transition hover:bg-gold-400 hover:text-dark"
          >
            Get a Custom Quote <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
