import type { Metadata } from "next";
import { ProductsTable } from "@/components/admin/products-table";

export const metadata: Metadata = { title: "Products" };

export default function AdminProductsPage() {
  return <ProductsTable />;
}
