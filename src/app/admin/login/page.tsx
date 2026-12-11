"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Lock } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/ui/field";
import { ADMIN_PASSWORD } from "@/config/business";
import { isAdminLoggedIn, setAdminSession } from "@/lib/store";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAdminLoggedIn()) router.replace("/admin");
  }, [router]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAdminSession(true);
      toast.success("Welcome back!");
      router.replace("/admin");
    } else {
      setError("Wrong password. Please try again.");
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-surface-dark p-xxl text-white lg:flex">
        <Logo dark />
        <div>
          <p className="label-upper text-on-dark-soft">Dealer admin</p>
          <h1 className="mt-sm text-display-lg text-white">Manage your cars and enquiries in one place.</h1>
        </div>
        <p className="text-caption text-on-dark-soft">Chowdhary Trading Company · Pune Camp</p>
      </div>
      <div className="flex items-center justify-center bg-canvas px-md py-xxl">
        <div className="w-full max-w-sm">
          <div className="mb-xl lg:hidden">
            <Logo />
          </div>
          <Lock className="h-8 w-8 text-primary" aria-hidden />
          <h2 className="mt-md text-display-sm">Admin login</h2>
          <p className="mt-xxs text-body-sm text-muted">Enter the password to manage your website.</p>
          <form onSubmit={onSubmit} className="mt-xl grid gap-md" noValidate>
            <Field label="Password" htmlFor="password" error={error}>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                autoFocus
                value={password}
                aria-invalid={!!error}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
              />
            </Field>
            <Button type="submit" className="w-full">
              Log in
            </Button>
          </form>
          <p className="mt-lg border-l-2 border-primary bg-surface-soft px-md py-sm text-body-sm text-body-strong">
            Demo login — password: <strong className="font-bold">admin123</strong>
          </p>
          <Link href="/" className="label-upper mt-xl inline-block text-muted hover:text-ink">
            ‹ Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}
