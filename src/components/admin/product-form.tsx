"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/input";
import { categories } from "@/data/categories";
import type { CategorySlug, Product } from "@/lib/types";
import { useAdmin } from "@/store/admin";

const schema = z
  .object({
    name: z.string().trim().min(3, "At least 3 characters"),
    category: z.enum(["apparel", "footwear", "accessories", "home"]),
    subcategory: z.string().trim().min(2, "Required"),
    price: z.coerce.number<string>().positive("Must be above 0"),
    compareAtPrice: z.coerce.number<string>().min(0).optional(),
    stock: z.coerce.number<string>().int("Whole number").min(0, "Can't be negative"),
    image: z.url("Enter an image URL").refine((v) => v.startsWith("https://images.unsplash.com/"), "Use an images.unsplash.com URL (allowed by next/image config)"),
    description: z.string().trim().min(20, "At least 20 characters"),
    isNew: z.boolean(),
  })
  .refine((v) => !v.compareAtPrice || v.compareAtPrice > v.price, { message: "Compare-at must be higher than price", path: ["compareAtPrice"] });

const newProductId = () => `p${String(Date.now()).slice(-5)}`;
const today = () => new Date().toISOString().slice(0, 10);

type Input = z.input<typeof schema>;
type Values = z.output<typeof schema>;

export function ProductForm({ product, onDone }: { product?: Product; onDone: () => void }) {
  const upsert = useAdmin((s) => s.upsert);
  const { register, handleSubmit, control, formState: { errors, isSubmitting } } = useForm<Input, unknown, Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: product?.name ?? "",
      category: product?.category ?? "apparel",
      subcategory: product?.subcategory ?? "",
      price: product ? String(product.price) : "",
      compareAtPrice: product?.compareAtPrice ? String(product.compareAtPrice) : "",
      stock: product ? String(product.stock) : "10",
      image: product?.images[0]?.src ?? "",
      description: product?.description ?? "",
      isNew: product?.isNew ?? true,
    },
  });
  const image = useWatch({ control, name: "image" });
  const validPreview = typeof image === "string" && image.startsWith("https://images.unsplash.com/");

  const onSubmit = (v: Values) => {
    const slug = v.name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const base: Product = product ?? {
      id: newProductId(),
      slug,
      name: v.name,
      category: v.category as CategorySlug,
      subcategory: v.subcategory,
      price: v.price,
      rating: 0,
      reviewCount: 0,
      stock: v.stock,
      images: [],
      colors: [],
      sizes: ["One size"],
      tags: [],
      description: v.description,
      materials: "",
      care: "",
      details: [],
      createdAt: today(),
    };
    upsert({
      ...base,
      name: v.name,
      category: v.category,
      subcategory: v.subcategory,
      price: v.price,
      compareAtPrice: v.compareAtPrice || undefined,
      stock: v.stock,
      description: v.description,
      isNew: v.isNew,
      images: [{ src: v.image, alt: v.name }, ...base.images.slice(1)],
    });
    toast.success(product ? "Product updated" : "Product created", { description: v.name });
    onDone();
  };

  const e = (k: keyof Input) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `pf-${k}-error` : undefined });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="grid flex-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2">
        <Field label="Product name" htmlFor="pf-name" error={errors.name?.message} className="sm:col-span-2">
          <Input id="pf-name" {...e("name")} {...register("name")} />
        </Field>
        <Field label="Category" htmlFor="pf-category">
          <select id="pf-category" className="h-12 w-full rounded-md border bg-surface px-4 outline-none focus:border-foreground" {...register("category")}>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Subcategory" htmlFor="pf-subcategory" error={errors.subcategory?.message}>
          <Input id="pf-subcategory" placeholder="e.g. Outerwear" {...e("subcategory")} {...register("subcategory")} />
        </Field>
        <Field label="Price (₹)" htmlFor="pf-price" error={errors.price?.message}>
          <Input id="pf-price" inputMode="numeric" {...e("price")} {...register("price")} />
        </Field>
        <Field label="Compare-at price (₹)" htmlFor="pf-compareAtPrice" error={errors.compareAtPrice?.message}>
          <Input id="pf-compareAtPrice" inputMode="numeric" placeholder="Optional" {...e("compareAtPrice")} {...register("compareAtPrice")} />
        </Field>
        <Field label="Stock" htmlFor="pf-stock" error={errors.stock?.message}>
          <Input id="pf-stock" inputMode="numeric" {...e("stock")} {...register("stock")} />
        </Field>
        <label className="flex items-center gap-3 self-end pb-3 text-sm">
          <input type="checkbox" className="size-4 accent-[var(--accent)]" {...register("isNew")} /> Mark as new arrival
        </label>
        <Field label="Image URL" htmlFor="pf-image" error={errors.image?.message} className="sm:col-span-2">
          <div className="flex gap-3">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-md bg-muted">
              {validPreview ? <Image src={image} alt="" fill sizes="48px" className="object-cover" /> : null}
            </span>
            <Input id="pf-image" placeholder="https://images.unsplash.com/photo-…" {...e("image")} {...register("image")} />
          </div>
        </Field>
        <Field label="Description" htmlFor="pf-description" error={errors.description?.message} className="sm:col-span-2">
          <Textarea id="pf-description" {...e("description")} {...register("description")} />
        </Field>
      </div>
      <div className="flex justify-end gap-3 border-t p-4">
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {product ? "Save changes" : "Create product"}
        </Button>
      </div>
    </form>
  );
}
