//"use server";

//  GET USER PROFILE API FROM SERVER

import { validateIranPhone, normalizeIranPhone } from "@/lib/phone";
import type { AuthUser } from "@/lib/types";
import { saveUser } from "@/lib/storage";

export async function getProfileServerAction(rawPhone: string): Promise<{ ok: boolean; error?: string }> {
  if (!validateIranPhone(rawPhone)) {
    return { ok: false, error: "شماره موبایل معتبر نیست. فرمت مجاز را وارد کنید." };
  }

  try {
    const url = "https://randomuser.me/api/?results=1&nat=us";

    const res = await fetch(url);
    if (!res.ok) throw new Error("API failed");

    const data = await res.json();
    const userData = data.results?.[0];
    if (!userData) throw new Error("No user data");

    const user: AuthUser = {
      name: `${userData.name.first} ${userData.name.last}`,
      email: userData.email,
      picture: userData.picture?.large ?? "",
      phone: normalizeIranPhone(rawPhone),
    };

    saveUser(user);
    return { ok: true };
  } catch {
    return { ok: false, error: "خطا در دریافت اطلاعات کاربر. دوباره تلاش کنید." };
  }
}
