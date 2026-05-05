import { headers } from "next/headers";

export async function getRequestContext() {
  const headerStore = await headers();
  const forwardedFor = headerStore.get("x-forwarded-for");

  return {
    ipAddress: forwardedFor?.split(",")[0]?.trim() || "local",
    userAgent: headerStore.get("user-agent") || "unknown",
  };
}
