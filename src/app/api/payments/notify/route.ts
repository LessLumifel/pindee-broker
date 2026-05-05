import { NextResponse } from "next/server";
import { formDataToNumber, formDataToString } from "@/lib/form-parsers";
import { logNotification } from "@/lib/notifications";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { getRequestContext } from "@/lib/request-context";
import { savePrivateUpload, uploadMimeTypes } from "@/lib/upload";
import { generateReference } from "@/lib/utils";
import { paymentNotificationServerSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const { ipAddress } = await getRequestContext();
    if (!checkRateLimit(`payment-notify:${ipAddress}`, 10, 60_000)) {
      return NextResponse.json(
        { message: "ส่งคำขอบ่อยเกินไป กรุณาลองใหม่อีกครั้ง" },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const payload = {
      payerName: formDataToString(formData.get("payerName")),
      phone: formDataToString(formData.get("phone")),
      quoteReference: formDataToString(formData.get("quoteReference")),
      bankName: formDataToString(formData.get("bankName")),
      transferredAmount: formDataToNumber(formData.get("transferredAmount")),
      transferredAt: formDataToString(formData.get("transferredAt")),
      note: formDataToString(formData.get("note")),
    };

    const parsed = paymentNotificationServerSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json(
        { message: "ข้อมูลไม่ถูกต้อง", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const quote = await prisma.quoteRequest.findFirst({
      where: { referenceNo: parsed.data.quoteReference },
    });

    const slipImageUrl = await savePrivateUpload(
      formData.get("slipImage") as File,
      "payments/slips",
      uploadMimeTypes.document,
      5
    );

    const referenceNo = generateReference("PAY");
    await prisma.paymentNotification.create({
      data: {
        referenceNo,
        quoteReference: parsed.data.quoteReference,
        quoteId: quote?.id ?? null,
        payerName: parsed.data.payerName,
        phone: parsed.data.phone,
        bankName: parsed.data.bankName,
        transferredAmount: parsed.data.transferredAmount,
        transferredAt: new Date(parsed.data.transferredAt),
        slipImageUrl,
        note: parsed.data.note || null,
      },
    });

    logNotification("payment-notification", {
      referenceNo,
      quoteReference: parsed.data.quoteReference,
    });

    return NextResponse.json({
      message: "บันทึกการแจ้งชำระเงินเรียบร้อยแล้ว",
      referenceNo,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "ไม่สามารถบันทึกการแจ้งชำระได้" },
      { status: 500 }
    );
  }
}
