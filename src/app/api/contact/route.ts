import { NextResponse } from "next/server";
import { createConsentLog } from "@/lib/audit";
import { contactMessageSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { getRequestContext } from "@/lib/request-context";
import { logNotification } from "@/lib/notifications";

export async function POST(request: Request) {
  try {
    const { ipAddress, userAgent } = await getRequestContext();
    if (!checkRateLimit(`contact:${ipAddress}`, 10, 60_000)) {
      return NextResponse.json(
        { message: "ส่งคำขอบ่อยเกินไป กรุณาลองใหม่อีกครั้ง" },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactMessageSchema.safeParse({
      ...body,
      consentPdpa: Boolean(body.consentPdpa),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { message: "ข้อมูลไม่ถูกต้อง", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const contact = await prisma.contactMessage.create({
      data: {
        topic: parsed.data.topic,
        fullName: parsed.data.fullName,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
        message: parsed.data.message,
        consentPdpa: true,
      },
    });

    await createConsentLog({
      subjectType: "contact_message",
      subjectId: contact.id,
      consentType: "pdpa_contact",
      accepted: true,
      ipAddress,
      userAgent,
    });

    logNotification("contact-created", {
      topic: parsed.data.topic,
      name: parsed.data.fullName,
    });

    return NextResponse.json({ message: "ส่งข้อความเรียบร้อยแล้ว" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "ไม่สามารถส่งข้อความได้ในขณะนี้" },
      { status: 500 }
    );
  }
}
