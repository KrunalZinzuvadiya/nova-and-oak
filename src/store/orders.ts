"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Order } from "@/lib/types";

export type Address = {
  id: string;
  label: string;
  name: string;
  line1: string;
  city: string;
  state: string;
  pin: string;
  phone: string;
  isDefault?: boolean;
};

type AccountState = {
  user: { name: string; email: string } | null;
  orders: Order[];
  addresses: Address[];
  signIn: (user: { name: string; email: string }) => void;
  signOut: () => void;
  placeOrder: (order: Order) => void;
  addAddress: (a: Omit<Address, "id">) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
};

const seedAddresses: Address[] = [
  { id: "a1", label: "Home", name: "Alex Demo", line1: "24 Lavelle Road, Flat 3B", city: "Bengaluru", state: "Karnataka", pin: "560001", phone: "+91 98765 43210", isDefault: true },
  { id: "a2", label: "Studio", name: "Alex Demo", line1: "7 Bandra Reclamation, 2nd floor", city: "Mumbai", state: "Maharashtra", pin: "400050", phone: "+91 98765 43210" },
];

export const useAccount = create<AccountState>()(
  persist(
    (set) => ({
      user: null,
      orders: [],
      addresses: seedAddresses,
      signIn: (user) => set({ user }),
      signOut: () => set({ user: null }),
      placeOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
      addAddress: (a) =>
        set((s) => ({ addresses: [...s.addresses, { ...a, id: `a${s.addresses.length + 1}-${a.pin}` }] })),
      removeAddress: (id) => set((s) => ({ addresses: s.addresses.filter((a) => a.id !== id) })),
      setDefaultAddress: (id) => set((s) => ({ addresses: s.addresses.map((a) => ({ ...a, isDefault: a.id === id })) })),
    }),
    { name: "noa-account", skipHydration: true },
  ),
);
