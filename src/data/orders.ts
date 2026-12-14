import type { Order, OrderStatus } from "@/lib/types";
import { seeded } from "@/lib/utils";
import { products } from "./products";

const names = [
  ["Aarav Sharma", "Mumbai"], ["Diya Patel", "Ahmedabad"], ["Vihaan Rao", "Hyderabad"], ["Isha Kapoor", "Delhi"],
  ["Arjun Nair", "Kochi"], ["Meera Iyer", "Chennai"], ["Kabir Singh", "Chandigarh"], ["Saanvi Gupta", "Jaipur"],
  ["Reyansh Das", "Kolkata"], ["Anika Menon", "Bengaluru"], ["Ishaan Joshi", "Pune"], ["Tara Bhatt", "Goa"],
  ["Advait Kulkarni", "Nagpur"], ["Myra Reddy", "Vizag"], ["Vivaan Shah", "Surat"], ["Kiara Sethi", "Lucknow"],
] as const;

const statuses: OrderStatus[] = ["Delivered", "Delivered", "Shipped", "Processing", "Out for delivery", "Packed", "Delivered", "Cancelled"];
const payments: Order["payment"][] = ["Card", "UPI", "UPI", "Cash on Delivery"];

/** Deterministic mock order history for the admin dashboard and account area. */
export const mockOrders: Order[] = Array.from({ length: 48 }, (_, i) => {
  const rand = seeded(i + 7);
  const [customer, city] = names[i % names.length]!;
  const count = 1 + Math.floor(rand() * 3);
  const items = Array.from({ length: count }, () => {
    const p = products[Math.floor(rand() * products.length)]!;
    return { name: p.name, quantity: 1 + Math.floor(rand() * 2), price: p.price, image: p.images[0]!.src };
  });
  const day = new Date(Date.UTC(2026, 11, 13) - i * 86400000 * 0.8);
  return {
    id: `NO-${(48210 - i * 7).toString()}`,
    date: day.toISOString(),
    customer,
    email: `${customer.split(" ")[0]!.toLowerCase()}@example.com`,
    city,
    items,
    total: items.reduce((s, it) => s + it.price * it.quantity, 0),
    status: i < 3 ? (["Processing", "Packed", "Shipped"] as const)[i]! : statuses[i % statuses.length]!,
    payment: payments[i % payments.length]!,
  };
});

/** 12 months of revenue for charts (₹). */
export const revenueSeries = [
  { month: "Jan", revenue: 1820000, orders: 612 },
  { month: "Feb", revenue: 1740000, orders: 588 },
  { month: "Mar", revenue: 2110000, orders: 701 },
  { month: "Apr", revenue: 2290000, orders: 744 },
  { month: "May", revenue: 2180000, orders: 712 },
  { month: "Jun", revenue: 2460000, orders: 803 },
  { month: "Jul", revenue: 2390000, orders: 779 },
  { month: "Aug", revenue: 2720000, orders: 861 },
  { month: "Sep", revenue: 2980000, orders: 922 },
  { month: "Oct", revenue: 3340000, orders: 1018 },
  { month: "Nov", revenue: 4120000, orders: 1260 },
  { month: "Dec", revenue: 4480000, orders: 1342 },
];
