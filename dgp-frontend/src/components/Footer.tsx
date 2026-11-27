import { Link } from "react-router-dom";
import { Instagram, Youtube, Facebook, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-dark text-white transition-colors dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo className="[&_span]:text-white [&_.text-primary-600]:text-primary-400" />
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Desi Gift Portal — your one-stop destination for thoughtful gifts, stunning decorations, 
              delicious cakes and unforgettable celebrations across India.
            </p>
            <div className="mt-5 flex gap-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-full bg-white/10 p-2 transition hover:bg-primary-500">
                <Instagram size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="rounded-full bg-white/10 p-2 transition hover:bg-primary-500">
                <Youtube size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-full bg-white/10 p-2 transition hover:bg-primary-500">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/products" className="hover:text-primary-400">All Gifts</Link></li>
              <li><Link to="/products?category=cakes" className="hover:text-primary-400">Cakes</Link></li>
              <li><Link to="/products?category=bouquets" className="hover:text-primary-400">Bouquets</Link></li>
              <li><Link to="/products?category=decorations" className="hover:text-primary-400">Decorations</Link></li>
              <li><Link to="/blogs" className="hover:text-primary-400">Blogs</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Support</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-primary-400">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary-400">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-primary-400">FAQs</Link></li>
              <li><Link to="/policy" className="hover:text-primary-400">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary-400">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Contact Us</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-primary-400" />
                <span>Serving Delhi, Mumbai, Bangalore, Hyderabad & All India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-primary-400" />
                <a href="tel:+918969668638" className="hover:text-primary-400">+91 896966 8638</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-primary-400" />
                <a href="mailto:hello@desigiftportal.com" className="hover:text-primary-400">hello@desigiftportal.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Desi Gift Portal (DGP). All rights reserved.</p>
          <p>Made with ❤️ for celebrations across India</p>
        </div>
      </div>
    </footer>
  );
}
