import { clsx, type ClassValue } from "clsx";
import { format } from "date-fns";
import { th } from "date-fns/locale";
import { customAlphabet } from "nanoid";
import { twMerge } from "tailwind-merge";

const referenceAlphabet = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 6);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatThaiDate(date: Date | string | null | undefined) {
  if (!date) {
    return "-";
  }

  return format(new Date(date), "d MMM yyyy", { locale: th });
}

export function formatThaiDateTime(date: Date | string | null | undefined) {
  if (!date) {
    return "-";
  }

  return format(new Date(date), "d MMM yyyy HH:mm", { locale: th });
}

export function formatCurrency(amount: number | null | undefined) {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    maximumFractionDigits: 2,
  }).format(amount ?? 0);
}

export function generateReference(prefix: string) {
  const date = format(new Date(), "yyyyMMdd");
  return `${prefix}-${date}-${referenceAlphabet()}`;
}

export function serializeList(values: string[]) {
  return values.join("\n");
}

export function splitTextLines(value: string | null | undefined) {
  return (value ?? "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9ก-๙\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function safeJsonParse<T>(value: string, fallback: T): T {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function omitEmpty<T extends Record<string, unknown>>(value: T) {
  return Object.fromEntries(
    Object.entries(value).filter(([, item]) => item !== undefined && item !== "")
  ) as T;
}
