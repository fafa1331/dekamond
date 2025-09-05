"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { clearUser, getUser } from "@/lib/storage";
import type { AuthUser } from "@/lib/types";
import { LuHandshake } from "react-icons/lu";
import { MdOutlineEmail, MdPhoneAndroid } from "react-icons/md";

type UserAvatarProps = {
  name: string;
  picture?: string;
  size?: number;
};

function UserAvatar({ name, picture, size = 96 }: UserAvatarProps) {
  if (picture) {
    return (
      <Image
        src={picture}
        alt={name}
        width={size}
        height={size}
        className="rounded-full border-2 border-indigo-300 shadow-md"
      />
    );
  }
  return (
    <div
      className="rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-bold select-none"
      style={{ width: size, height: size, fontSize: size / 2 }}
      aria-label={`Avatar placeholder for ${name}`}
    >
      {name.charAt(0) ?? "?"}
    </div>
  );
}

type UserInfoRowProps = {
  icon: ReactNode;
  label: string;
};

function UserInfoRow({ icon, label }: UserInfoRowProps) {
  return (
    <div className="flex items-center justify-center gap-3 text-gray-600 text-sm break-words">
      <span className="text-indigo-500 flex-shrink-0">{icon}</span>
      <p className="text-right">{label}</p>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const storedUser = getUser<AuthUser>();
    if (!storedUser) {
      router.replace("/login");
    } else {
      setUser(storedUser);
    }
  }, [router]);

  const handleLogout = () => {
    clearUser();
    router.replace("/login");
  };

  if (!user) return null;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-white p-6">
      <section className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 text-center space-y-6">
        <header className="flex flex-col items-center gap-4">
          <UserAvatar name={user.name} picture={user.picture} />
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            خوش آمدی <span>{user.name}</span> <LuHandshake />
          </h1>
        </header>

        <div className="space-y-3">
          <UserInfoRow icon={<MdOutlineEmail className="text-lg" />} label={user.email} />
          <UserInfoRow icon={<MdPhoneAndroid className="text-lg" />} label={user.phone} />
        </div>

        <Button
          variant="secondary"
          onClick={handleLogout}
          className="w-full py-3 rounded-md text-red-600 hover:text-white hover:bg-red-500 transition"
        >
          خروج
        </Button>
      </section>
    </main>
  );
}
