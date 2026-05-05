import { hash } from "bcryptjs";
import { NextResponse } from "next/server";
import { createConsentLog } from "@/lib/audit";
import { formDataToBoolean, formDataToString } from "@/lib/form-parsers";
import { logNotification } from "@/lib/notifications";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { getRequestContext } from "@/lib/request-context";
import { savePrivateUpload, uploadMimeTypes } from "@/lib/upload";
import { memberRegistrationServerSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const { ipAddress, userAgent } = await getRequestContext();
    if (!checkRateLimit(`member-register:${ipAddress}`, 5, 60_000)) {
      return NextResponse.json(
        { message: "ส่งคำขอบ่อยเกินไป กรุณาลองใหม่อีกครั้ง" },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const payload = {
      referrerCode: formDataToString(formData.get("referrerCode")),
      referrerName: formDataToString(formData.get("referrerName")),
      fullName: formDataToString(formData.get("fullName")),
      nationalId: formDataToString(formData.get("nationalId")),
      phone: formDataToString(formData.get("phone")),
      email: formDataToString(formData.get("email")),
      password: formDataToString(formData.get("password")),
      occupation: formDataToString(formData.get("occupation")),
      birthDate: formDataToString(formData.get("birthDate")),
      address: formDataToString(formData.get("address")),
      province: formDataToString(formData.get("province")),
      district: formDataToString(formData.get("district")),
      subDistrict: formDataToString(formData.get("subDistrict")),
      postalCode: formDataToString(formData.get("postalCode")),
      brokerLicenseNo: formDataToString(formData.get("brokerLicenseNo")),
      brokerLicenseExpiryDate: formDataToString(formData.get("brokerLicenseExpiryDate")),
      bankName: formDataToString(formData.get("bankName")),
      bankAccountNo: formDataToString(formData.get("bankAccountNo")),
      bankAccountName: formDataToString(formData.get("bankAccountName")),
      beneficiaryName: formDataToString(formData.get("beneficiaryName")),
      beneficiaryRelation: formDataToString(formData.get("beneficiaryRelation")),
      acceptTerms: formDataToBoolean(formData.get("acceptTerms")),
      consentPdpa: formDataToBoolean(formData.get("consentPdpa")),
    };

    const parsed = memberRegistrationServerSchema.safeParse(payload);
    if (!parsed.success) {
      return NextResponse.json(
        { message: "ข้อมูลไม่ถูกต้อง", errors: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { email: parsed.data.email.toLowerCase() },
    });
    if (existingUser) {
      return NextResponse.json(
        { message: "อีเมลนี้ถูกใช้งานแล้ว" },
        { status: 409 }
      );
    }

    const [idCardFilePath, brokerLicenseFilePath, bankBookFilePath] =
      await Promise.all([
        savePrivateUpload(
          formData.get("uploadedIdCard") as File,
          "member/id-card",
          uploadMimeTypes.document,
          5
        ),
        savePrivateUpload(
          formData.get("uploadedBrokerLicense") as File,
          "member/broker-license",
          uploadMimeTypes.document,
          5
        ),
        savePrivateUpload(
          formData.get("uploadedBankBook") as File,
          "member/bank-book",
          uploadMimeTypes.document,
          5
        ),
      ]);

    const passwordHash = await hash(parsed.data.password, 12);

    const user = await prisma.user.create({
      data: {
        name: parsed.data.fullName,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone,
        passwordHash,
        role: "member",
        status: "pending",
        memberProfile: {
          create: {
            referrerCode: parsed.data.referrerCode || null,
            referrerName: parsed.data.referrerName || null,
            nationalId: parsed.data.nationalId,
            occupation: parsed.data.occupation,
            birthDate: new Date(parsed.data.birthDate),
            address: parsed.data.address,
            province: parsed.data.province,
            district: parsed.data.district,
            subDistrict: parsed.data.subDistrict,
            postalCode: parsed.data.postalCode,
            brokerLicenseNo: parsed.data.brokerLicenseNo || null,
            brokerLicenseExpiryDate: parsed.data.brokerLicenseExpiryDate
              ? new Date(parsed.data.brokerLicenseExpiryDate)
              : null,
            bankName: parsed.data.bankName,
            bankAccountNo: parsed.data.bankAccountNo,
            bankAccountName: parsed.data.bankAccountName,
            beneficiaryName: parsed.data.beneficiaryName,
            beneficiaryRelation: parsed.data.beneficiaryRelation,
            idCardFilePath,
            brokerLicenseFilePath,
            bankBookFilePath,
            status: "pending",
          },
        },
      },
      include: { memberProfile: true },
    });

    await createConsentLog({
      subjectType: "member_profile",
      subjectId: user.memberProfile!.id,
      consentType: "pdpa_member_registration",
      accepted: true,
      ipAddress,
      userAgent,
    });

    logNotification("member-registration", {
      email: user.email,
      name: user.name,
    });

    return NextResponse.json({
      message: "ส่งใบสมัครเรียบร้อยแล้ว รอผู้ดูแลตรวจสอบข้อมูล",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "ไม่สามารถบันทึกข้อมูลได้" },
      { status: 500 }
    );
  }
}
