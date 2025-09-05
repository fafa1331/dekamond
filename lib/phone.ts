export const IR_MOBILE_REGEX = /^(?:09\d{9}|\+989\d{9}|00989\d{9})$/;

export function validateIranPhone(input: string) {
  return IR_MOBILE_REGEX.test(input.trim());
}

export function normalizeIranPhone(input: string) {
  const s = input.trim().replace(/\s+/g, "");
  if (s.startsWith("+989")) return s;
  if (s.startsWith("00989")) return "+98" + s.slice(4);
  if (s.startsWith("09")) return "+98" + s.slice(1);
  return s;
}
