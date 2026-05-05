const bucket = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
) {
  const now = Date.now();
  const timestamps = bucket.get(key) ?? [];
  const active = timestamps.filter((stamp) => now - stamp < windowMs);

  if (active.length >= maxRequests) {
    return false;
  }

  active.push(now);
  bucket.set(key, active);
  return true;
}
