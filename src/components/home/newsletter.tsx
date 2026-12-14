"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { brand } from "@/config/brand";

const schema = z.object({ email: z.email("Please enter a valid email address") });
type Values = z.infer<typeof schema>;

function SuccessMark() {
  return (
    <svg viewBox="0 0 52 52" className="size-16 text-accent" aria-hidden>
      <motion.circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: "easeOut" }} />
      <motion.path d="M15 27l7 7 15-16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }} />
    </svg>
  );
}

const confetti = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2;
  return { x: Math.cos(angle) * (70 + (i % 3) * 22), y: Math.sin(angle) * (70 + (i % 3) * 22), r: (i * 47) % 360 };
});

export function Newsletter() {
  const [done, setDone] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async (v: Values) => {
    await new Promise((r) => setTimeout(r, 700));
    setDone(v.email);
  };

  return (
    <section className="container-x py-20 md:py-28" aria-labelledby="newsletter-heading">
      <div className="relative overflow-hidden rounded-2xl border bg-surface px-6 py-16 text-center md:px-16 md:py-24">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="relative flex flex-col items-center" role="status">
              <div className="relative">
                <SuccessMark />
                {confetti.map((c, i) => (
                  <motion.span
                    key={i}
                    className="absolute left-1/2 top-1/2 size-2 rounded-[2px]"
                    style={{ background: i % 2 ? "var(--accent)" : "var(--secondary)" }}
                    initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                    animate={{ x: c.x, y: c.y, opacity: 0, rotate: c.r }}
                    transition={{ duration: 1.1, ease: "easeOut", delay: 0.4 }}
                    aria-hidden
                  />
                ))}
              </div>
              <h2 id="newsletter-heading" className="mt-6 text-4xl md:text-5xl">
                You&apos;re on the list.
              </h2>
              <p className="mt-3 text-muted-foreground">
                A welcome note is on its way to <strong className="text-foreground">{done}</strong>. (Demo — no email is actually sent.)
              </p>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0, y: -10 }}>
              <p className="eyebrow mb-5">The {brand.name} letter</p>
              <h2 id="newsletter-heading" className="mx-auto max-w-3xl text-4xl leading-[1] md:text-6xl">
                Early access, studio notes and <span className="italic text-accent">10% off</span> your first order.
              </h2>
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mx-auto mt-10 max-w-lg">
                <div className="flex items-center gap-2 rounded-full border bg-background p-1.5 pl-6 transition focus-within:border-foreground">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder="your@email.com"
                    className="h-11 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground/70 focus-visible:outline-none"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "newsletter-error" : undefined}
                    {...register("email")}
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition hover:bg-accent disabled:opacity-60"
                  >
                    {isSubmitting ? "Joining…" : "Subscribe"}
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                </div>
                {errors.email ? (
                  <p id="newsletter-error" role="alert" className="mt-3 text-sm text-danger">
                    {errors.email.message}
                  </p>
                ) : (
                  <p className="mt-3 text-xs text-muted-foreground">No spam. Unsubscribe anytime.</p>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
