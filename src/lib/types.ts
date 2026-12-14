export type CategorySlug = "apparel" | "footwear" | "accessories" | "home";

export type ProductImage = { src: string; alt: string };

export type ColorOption = { name: string; hex: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  images: ProductImage[];
  colors: ColorOption[];
  sizes: string[];
  soldOutSizes?: string[];
  tags: string[];
  description: string;
  materials: string;
  care: string;
  details: string[];
  isNew?: boolean;
  isBestseller?: boolean;
  createdAt: string;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  blurb: string;
  image: ProductImage;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  size?: string;
};

export type CartLine = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  color?: string;
  size?: string;
  quantity: number;
  maxQuantity: number;
};

export type OrderStatus = "Processing" | "Packed" | "Shipped" | "Out for delivery" | "Delivered" | "Cancelled";

export type Order = {
  id: string;
  date: string;
  customer: string;
  email: string;
  city: string;
  items: { name: string; quantity: number; price: number; image: string }[];
  total: number;
  status: OrderStatus;
  payment: "Card" | "UPI" | "Cash on Delivery";
};
