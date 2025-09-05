"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { validateIranPhone, normalizeIranPhone } from "@/lib/phone";
import { saveUser } from "@/lib/storage";
import type { AuthUser } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!validateIranPhone(phone)) {
      setError("شماره موبایل معتبر نیست. یکی از سه فرمت مجاز را وارد کنید.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
      if (!res.ok) throw new Error("API failed");
      const data = await res.json();

      const r = data.results?.[0];
      const user: AuthUser = {
        name: `${r.name.first} ${r.name.last}`,
        email: r.email,
        picture: r.picture?.large ?? "",
        phone: normalizeIranPhone(phone),
      };

      saveUser(user);
      router.push("/dashboard");
    } catch {
      setError("خطا در دریافت اطلاعات کاربر. دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-dvh flex items-center justify-center p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold">ورود</h1>
          <p className="text-sm text-gray-500">
            شماره موبایل ایران را وارد کنید (09xxxxxxxxx یا +989xxxxxxxxx یا 00989xxxxxxxxx)
          </p>
        </div>

        <form className="space-y-4" onSubmit={onSubmit} noValidate>
          <div className="space-y-2">
            <Label htmlFor="phone">شماره موبایل</Label>
            <Input
              id="phone"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="09xxxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? "phone-error" : undefined}
              required
            />
            {error && (
              <p id="phone-error" className="text-sm text-red-600">
                {error}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={loading} aria-busy={loading}>
            {loading ? "در حال ورود..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}
