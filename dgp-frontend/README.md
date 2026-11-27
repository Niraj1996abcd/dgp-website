# DGP — Desi Gift Portal (Frontend)

Modern React frontend for **Desi Gift Portal**, rebuilt with:

- **Vite** + **React 18** + **TypeScript**
- **TanStack Query** (React Query) for all API data fetching & caching
- **React Router v6**
- **Tailwind CSS** for styling
- **Lucide React** icons
- Fully rebranded from "Valentine Saga" → **DGP / Desi Gift Portal**

## Features

- Responsive navbar with city selector, search, cart badge, auth
- Home page with hero, categories, bestsellers (via TanStack Query)
- Product listing with filters + product detail page
- Cart & Checkout flows
- Login / Register with JWT (cookie + localStorage)
- Beautiful DGP logo & consistent brand identity
- Warm desi-inspired color palette (saffron + deep red + gold)

## Getting Started

```bash
cd dgp-frontend
npm install
npm run dev
```

App runs at http://localhost:5173

Make sure the backend is running at `http://localhost:8080` (or set `VITE_API_URL` in `.env`).

## Project Structure

```
src/
  api/          # Axios client + TanStack Query hooks
  components/   # Logo, Navbar, Footer, ProductCard
  pages/        # Home, Products, Cart, Login, etc.
  types/        # TypeScript interfaces
  lib/          # Utils (cn, formatCurrency)
```

## Branding

- Name: **Desi Gift Portal (DGP)**
- Logo: Custom gradient badge with "DGP"
- Colors: Primary `#E85D04`, Secondary `#9B2226`, Gold `#F4A261`, Cream `#FFF8F0`
