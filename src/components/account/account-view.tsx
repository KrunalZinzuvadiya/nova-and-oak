"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Heart, LayoutDashboard, LogOut, MapPin, Package, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { mockOrders } from "@/data/orders";
import { formatDate, formatPrice } from "@/lib/format";
import type { Order, OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useStoreHydrated } from "@/store/hydration";
import { useAccount } from "@/store/orders";
import { useWishlist } from "@/store/wishlist";
import { AuthPanel } from "./auth-panel";
import { OrderTimeline } from "./order-timeline";

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: Package },
  { id: "addresses", label: "Addresses", icon: MapPin },
] as const;
type Tab = (typeof tabs)[number]["id"];

export const statusVariant: Record<OrderStatus, "success" | "warning" | "info" | "danger" | "muted"> = {
  Delivered: "success",
  Shipped: "info",
  "Out for delivery": "info",
  Packed: "warning",
  Processing: "warning",
  Cancelled: "danger",
};

/** Demo history shown alongside any orders placed in this browser. */
const pastOrders: Order[] = mockOrders.slice(5, 8).map((o) => ({ ...o, customer: "Alex Demo" }));

function OrderCard({ order, defaultOpen }: { order: Order; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  const count = order.items.reduce((n, i) => n + i.quantity, 0);
  return (
    <li className="overflow-hidden rounded-xl border bg-surface">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full flex-wrap items-center gap-4 p-5 text-left md:p-6">
        <div className="flex -space-x-3">
          {order.items.slice(0, 3).map((it, i) => (
            <span key={`${it.name}-${i}`} className="relative size-12 overflow-hidden rounded-full border-2 border-surface bg-muted">
              <Image src={it.image} alt="" fill sizes="48px" className="object-cover" />
            </span>
          ))}
        </div>
        <div className="min-w-[7.5rem] flex-1">
          <p className="whitespace-nowrap font-mono text-sm font-semibold">{order.id}</p>
          <p className="text-xs text-muted-foreground">
            {formatDate(order.date)} · {count} {count === 1 ? "item" : "items"}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
          <span className="font-semibold tabular-nums">{formatPrice(order.total)}</span>
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="border-t p-5 md:p-8">
              <h3 className="mb-6 font-sans text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Tracking</h3>
              <OrderTimeline status={order.status} date={order.date} />
              <ul className="mt-8 divide-y border-t">
                {order.items.map((it, i) => (
                  <li key={`${it.name}-${i}`} className="flex items-center gap-4 py-3 text-sm">
                    <span className="relative h-14 w-11 overflow-hidden rounded-md bg-muted">
                      <Image src={it.image} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                    <span className="flex-1">
                      {it.name} <span className="text-muted-foreground">× {it.quantity}</span>
                    </span>
                    <span className="tabular-nums">{formatPrice(it.price * it.quantity)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">Paid via {order.payment}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </li>
  );
}

const addressSchema = z.object({
  label: z.string().trim().min(2, "e.g. Home, Office"),
  name: z.string().trim().min(2, "Name is required"),
  line1: z.string().trim().min(6, "Enter the street address"),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State is required"),
  pin: z.string().regex(/^[1-9]\d{5}$/, "6-digit PIN code"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "10-digit mobile number"),
});
type AddressValues = z.infer<typeof addressSchema>;

function AddressDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const add = useAccount((s) => s.addAddress);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AddressValues>({ resolver: zodResolver(addressSchema) });
  const fields: { key: keyof AddressValues; label: string; auto?: string; wide?: boolean }[] = [
    { key: "label", label: "Label" },
    { key: "name", label: "Full name", auto: "name" },
    { key: "line1", label: "Address", auto: "street-address", wide: true },
    { key: "city", label: "City", auto: "address-level2" },
    { key: "state", label: "State", auto: "address-level1" },
    { key: "pin", label: "PIN code", auto: "postal-code" },
    { key: "phone", label: "Mobile", auto: "tel-national" },
  ];
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogTitle>Add an address</DialogTitle>
        <DialogDescription className="mt-1">Saved to this browser only.</DialogDescription>
        <form
          noValidate
          className="mt-6 grid gap-4 sm:grid-cols-2"
          onSubmit={handleSubmit((v) => {
            add({ ...v, phone: `+91 ${v.phone}` });
            toast.success("Address saved");
            reset();
            onOpenChange(false);
          })}
        >
          {fields.map((f) => (
            <Field key={f.key} label={f.label} htmlFor={`addr-${f.key}`} error={errors[f.key]?.message} className={f.wide ? "sm:col-span-2" : undefined}>
              <Input id={`addr-${f.key}`} autoComplete={f.auto} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key] ? `addr-${f.key}-error` : undefined} {...register(f.key)} />
            </Field>
          ))}
          <Button type="submit" className="mt-2 sm:col-span-2">
            Save address
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function AccountView() {
  const hydrated = useStoreHydrated(useAccount);
  const { user, orders, addresses, signOut, removeAddress, setDefaultAddress } = useAccount();
  const wishCount = useWishlist((s) => s.ids.length);
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [addOpen, setAddOpen] = useState(false);
  const tab = (tabs.some((t) => t.id === params.get("tab")) ? params.get("tab") : "overview") as Tab;
  const openOrder = params.get("order");
  const allOrders = [...orders, ...pastOrders];

  const setTab = (t: Tab) => router.replace(t === "overview" ? pathname : `${pathname}?tab=${t}`, { scroll: false });

  if (!hydrated)
    return (
      <div className="container-x pt-28">
        <Skeleton className="h-14 w-72" />
        <Skeleton className="mt-8 h-64 w-full" />
      </div>
    );
  if (!user) return <AuthPanel />;

  return (
    <div className="pt-24 md:pt-32">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3">My account</p>
            <h1 className="text-5xl md:text-7xl">
              Hello, <span className="italic">{user.name.split(" ")[0]}</span>
            </h1>
          </div>
          <Button variant="ghost" onClick={signOut}>
            <LogOut aria-hidden /> Sign out
          </Button>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <nav aria-label="Account sections" className="lg:col-span-3">
            <ul className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col">
              {tabs.map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setTab(id)}
                    aria-current={tab === id ? "page" : undefined}
                    className={cn("flex w-full items-center gap-3 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold transition lg:rounded-lg", tab === id ? "bg-foreground text-background" : "hover:bg-muted")}
                  >
                    <Icon className="size-4" aria-hidden /> {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-9">
            {tab === "overview" ? (
              <div className="space-y-10">
                <ul className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Orders", value: allOrders.length, href: "?tab=orders", icon: Package },
                    { label: "Wishlist", value: wishCount, href: "/wishlist", icon: Heart },
                    { label: "Saved addresses", value: addresses.length, href: "?tab=addresses", icon: MapPin },
                  ].map(({ label, value, href, icon: Icon }) => (
                    <li key={label}>
                      <Link href={href.startsWith("?") ? `${pathname}${href}` : href} className="group block rounded-xl border bg-surface p-6 transition hover:border-foreground">
                        <Icon className="size-5 text-accent" aria-hidden />
                        <span className="mt-6 block font-display text-5xl">{value}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">{label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div>
                  <h2 className="mb-5 text-3xl">Latest order</h2>
                  <ul>{allOrders[0] ? <OrderCard order={allOrders[0]} defaultOpen /> : null}</ul>
                </div>
              </div>
            ) : tab === "orders" ? (
              <div>
                <h2 className="mb-5 text-3xl">Order history</h2>
                <ul className="space-y-4">
                  {allOrders.map((o, i) => (
                    <OrderCard key={o.id} order={o} defaultOpen={openOrder ? o.id === openOrder : i === 0} />
                  ))}
                </ul>
              </div>
            ) : (
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <h2 className="text-3xl">Saved addresses</h2>
                  <Button size="sm" onClick={() => setAddOpen(true)}>
                    <Plus aria-hidden /> Add address
                  </Button>
                </div>
                {addresses.length === 0 ? (
                  <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">No saved addresses yet.</p>
                ) : (
                  <ul className="grid gap-4 md:grid-cols-2">
                    {addresses.map((a) => (
                      <li key={a.id} className={cn("flex flex-col rounded-xl border bg-surface p-6", a.isDefault && "border-foreground")}>
                        <div className="flex items-center justify-between">
                          <p className="font-semibold">{a.label}</p>
                          {a.isDefault ? <Badge>Default</Badge> : null}
                        </div>
                        <address className="mt-3 text-sm not-italic leading-relaxed text-muted-foreground">
                          {a.name}
                          <br />
                          {a.line1}
                          <br />
                          {a.city}, {a.state} {a.pin}
                          <br />
                          {a.phone}
                        </address>
                        <div className="mt-6 flex gap-4 text-sm font-semibold">
                          {!a.isDefault ? (
                            <button type="button" onClick={() => setDefaultAddress(a.id)} className="underline underline-offset-4 hover:text-accent">
                              Set as default
                            </button>
                          ) : null}
                          <button type="button" onClick={() => removeAddress(a.id)} className="ml-auto inline-flex items-center gap-1.5 text-danger hover:underline" aria-label={`Remove ${a.label} address`}>
                            <Trash2 className="size-4" aria-hidden /> Remove
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <AddressDialog open={addOpen} onOpenChange={setAddOpen} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
