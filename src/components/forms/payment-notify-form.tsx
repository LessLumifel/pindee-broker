"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormError } from "@/components/forms/form-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const paymentSchema = z.object({
  payerName: z.string().min(2, "กรุณาระบุชื่อผู้โอน"),
  phone: z.string().min(9, "กรุณาระบุเบอร์โทรศัพท์"),
  quoteReference: z.string().min(4, "กรุณาระบุเลขอ้างอิง"),
  bankName: z.string().min(2, "กรุณาระบุธนาคาร"),
  transferredAmount: z.coerce.number().positive("ยอดโอนต้องมากกว่า 0"),
  transferredAt: z.string().min(1, "กรุณาระบุวันเวลาโอน"),
  note: z.string().optional(),
  slipImage: z.any(),
});

export function PaymentNotifyForm() {
  const [result, setResult] = useState("");
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(paymentSchema),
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

    const response = await fetch("/api/payments/notify", {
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
        <div><label className="label-base">ชื่อผู้โอน</label><Input {...register("payerName")} /><FormError message={errors.payerName?.message} /></div>
        <div><label className="label-base">เบอร์โทรศัพท์</label><Input {...register("phone")} /><FormError message={errors.phone?.message} /></div>
        <div><label className="label-base">เลขอ้างอิงใบเสนอราคา</label><Input {...register("quoteReference")} /><FormError message={errors.quoteReference?.message} /></div>
        <div><label className="label-base">ธนาคารต้นทาง</label><Input {...register("bankName")} /><FormError message={errors.bankName?.message} /></div>
        <div><label className="label-base">ยอดโอน</label><Input type="number" step="0.01" {...register("transferredAmount")} /><FormError message={errors.transferredAmount?.message} /></div>
        <div><label className="label-base">วันเวลาโอน</label><Input type="datetime-local" {...register("transferredAt")} /><FormError message={errors.transferredAt?.message} /></div>
        <div className="md:col-span-2"><label className="label-base">สลิปการโอน</label><Input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" {...register("slipImage", { validate: (files) => files?.length > 0 || "กรุณาแนบสลิปการโอน" })} /><FormError message={errors.slipImage?.message as string | undefined} /></div>
        <div className="md:col-span-2"><label className="label-base">หมายเหตุ</label><Textarea {...register("note")} /></div>
      </div>
      <FormError message={serverError} />
      {result ? <p className="rounded-2xl bg-primary-soft px-4 py-3 text-sm text-primary-strong">{result}</p> : null}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "กำลังส่งข้อมูล..." : "แจ้งชำระเงิน"}
      </Button>
    </form>
  );
}
