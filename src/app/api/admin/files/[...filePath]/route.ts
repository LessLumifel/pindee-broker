import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/auth";
import { inferMimeType, readPrivateUpload } from "@/lib/upload";

export async function GET(
  _request: Request,
  context: { params: Promise<{ filePath: string[] }> }
) {
  const session = await getServerSession(authOptions);
  const isAdmin =
    session?.user?.role === "admin" || session?.user?.role === "super_admin";

  if (!isAdmin) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const params = await context.params;
  const filePath = params.filePath.join("/");

  try {
    const file = await readPrivateUpload(filePath);
    return new NextResponse(file, {
      headers: {
        "Content-Type": inferMimeType(filePath),
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return new NextResponse("Not Found", { status: 404 });
  }
}
