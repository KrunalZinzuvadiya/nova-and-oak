"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { brand } from "@/config/brand";
import { unsplash } from "@/data/images";
import { useAccount } from "@/store/orders";

const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(6, "At least 6 characters"),
});
const signupSchema = loginSchema.extend({ name: z.string().trim().min(2, "Tell us your name") });

type Login = z.infer<typeof loginSchema>;
type Signup = z.infer<typeof signupSchema>;

function PasswordInput({ id, invalid, ...props }: React.ComponentProps<"input"> & { invalid: boolean }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input id={id} type={show ? "text" : "password"} aria-invalid={invalid} aria-describedby={invalid ? `${id}-error` : undefined} className="pr-12" {...props} />
      <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:text-foreground" aria-label={show ? "Hide password" : "Show password"}>
        {show ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
      </button>
    </div>
  );
}

function LoginForm() {
  const signIn = useAccount((s) => s.signIn);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Login>({ resolver: zodResolver(loginSchema) });
  const onSubmit = async (v: Login) => {
    await new Promise((r) => setTimeout(r, 600));
    const name = v.email.split("@")[0]!.replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    signIn({ name, email: v.email });
    toast.success(`Welcome back, ${name.split(" ")[0]}`);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <Field label="Email" htmlFor="login-email" error={errors.email?.message}>
        <Input id="login-email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "login-email-error" : undefined} {...register("email")} />
      </Field>
      <Field label="Password" htmlFor="login-password" error={errors.password?.message}>
        <PasswordInput id="login-password" autoComplete="current-password" invalid={!!errors.password} {...register("password")} />
      </Field>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}

function SignupForm() {
  const signIn = useAccount((s) => s.signIn);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Signup>({ resolver: zodResolver(signupSchema) });
  const onSubmit = async (v: Signup) => {
    await new Promise((r) => setTimeout(r, 700));
    signIn({ name: v.name, email: v.email });
    toast.success(`Welcome to ${brand.name}, ${v.name.split(" ")[0]}`);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <Field label="Full name" htmlFor="su-name" error={errors.name?.message}>
        <Input id="su-name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "su-name-error" : undefined} {...register("name")} />
      </Field>
      <Field label="Email" htmlFor="su-email" error={errors.email?.message}>
        <Input id="su-email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "su-email-error" : undefined} {...register("email")} />
      </Field>
      <Field label="Password" htmlFor="su-password" error={errors.password?.message}>
        <PasswordInput id="su-password" autoComplete="new-password" invalid={!!errors.password} {...register("password")} />
      </Field>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating account…" : "Create account"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">By joining you agree to our (fictional) terms and privacy policy.</p>
    </form>
  );
}

export function AuthPanel() {
  const signIn = useAccount((s) => s.signIn);
  return (
    <div className="grid min-h-[calc(100dvh-5rem)] pt-16 md:pt-20 lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <Image src={unsplash("livingCalm", 1600)} alt="A calm, sunlit living room" fill sizes="50vw" className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-0 p-12 text-white">
          <p className="font-display text-5xl leading-[1.02]">Your home, your wardrobe — <span className="italic">in one place.</span></p>
          <p className="mt-4 max-w-md text-white/80">Track orders, save addresses and keep your wishlist in sync.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-md">
          <h1 className="text-4xl md:text-5xl">My account</h1>
          <p className="mt-3 text-muted-foreground">Demo accounts — any email and a 6+ character password will work.</p>
          <Tabs defaultValue="login" className="mt-8">
            <TabsList className="mb-8 grid w-full grid-cols-2">
              <TabsTrigger value="login">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Create account</TabsTrigger>
            </TabsList>
            <TabsContent value="login">
              <LoginForm />
            </TabsContent>
            <TabsContent value="signup">
              <SignupForm />
            </TabsContent>
          </Tabs>
          <div className="my-8 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>
          <Button variant="outline" size="lg" className="w-full" onClick={() => signIn({ name: "Alex Demo", email: "alex.demo@example.com" })}>
            <Sparkles aria-hidden /> Continue as demo customer
          </Button>
        </div>
      </div>
    </div>
  );
}
