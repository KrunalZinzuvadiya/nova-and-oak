"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Banknote, CreditCard, ShieldAlert, Smartphone, Sparkles, Truck, Zap } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { brand } from "@/config/brand";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
  cardSchema,
  contactSchema,
  EXPRESS_FEE,
  shippingSchema,
  states,
  upiSchema,
  type CardValues,
  type ContactInput,
  type ContactValues,
  type PaymentValues,
  type ShippingValues,
  type UpiValues,
} from "./schemas";

const selectCls =
  "h-12 w-full cursor-pointer appearance-none rounded-md border bg-surface px-4 text-[0.95rem] outline-none transition focus:border-foreground aria-[invalid=true]:border-danger";

function DemoFill({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-xs font-semibold transition hover:bg-foreground hover:text-background">
      <Sparkles className="size-3.5" aria-hidden /> Fill demo details
    </button>
  );
}

function StepHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-3xl md:text-4xl" tabIndex={-1} data-step-heading>
        {title}
      </h2>
      {children}
    </div>
  );
}

const err = (id: string, has: boolean) => ({ "aria-invalid": has, "aria-describedby": has ? `${id}-error` : undefined });

/* ── Contact ─────────────────────────────────────────────── */
export function ContactStep({ defaultValues, onNext }: { defaultValues: ContactValues | null; onNext: (v: ContactValues) => void }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactInput, unknown, ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: defaultValues ?? { email: "", phone: "", marketing: true },
  });
  return (
    <form onSubmit={handleSubmit(onNext)} noValidate>
      <StepHeader title="Contact">
        <DemoFill onClick={() => reset({ email: "alex.demo@example.com", phone: "98765 43210", marketing: true })} />
      </StepHeader>
      <div className="grid gap-5">
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <Input id="email" type="email" autoComplete="email" {...err("email", !!errors.email)} {...register("email")} />
        </Field>
        <Field label="Mobile number" htmlFor="phone" error={errors.phone?.message}>
          <div className="flex">
            <span className="grid place-items-center rounded-l-md border border-r-0 bg-muted px-4 text-sm text-muted-foreground">+91</span>
            <Input id="phone" type="tel" inputMode="tel" autoComplete="tel-national" className="rounded-l-none" {...err("phone", !!errors.phone)} {...register("phone")} />
          </div>
        </Field>
        <label className="flex cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" className="peer sr-only" {...register("marketing")} />
          <span className="grid size-5 place-items-center rounded-[5px] border border-foreground/30 transition peer-checked:border-foreground peer-checked:bg-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-accent" aria-hidden>
            <svg viewBox="0 0 24 24" className="size-3.5 text-background" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12l5 5L20 7" /></svg>
          </span>
          Email me early access and studio notes
        </label>
      </div>
      <Button type="submit" size="lg" className="mt-10 w-full sm:w-auto">
        Continue to shipping
      </Button>
    </form>
  );
}

/* ── Shipping ────────────────────────────────────────────── */
export function ShippingStep({ defaultValues, onNext, onBack, freeShipping }: { defaultValues: ShippingValues | null; onNext: (v: ShippingValues) => void; onBack: () => void; freeShipping: boolean }) {
  const { register, handleSubmit, reset, control, formState: { errors } } = useForm<ShippingValues>({
    resolver: zodResolver(shippingSchema),
    defaultValues: defaultValues ?? { firstName: "", lastName: "", address: "", apartment: "", city: "", state: "", pin: "", method: "standard" },
  });
  const method = useWatch({ control, name: "method" });
  return (
    <form onSubmit={handleSubmit(onNext)} noValidate>
      <StepHeader title="Shipping">
        <DemoFill onClick={() => reset({ firstName: "Alex", lastName: "Demo", address: "24 Lavelle Road", apartment: "Flat 3B", city: "Bengaluru", state: "Karnataka", pin: "560001", method })} />
      </StepHeader>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" htmlFor="firstName" error={errors.firstName?.message}>
          <Input id="firstName" autoComplete="given-name" {...err("firstName", !!errors.firstName)} {...register("firstName")} />
        </Field>
        <Field label="Last name" htmlFor="lastName" error={errors.lastName?.message}>
          <Input id="lastName" autoComplete="family-name" {...err("lastName", !!errors.lastName)} {...register("lastName")} />
        </Field>
        <Field label="Street address" htmlFor="address" error={errors.address?.message} className="sm:col-span-2">
          <Input id="address" autoComplete="address-line1" {...err("address", !!errors.address)} {...register("address")} />
        </Field>
        <Field label="Apartment, suite (optional)" htmlFor="apartment" className="sm:col-span-2">
          <Input id="apartment" autoComplete="address-line2" {...register("apartment")} />
        </Field>
        <Field label="City" htmlFor="city" error={errors.city?.message}>
          <Input id="city" autoComplete="address-level2" {...err("city", !!errors.city)} {...register("city")} />
        </Field>
        <Field label="PIN code" htmlFor="pin" error={errors.pin?.message}>
          <Input id="pin" inputMode="numeric" maxLength={6} autoComplete="postal-code" {...err("pin", !!errors.pin)} {...register("pin")} />
        </Field>
        <Field label="State" htmlFor="state" error={errors.state?.message} className="sm:col-span-2">
          <select id="state" autoComplete="address-level1" className={selectCls} {...err("state", !!errors.state)} {...register("state")}>
            <option value="">Select a state</option>
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset className="mt-10">
        <legend className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Delivery method</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { value: "standard", icon: Truck, title: "Standard", desc: "3–5 business days", price: freeShipping ? "Free" : formatPrice(brand.commerce.shippingFee) },
            { value: "express", icon: Zap, title: "Express", desc: "1–2 business days", price: `+${formatPrice(EXPRESS_FEE)}` },
          ].map(({ value, icon: Icon, title, desc, price }) => (
            <label key={value} className={cn("flex cursor-pointer items-center gap-4 rounded-lg border p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent", method === value ? "border-foreground bg-surface" : "hover:border-foreground/50")}>
              <input type="radio" value={value} className="sr-only" {...register("method")} />
              <Icon className="size-5 text-accent" aria-hidden />
              <span className="flex-1">
                <span className="block font-semibold">{title}</span>
                <span className="text-sm text-muted-foreground">{desc}</span>
              </span>
              <span className="text-sm font-semibold">{price}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-10 flex flex-col-reverse gap-3 sm:flex-row">
        <Button type="button" variant="ghost" size="lg" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" size="lg">
          Continue to payment
        </Button>
      </div>
    </form>
  );
}

/* ── Payment ─────────────────────────────────────────────── */
const formatCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
};
function cardNetwork(n: string) {
  const d = n.replace(/\D/g, "");
  if (/^4/.test(d)) return "Visa";
  if (/^5[1-5]|^2[2-7]/.test(d)) return "Mastercard";
  if (/^(60|65|81|82|508)/.test(d)) return "RuPay";
  if (/^3[47]/.test(d)) return "Amex";
  return null;
}

function CardForm({ defaultValues, onSubmit, footer }: { defaultValues?: CardValues; onSubmit: (v: CardValues) => void; footer: ReactNode }) {
  const { register, handleSubmit, reset, control, formState: { errors } } = useForm<CardValues>({
    resolver: zodResolver(cardSchema),
    defaultValues: defaultValues ?? { method: "card", cardName: "", cardNumber: "", expiry: "", cvc: "" },
  });
  const num = register("cardNumber");
  const exp = register("expiry");
  const network = cardNetwork(useWatch({ control, name: "cardNumber" }) ?? "");
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2 -mb-2 flex justify-end">
        <DemoFill onClick={() => reset({ method: "card", cardName: "Alex Demo", cardNumber: "4242 4242 4242 4242", expiry: "12/29", cvc: "123" })} />
      </div>
      <Field label="Card number" htmlFor="cardNumber" error={errors.cardNumber?.message} className="sm:col-span-2">
        <div className="relative">
          <Input
            id="cardNumber"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="1234 5678 9012 3456"
            {...err("cardNumber", !!errors.cardNumber)}
            {...num}
            onChange={(e) => {
              e.target.value = formatCard(e.target.value);
              void num.onChange(e);
            }}
          />
          {network ? <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{network}</span> : null}
        </div>
      </Field>
      <Field label="Name on card" htmlFor="cardName" error={errors.cardName?.message} className="sm:col-span-2">
        <Input id="cardName" autoComplete="cc-name" {...err("cardName", !!errors.cardName)} {...register("cardName")} />
      </Field>
      <Field label="Expiry (MM/YY)" htmlFor="expiry" error={errors.expiry?.message}>
        <Input
          id="expiry"
          inputMode="numeric"
          autoComplete="cc-exp"
          placeholder="MM/YY"
          {...err("expiry", !!errors.expiry)}
          {...exp}
          onChange={(e) => {
            e.target.value = formatExpiry(e.target.value);
            void exp.onChange(e);
          }}
        />
      </Field>
      <Field label="CVC" htmlFor="cvc" error={errors.cvc?.message}>
        <Input id="cvc" inputMode="numeric" maxLength={4} autoComplete="cc-csc" placeholder="123" {...err("cvc", !!errors.cvc)} {...register("cvc")} />
      </Field>
      <div className="sm:col-span-2">{footer}</div>
    </form>
  );
}

function UpiForm({ defaultValues, onSubmit, footer }: { defaultValues?: UpiValues; onSubmit: (v: UpiValues) => void; footer: ReactNode }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<UpiValues>({
    resolver: zodResolver(upiSchema),
    defaultValues: defaultValues ?? { method: "upi", upiId: "" },
  });
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <div className="-mb-2 flex justify-end">
        <DemoFill onClick={() => reset({ method: "upi", upiId: "alexdemo@okbank" })} />
      </div>
      <Field label="UPI ID" htmlFor="upiId" error={errors.upiId?.message}>
        <Input id="upiId" placeholder="name@bank" autoComplete="off" {...err("upiId", !!errors.upiId)} {...register("upiId")} />
      </Field>
      <p className="text-sm text-muted-foreground">You&apos;d normally approve a collect request in your UPI app. In this demo, nothing is sent.</p>
      {footer}
    </form>
  );
}

export function PaymentStep({ defaultValues, onNext, onBack }: { defaultValues: PaymentValues | null; onNext: (v: PaymentValues) => void; onBack: () => void }) {
  const [method, setMethod] = useState<PaymentValues["method"]>(defaultValues?.method ?? "card");
  const footer = (
    <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
      <Button type="button" variant="ghost" size="lg" onClick={onBack}>
        Back
      </Button>
      <Button type="submit" size="lg">
        Review order
      </Button>
    </div>
  );
  const options = [
    { value: "card", icon: CreditCard, label: "Card" },
    { value: "upi", icon: Smartphone, label: "UPI" },
    { value: "cod", icon: Banknote, label: "Cash on delivery" },
  ] as const;

  return (
    <div>
      <StepHeader title="Payment" />
      <div role="note" className="mb-8 flex items-start gap-3 rounded-lg border border-accent/40 bg-accent/10 p-4 text-sm">
        <ShieldAlert className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
        <p>
          <strong>Demo mode – no real payment is processed.</strong> Do not enter real card details. Use the test card <span className="font-mono">4242 4242 4242 4242</span>.
        </p>
      </div>
      <div className="mb-8 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Payment method">
        {options.map(({ value, icon: Icon, label }) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={method === value}
            onClick={() => setMethod(value)}
            className={cn("flex flex-col items-center gap-2 rounded-lg border px-2 py-4 text-center text-xs font-semibold transition sm:text-sm", method === value ? "border-foreground bg-surface shadow-sm" : "hover:border-foreground/50")}
          >
            <Icon className="size-5" aria-hidden />
            {label}
          </button>
        ))}
      </div>
      {method === "card" ? (
        <CardForm defaultValues={defaultValues?.method === "card" ? defaultValues : undefined} onSubmit={onNext} footer={footer} />
      ) : method === "upi" ? (
        <UpiForm defaultValues={defaultValues?.method === "upi" ? defaultValues : undefined} onSubmit={onNext} footer={footer} />
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onNext({ method: "cod" });
          }}
        >
          <p className="rounded-lg bg-muted p-5 text-sm text-muted-foreground">
            Pay in cash or by UPI when your order arrives. A small handling fee may apply for orders under {formatPrice(brand.commerce.freeShippingThreshold)} — waived in this demo.
          </p>
          {footer}
        </form>
      )}
    </div>
  );
}
