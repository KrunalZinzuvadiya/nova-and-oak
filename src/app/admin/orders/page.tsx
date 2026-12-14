import type { Metadata } from "next";
import { OrdersTable } from "@/components/admin/orders-table";
import { PageTitle } from "@/components/admin/shell";

export const metadata: Metadata = { title: "Orders" };

export default function AdminOrdersPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageTitle title="Orders" description="Sample order data for the demo store." />
      <OrdersTable controls />
    </div>
  );
}
