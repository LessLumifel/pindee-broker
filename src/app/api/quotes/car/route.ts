import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { createConsentLog } from "@/lib/audit";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { getRequestContext } from "@/lib/request-context";
import { logNotification } from "@/lib/notifications";
import { generateReference } from "@/lib/utils";
import { quoteRequestSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const { ipAddress, userAgent } = await getRequestContext();
    if (!checkRateLimit(`quote:${ipAddress}`, 10, 60_000)) {
      return NextResponse.json(
        { message: "ส่งคำขอบ่อยเกินไป กรุณาลองใหม่อีกครั้งในภายหลัง" },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = quoteRequestSchema.safeParse({
      ...body,
      age: Number(body.age),
      needCompulsoryInsurance: Boolean(body.needCompulsoryInsurance),
      needRoadTaxRenewal: Boolean(body.needRoadTaxRenewal),
      hasDashcam: Boolean(body.hasDashcam),
      hasFloodCoverage: Boolean(body.hasFloodCoverage),
      consentPdpa: Boolean(body.consentPdpa),
    });

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "ข้อมูลไม่ถูกต้อง",
          errors: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const session = await getServerSession(authOptions);
    const referenceNo = generateReference("QT");

    const quote = await prisma.quoteRequest.create({
      data: {
        referenceNo,
        insuranceType: parsed.data.insuranceType,
        repairType: parsed.data.repairType,
        needCompulsoryInsurance: parsed.data.needCompulsoryInsurance,
        needRoadTaxRenewal: parsed.data.needRoadTaxRenewal,
        customerName: parsed.data.fullName,
        phone: parsed.data.phone,
        lineId: parsed.data.lineId || null,
        email: parsed.data.email || null,
        age: parsed.data.age,
        province: parsed.data.province,
        preferredContactMethod: parsed.data.preferredContactMethod,
        hasDashcam: parsed.data.hasDashcam,
        hasFloodCoverage: parsed.data.hasFloodCoverage,
        consentPdpa: true,
        submittedById: session?.user?.id ?? null,
        vehicle: {
          create: {
            carYear: parsed.data.carYear,
            carBrand: parsed.data.carBrand,
            carModel: parsed.data.carModel,
            carSubModel: parsed.data.carSubModel || null,
            licensePlate: parsed.data.licensePlate || null,
            licenseProvince: parsed.data.licenseProvince || null,
            usageType: parsed.data.usageType,
          },
        },
      },
    });

    await createConsentLog({
      subjectType: "quote_request",
      subjectId: quote.id,
      consentType: "pdpa_quote_request",
      accepted: true,
      ipAddress,
      userAgent,
    });

    logNotification("quote-created", {
      referenceNo,
      name: parsed.data.fullName,
      phone: parsed.data.phone,
    });

    return NextResponse.json({
      message: "ส่งคำขอเรียบร้อยแล้ว",
      referenceNo,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "ไม่สามารถบันทึกคำขอได้ในขณะนี้" },
      { status: 500 }
    );
  }
}
