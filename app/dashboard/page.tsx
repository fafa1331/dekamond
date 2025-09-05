"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { clearUser, getUser } from "@/lib/storage";
import type { AuthUser } from "@/lib/types";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const u = getUser<AuthUser>();
    if (!u) {
      router.replace("/login");
      return;
    }
    setUser(u);
  }, [router]);

  function logout() {
    clearUser();
    router.replace("/login");
  }

  if (!user) return null;

  return (
    <div className="min-h-dvh flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center space-y-6">
        <div className="flex flex-col items-center gap-4">
          {user.picture ? (
            <Image
              src={user.picture}
              alt={user.name}
              width={96}
              height={96}
              className="rounded-full"
            />
          ) : null}
          <h1 className="text-2xl font-semibold">👋 خوش آمدی {user.name}</h1>
          <p className="text-gray-500">{user.email}</p>
          <p className="text-gray-500">{user.phone}</p>
        </div>

        <Button variant="secondary" onClick={logout} className="w-full">
          خروج
        </Button>
      </div>
    </div>
  );
}
