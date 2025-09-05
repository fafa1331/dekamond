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
      setError("شماره موبایل معتبر نیست. فرمت مجاز را وارد کنید.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
      if (!res.ok) throw new Error("API failed");
      const data = await res.json();

      const userData = data.results?.[0];
      if (!userData) throw new Error("No user data");

      const user: AuthUser = {
        name: `${userData.name.first} ${userData.name.last}`,
        email: userData.email,
        picture: userData.picture?.large ?? "",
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
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <section className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-6">
        <header className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">ورود</h1>
          <p className="text-gray-600">لطفا شماره موبایل خود را وارد کنید</p>
        </header>

        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <div>
            <Label htmlFor="phone" className="block mb-1 text-sm font-medium text-gray-700">
              شماره موبایل
            </Label>
            <Input
              id="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="09xxxxxxxxx"
              maxLength={11}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? "phone-error" : undefined}
              required
              className={`w-full rounded-md  px-3 py-2 outline-none  focus:ring-indigo-500 ${
                error ? "border-red-500" : "border-gray-300"
              }`}
            />
            {error && (
              <p id="phone-error" className="mt-1 text-sm text-red-600">
                {error}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading}
            aria-busy={loading}
            className="w-full py-3 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-300 transition"
          >
            {loading ? "در حال ورود..." : "ورود"}
          </Button>
        </form>
      </section>
    </main>
  );
}
