"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormError } from "@/components/forms/form-error";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { memberRegistrationServerSchema } from "@/lib/validations";

const clientSchema = memberRegistrationServerSchema
  .extend({
    confirmPassword: z.string().min(8, "กรุณายืนยันรหัสผ่าน"),
    uploadedIdCard: z.any(),
    uploadedBrokerLicense: z.any(),
    uploadedBankBook: z.any(),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "รหัสผ่านไม่ตรงกัน",
    path: ["confirmPassword"],
  });

type MemberRegistrationValues = z.infer<typeof clientSchema>;

const stepFields: Array<Array<keyof MemberRegistrationValues>> = [
  [
    "referrerCode",
    "referrerName",
    "fullName",
    "nationalId",
    "phone",
    "email",
    "password",
    "confirmPassword",
    "occupation",
    "birthDate",
  ],
  [
    "address",
    "province",
    "district",
    "subDistrict",
    "postalCode",
    "brokerLicenseNo",
    "brokerLicenseExpiryDate",
  ],
  [
    "bankName",
    "bankAccountNo",
    "bankAccountName",
    "beneficiaryName",
    "beneficiaryRelation",
    "uploadedIdCard",
    "uploadedBrokerLicense",
    "uploadedBankBook",
  ],
  ["acceptTerms", "consentPdpa"],
];

export function MemberRegistrationForm() {
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<MemberRegistrationValues>({
    resolver: zodResolver(clientSchema),
  });

  const onNext = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) {
      setStep((value) => value + 1);
    }
  };

  const onSubmit = handleSubmit(async (values) => {
    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      if (value instanceof FileList) {
        Array.from(value).forEach((file) => formData.append(key, file));
      } else {
        formData.append(key, String(value));
      }
    });

    setIsSubmitting(true);
    setServerError("");

    const response = await fetch("/api/member/register", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    if (!response.ok) {
      setServerError(result.message || "ไม่สามารถส่งใบสมัครได้");
      setIsSubmitting(false);
      return;
    }

    setSuccess(result.message);
    setIsSubmitting(false);
  });

  if (success) {
    return (
      <div className="card-base">
        <h2 className="text-2xl font-semibold text-foreground">ส่งใบสมัครเรียบร้อยแล้ว</h2>
        <p className="mt-4 text-sm leading-7 text-muted">{success}</p>
      </div>
    );
  }

  return (
    <form className="card-base space-y-6" onSubmit={onSubmit}>
      <div className="grid gap-2 sm:grid-cols-4">
        {["ข้อมูลส่วนตัว", "ที่อยู่/ใบอนุญาต", "บัญชี/เอกสาร", "ยืนยัน"].map((label, index) => (
          <div
            key={label}
            className={`rounded-2xl px-4 py-3 text-sm font-medium ${
              step === index ? "bg-primary text-white" : "bg-surface-muted text-muted"
            }`}
          >
            {index + 1}. {label}
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          <div><label className="label-base">รหัสผู้แนะนำ</label><Input {...register("referrerCode")} /></div>
          <div><label className="label-base">ชื่อผู้แนะนำ</label><Input {...register("referrerName")} /></div>
          <div><label className="label-base">ชื่อ-นามสกุล</label><Input {...register("fullName")} /><FormError message={errors.fullName?.message} /></div>
          <div><label className="label-base">เลขบัตรประชาชน</label><Input {...register("nationalId")} /><FormError message={errors.nationalId?.message} /></div>
          <div><label className="label-base">เบอร์โทรศัพท์</label><Input {...register("phone")} /><FormError message={errors.phone?.message} /></div>
          <div><label className="label-base">อีเมล</label><Input type="email" {...register("email")} /><FormError message={errors.email?.message} /></div>
          <div><label className="label-base">รหัสผ่าน</label><Input type="password" {...register("password")} /><FormError message={errors.password?.message} /></div>
          <div><label className="label-base">ยืนยันรหัสผ่าน</label><Input type="password" {...register("confirmPassword")} /><FormError message={errors.confirmPassword?.message} /></div>
          <div><label className="label-base">อาชีพ</label><Input {...register("occupation")} /><FormError message={errors.occupation?.message} /></div>
          <div><label className="label-base">วันเกิด</label><Input type="date" {...register("birthDate")} /><FormError message={errors.birthDate?.message} /></div>
        </div>
      )}

      {step === 1 && (
        <div className="grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2"><label className="label-base">ที่อยู่</label><Textarea {...register("address")} /><FormError message={errors.address?.message} /></div>
          <div><label className="label-base">จังหวัด</label><Input {...register("province")} /><FormError message={errors.province?.message} /></div>
          <div><label className="label-base">เขต/อำเภอ</label><Input {...register("district")} /><FormError message={errors.district?.message} /></div>
          <div><label className="label-base">ตำบล/แขวง</label><Input {...register("subDistrict")} /><FormError message={errors.subDistrict?.message} /></div>
          <div><label className="label-base">รหัสไปรษณีย์</label><Input {...register("postalCode")} /><FormError message={errors.postalCode?.message} /></div>
          <div><label className="label-base">เลขใบอนุญาตนายหน้า</label><Input {...register("brokerLicenseNo")} /></div>
          <div><label className="label-base">วันหมดอายุใบอนุญาต</label><Input type="date" {...register("brokerLicenseExpiryDate")} /></div>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-5 md:grid-cols-2">
          <div><label className="label-base">ธนาคาร</label><Input {...register("bankName")} /><FormError message={errors.bankName?.message} /></div>
          <div><label className="label-base">เลขที่บัญชี</label><Input {...register("bankAccountNo")} /><FormError message={errors.bankAccountNo?.message} /></div>
          <div><label className="label-base">ชื่อบัญชี</label><Input {...register("bankAccountName")} /><FormError message={errors.bankAccountName?.message} /></div>
          <div><label className="label-base">ชื่อผู้รับผลประโยชน์</label><Input {...register("beneficiaryName")} /><FormError message={errors.beneficiaryName?.message} /></div>
          <div><label className="label-base">ความสัมพันธ์</label><Input {...register("beneficiaryRelation")} /><FormError message={errors.beneficiaryRelation?.message} /></div>
          <div className="md:col-span-2 grid gap-5 md:grid-cols-3">
            <div>
              <label className="label-base">สำเนาบัตรประชาชน</label>
              <Input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" {...register("uploadedIdCard", { validate: (files) => files?.length > 0 || "กรุณาแนบสำเนาบัตรประชาชน" })} />
              <FormError message={errors.uploadedIdCard?.message as string | undefined} />
            </div>
            <div>
              <label className="label-base">ใบอนุญาตนายหน้า</label>
              <Input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" {...register("uploadedBrokerLicense", { validate: (files) => files?.length > 0 || "กรุณาแนบใบอนุญาตนายหน้า" })} />
              <FormError message={errors.uploadedBrokerLicense?.message as string | undefined} />
            </div>
            <div>
              <label className="label-base">สมุดบัญชีธนาคาร</label>
              <Input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" {...register("uploadedBankBook", { validate: (files) => files?.length > 0 || "กรุณาแนบสำเนาสมุดบัญชี" })} />
              <FormError message={errors.uploadedBankBook?.message as string | undefined} />
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <label className="flex items-start gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
            <Checkbox {...register("acceptTerms")} />
            ยอมรับเงื่อนไขการสมัครสมาชิก และเข้าใจว่าบัญชีจะใช้งานได้หลังผู้ดูแลอนุมัติ
          </label>
          <FormError message={errors.acceptTerms?.message} />
          <label className="flex items-start gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
            <Checkbox {...register("consentPdpa")} />
            ยินยอมให้ระบบจัดเก็บและประมวลผลข้อมูล เอกสารประกอบ และข้อมูลการชำระเงินตามนโยบาย PDPA
          </label>
          <FormError message={errors.consentPdpa?.message} />
          <FormError message={serverError} />
        </div>
      )}

      <div className="flex flex-wrap justify-between gap-3">
        <Button type="button" variant="outline" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0 || isSubmitting}>
          ย้อนกลับ
        </Button>
        {step < 3 ? (
          <Button type="button" onClick={onNext}>ถัดไป</Button>
        ) : (
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "กำลังส่งใบสมัคร..." : "ส่งใบสมัคร"}
          </Button>
        )}
      </div>
    </form>
  );
}
