"use client";

import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormError } from "@/components/forms/form-error";

const loginSchema = z.object({
  email: z.string().trim().email("กรุณาระบุอีเมลให้ถูกต้อง"),
  password: z.string().min(1, "กรุณาระบุรหัสผ่าน"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm({ admin = false }: { admin?: boolean }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const next = searchParams.get("next") || (admin ? "/admin" : "/member/dashboard");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = handleSubmit(async (values) => {
    setIsSubmitting(true);
    setServerError("");

    const response = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    if (!response?.ok) {
      setServerError(response?.error || "เข้าสู่ระบบไม่สำเร็จ");
      setIsSubmitting(false);
      return;
    }

    router.push(next);
    router.refresh();
  });

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div>
        <label className="label-base">อีเมล</label>
        <Input type="email" placeholder="name@example.com" {...register("email")} />
        <FormError message={errors.email?.message} />
      </div>
      <div>
        <label className="label-base">รหัสผ่าน</label>
        <Input type="password" placeholder="••••••••" {...register("password")} />
        <FormError message={errors.password?.message} />
      </div>
      <FormError message={serverError} />
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
      </Button>
    </form>
  );
}
