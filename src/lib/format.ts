export function cedis(amount: number) {
  return `GHC ${amount.toFixed(2)}`;
}

export function digits(value: string) {
  return value.replace(/\D/g, "");
}

export function isGhPhone(value: string) {
  const d = digits(value);
  return /^0\d{9}$/.test(d) || /^233\d{9}$/.test(d);
}

export function prettyPhone(value: string) {
  const d = digits(value);
  const local = d.startsWith("233") && d.length === 12 ? `0${d.slice(3)}` : d;
  if (local.length !== 10) return value.trim();
  return `${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
}

export function whatsappDigits(value: string) {
  const d = digits(value);
  if (d.startsWith("233") && d.length === 12) return d;
  if (d.startsWith("0") && d.length === 10) return `233${d.slice(1)}`;
  if (d.length === 9) return `233${d}`;
  return "";
}
