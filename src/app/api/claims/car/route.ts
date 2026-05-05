import { NextResponse } from "next/server";
import { formDataToBoolean, formDataToString } from "@/lib/form-parsers";
import { logNotification } from "@/lib/notifications";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { getRequestContext } from "@/lib/request-context";
import { savePrivateUpload, uploadMimeTypes } from "@/lib/upload";
import { generateReference } from "@/lib/utils";
import { claimRequestServerSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const { ipAddress } = await getRequestContext();
    if (!checkRateLimit(`claim:${ipAddress}`, 10, 60_000)) {
      return NextResponse.json(
        { message: "ส่งคำขอบ่อยเกินไป กรุณาลองใหม่อีกครั้ง" },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const payload = {
      policyNo: formDataToString(formData.get("policyNo")),
      licensePlate: formDataToString(formData.get("licensePlate")),
      fullName: formDataToString(formData.get("fullName")),
      phone: formDataToString(formData.get("phone")),
      accidentDateTime: formDataToString(formData.get("accidentDateTime")),
      accidentLocation: formDataToString(formData.get("accidentLocation")),
      hasCounterparty: formDataToBoolean(formData.get("hasCounterparty")),
      hasInjury: formDataToBoolean(formData.get("hasInjury")),
      description: formDataToString(formData.get("description")),
      gpsLocation: formDataToString(formData.get("gpsLocation")),
    };

    const parsed = claimRequestServerSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json(
        { message: "ข้อมูลไม่ถูกต้อง", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const files = formData.getAll("images").filter((item): item is File => item instanceof File);
    const attachments = await Promise.all(
      files
        .filter((file) => file.size > 0)
        .map(async (file) => ({
          fileUrl: await savePrivateUpload(file, "claims/images", uploadMimeTypes.document, 5),
          fileType: file.type,
        }))
    );

    const referenceNo = generateReference("CLM");
    await prisma.claimRequest.create({
      data: {
        referenceNo,
        policyNo: parsed.data.policyNo,
        licensePlate: parsed.data.licensePlate,
        fullName: parsed.data.fullName,
        phone: parsed.data.phone,
        accidentDateTime: new Date(parsed.data.accidentDateTime),
        accidentLocation: parsed.data.accidentLocation,
        hasCounterparty: parsed.data.hasCounterparty,
        hasInjury: parsed.data.hasInjury,
        description: parsed.data.description,
        gpsLocation: parsed.data.gpsLocation || null,
        attachments: {
          create: attachments,
        },
      },
    });

    logNotification("claim-created", {
      referenceNo,
      policyNo: parsed.data.policyNo,
    });

    return NextResponse.json({
      message: "รับแจ้งเคลมเรียบร้อยแล้ว",
      referenceNo,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "ไม่สามารถบันทึกคำขอเคลมได้" },
      { status: 500 }
    );
  }
}
