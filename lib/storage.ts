const KEY = "auth_user";

export function saveUser(u: unknown) {
  localStorage.setItem(KEY, JSON.stringify(u));
}
export function getUser<T = unknown>(): T | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
export function clearUser() {
  localStorage.removeItem(KEY);
}
