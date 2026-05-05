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

const claimClientSchema = z.object({
  policyNo: z.string().min(4, "กรุณาระบุเลขกรมธรรม์"),
  licensePlate: z.string().min(2, "กรุณาระบุทะเบียนรถ"),
  fullName: z.string().min(2, "กรุณาระบุชื่อผู้แจ้ง"),
  phone: z.string().min(9, "กรุณาระบุเบอร์โทรศัพท์"),
  accidentDateTime: z.string().min(1, "กรุณาระบุวันเวลาเกิดเหตุ"),
  accidentLocation: z.string().min(4, "กรุณาระบุสถานที่เกิดเหตุ"),
  hasCounterparty: z.boolean().default(false),
  hasInjury: z.boolean().default(false),
  description: z.string().min(10, "กรุณาอธิบายเหตุการณ์"),
  gpsLocation: z.string().optional(),
  images: z.any(),
});

export function CarClaimForm() {
  const [result, setResult] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(claimClientSchema),
  });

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

    const response = await fetch("/api/claims/car", {
      method: "POST",
      body: formData,
    });
    const body = await response.json();

    if (!response.ok) {
      setServerError(body.message || "ไม่สามารถส่งข้อมูลได้");
      setIsSubmitting(false);
      return;
    }

    setResult(`${body.message} เลขอ้างอิง ${body.referenceNo}`);
    setIsSubmitting(false);
  });

  return (
    <form className="card-base space-y-5" onSubmit={onSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <div><label className="label-base">เลขกรมธรรม์</label><Input {...register("policyNo")} /><FormError message={errors.policyNo?.message} /></div>
        <div><label className="label-base">ทะเบียนรถ</label><Input {...register("licensePlate")} /><FormError message={errors.licensePlate?.message} /></div>
        <div><label className="label-base">ชื่อผู้แจ้ง</label><Input {...register("fullName")} /><FormError message={errors.fullName?.message} /></div>
        <div><label className="label-base">เบอร์โทรศัพท์</label><Input {...register("phone")} /><FormError message={errors.phone?.message} /></div>
        <div><label className="label-base">วันเวลาเกิดเหตุ</label><Input type="datetime-local" {...register("accidentDateTime")} /><FormError message={errors.accidentDateTime?.message} /></div>
        <div><label className="label-base">ตำแหน่ง GPS (ถ้ามี)</label><Input {...register("gpsLocation")} /></div>
        <div className="md:col-span-2"><label className="label-base">สถานที่เกิดเหตุ</label><Input {...register("accidentLocation")} /><FormError message={errors.accidentLocation?.message} /></div>
        <div className="md:col-span-2"><label className="label-base">รายละเอียดเหตุการณ์</label><Textarea {...register("description")} /><FormError message={errors.description?.message} /></div>
        <label className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
          <Checkbox {...register("hasCounterparty")} />
          มีคู่กรณี
        </label>
        <label className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
          <Checkbox {...register("hasInjury")} />
          มีผู้บาดเจ็บ
        </label>
        <div className="md:col-span-2"><label className="label-base">ภาพประกอบ</label><Input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" multiple {...register("images")} /></div>
      </div>
      <FormError message={serverError} />
      {result ? <p className="rounded-2xl bg-primary-soft px-4 py-3 text-sm text-primary-strong">{result}</p> : null}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "กำลังส่งข้อมูล..." : "ส่งคำขอเคลม"}
      </Button>
    </form>
  );
}
