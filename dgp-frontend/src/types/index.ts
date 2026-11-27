export interface Product {
  _id: string;
  name: string;
  description?: string;
  price: number;
  discountedPrice?: number;
  images: string[];
  category: string;
  subcategory?: string;
  city?: string;
  rating?: number;
  reviews?: number;
  stock?: number;
  tags?: string[];
  createdAt?: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
}

export interface CartItem {
  _id: string;
  product: Product | string;
  quantity: number;
  price: number;
  name?: string;
  image?: string;
}

export interface Order {
  _id: string;
  user: string;
  products: CartItem[];
  totalAmount: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  shippingAddress: Address;
  paymentMethod: string;
  createdAt: string;
}

export interface Address {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Blog {
  _id: string;
  title: string;
  content: string;
  image?: string;
  author?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
}

export interface Slider {
  _id: string;
  image: string;
  title?: string;
  link?: string;
}
