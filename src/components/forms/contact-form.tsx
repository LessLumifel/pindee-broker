"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { CONTACT_TOPIC_OPTIONS } from "@/lib/site-content";
import { contactMessageSchema } from "@/lib/validations";
import { FormError } from "@/components/forms/form-error";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type ContactFormValues = z.infer<typeof contactMessageSchema>;

export function ContactForm({
  initialTopic = "new_policy",
}: {
  initialTopic?: ContactFormValues["topic"];
}) {
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactMessageSchema),
    defaultValues: {
      topic: initialTopic,
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError("");
    setIsSubmitting(true);

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const body = await response.json();

    if (!response.ok) {
      setServerError(body.message || "ไม่สามารถส่งข้อความได้");
      setIsSubmitting(false);
      return;
    }

    setSuccess(body.message);
    setIsSubmitting(false);
  });

  return (
    <form className="card-base space-y-5" onSubmit={onSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="label-base">หัวข้อ</label>
          <Select {...register("topic")}>
            {CONTACT_TOPIC_OPTIONS.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </Select>
          <FormError message={errors.topic?.message} />
        </div>
        <div>
          <label className="label-base">ชื่อผู้ติดต่อ</label>
          <Input {...register("fullName")} />
          <FormError message={errors.fullName?.message} />
        </div>
        <div>
          <label className="label-base">เบอร์โทรศัพท์</label>
          <Input {...register("phone")} />
          <FormError message={errors.phone?.message} />
        </div>
        <div>
          <label className="label-base">อีเมล</label>
          <Input type="email" {...register("email")} />
          <FormError message={errors.email?.message} />
        </div>
        <div className="md:col-span-2">
          <label className="label-base">ข้อความ</label>
          <Textarea {...register("message")} />
          <FormError message={errors.message?.message} />
        </div>
        <label className="md:col-span-2 flex items-start gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
          <Checkbox {...register("consentPdpa")} />
          ยินยอมให้บริษัทจัดเก็บข้อมูลเพื่อการติดต่อกลับและติดตามผลคำขอ
        </label>
      </div>
      <FormError message={errors.consentPdpa?.message} />
      <FormError message={serverError} />
      {success ? <p className="rounded-2xl bg-primary-soft px-4 py-3 text-sm text-primary-strong">{success}</p> : null}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "กำลังส่งข้อความ..." : "ส่งข้อความ"}
      </Button>
    </form>
  );
}
