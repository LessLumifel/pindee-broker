"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormError } from "@/components/forms/form-error";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { quoteRequestSchema } from "@/lib/validations";

const quoteClientSchema = quoteRequestSchema
  .omit({ consentPdpa: true })
  .extend({
    consentPdpa: z.boolean(),
  })
  .refine((value) => value.consentPdpa, {
    path: ["consentPdpa"],
    message: "กรุณายอมรับการเก็บข้อมูลตาม PDPA",
  });

type QuoteFormValues = z.input<typeof quoteClientSchema>;
type QuoteFormKey = keyof QuoteFormValues;

const stepFields: QuoteFormKey[][] = [
  [
    "insuranceType",
    "repairType",
    "needCompulsoryInsurance",
    "needRoadTaxRenewal",
  ],
  [
    "carYear",
    "carBrand",
    "carModel",
    "carSubModel",
    "licensePlate",
    "licenseProvince",
    "usageType",
    "hasDashcam",
    "hasFloodCoverage",
  ],
  [
    "fullName",
    "phone",
    "lineId",
    "email",
    "age",
    "province",
    "preferredContactMethod",
    "consentPdpa",
  ],
];

export function QuoteForm() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(0);
  const [serverError, setServerError] = useState("");
  const [referenceNo, setReferenceNo] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const defaultValues = useMemo<QuoteFormValues>(
    () => ({
      insuranceType:
        (searchParams.get("insuranceType") as QuoteFormValues["insuranceType"]) || "type1",
      repairType: "garage",
      needCompulsoryInsurance: false,
      needRoadTaxRenewal: false,
      carYear: "",
      carBrand: searchParams.get("carBrand") || "",
      carModel: searchParams.get("carModel") || "",
      carSubModel: "",
      licensePlate: "",
      licenseProvince: "",
      usageType: "ใช้ส่วนบุคคล",
      hasDashcam: false,
      hasFloodCoverage: false,
      fullName: "",
      phone: searchParams.get("phone") || "",
      lineId: "",
      email: "",
      age: 30,
      province: "กรุงเทพมหานคร",
      preferredContactMethod: "phone",
      consentPdpa: false,
    }),
    [searchParams]
  );

  const {
    control,
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteClientSchema),
    defaultValues,
  });

  const values = useWatch({ control });

  const onNext = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) {
      setStep((value) => value + 1);
    }
  };

  const onSubmit = handleSubmit(async (payload) => {
    setServerError("");
    setIsSubmitting(true);

    const response = await fetch("/api/quotes/car", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (!response.ok) {
      setServerError(result.message || "ไม่สามารถส่งคำขอได้");
      setIsSubmitting(false);
      return;
    }

    setReferenceNo(result.referenceNo);
    setStep(3);
    setIsSubmitting(false);
  });

  if (referenceNo) {
    return (
      <div className="card-base">
        <p className="text-sm font-semibold text-primary">ส่งคำขอเรียบร้อยแล้ว</p>
        <h2 className="mt-3 text-2xl font-semibold text-foreground">
          เลขอ้างอิง {referenceNo}
        </h2>
        <p className="mt-4 text-sm leading-7 text-muted">
          ทีมงานจะติดต่อกลับตามช่องทางที่คุณเลือกเพื่อเสนอแผนและติดตามสถานะต่อไป
        </p>
      </div>
    );
  }

  return (
    <form className="card-base space-y-6" onSubmit={onSubmit}>
      <div className="grid gap-2 sm:grid-cols-4">
        {["เลือกแผน", "ข้อมูลรถ", "ข้อมูลผู้ติดต่อ", "สรุป"].map((label, index) => (
          <div
            key={label}
            className={`rounded-2xl px-4 py-3 text-sm font-medium ${
              step === index
                ? "bg-primary text-white"
                : "bg-surface-muted text-muted"
            }`}
          >
            {index + 1}. {label}
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="label-base">ประเภทประกัน</label>
            <Select {...register("insuranceType")}>
              <option value="type1">ชั้น 1</option>
              <option value="type2plus">2+</option>
              <option value="type3plus">3+</option>
              <option value="type3">ชั้น 3</option>
              <option value="ev">EV</option>
            </Select>
            <FormError message={errors.insuranceType?.message} />
          </div>
          <div>
            <label className="label-base">ประเภทการซ่อม</label>
            <Select {...register("repairType")}>
              <option value="garage">ซ่อมอู่</option>
              <option value="dealer">ซ่อมห้าง</option>
              <option value="either">เปรียบเทียบทั้งสองแบบ</option>
            </Select>
            <FormError message={errors.repairType?.message} />
          </div>
          <label className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
            <Checkbox {...register("needCompulsoryInsurance")} />
            ต้องการรวม พ.ร.บ.
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
            <Checkbox {...register("needRoadTaxRenewal")} />
            ต้องการบริการต่อภาษีรถ
          </label>
        </div>
      )}

      {step === 1 && (
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="label-base">ปีรถ</label>
            <Input {...register("carYear")} />
            <FormError message={errors.carYear?.message} />
          </div>
          <div>
            <label className="label-base">ยี่ห้อรถ</label>
            <Input {...register("carBrand")} />
            <FormError message={errors.carBrand?.message} />
          </div>
          <div>
            <label className="label-base">รุ่นรถ</label>
            <Input {...register("carModel")} />
            <FormError message={errors.carModel?.message} />
          </div>
          <div>
            <label className="label-base">รุ่นย่อย</label>
            <Input {...register("carSubModel")} />
          </div>
          <div>
            <label className="label-base">ทะเบียนรถ</label>
            <Input {...register("licensePlate")} />
          </div>
          <div>
            <label className="label-base">จังหวัดป้ายทะเบียน</label>
            <Input {...register("licenseProvince")} />
          </div>
          <div className="md:col-span-2">
            <label className="label-base">ลักษณะการใช้งาน</label>
            <Input {...register("usageType")} />
            <FormError message={errors.usageType?.message} />
          </div>
          <label className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
            <Checkbox {...register("hasDashcam")} />
            ติดกล้องหน้ารถ
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
            <Checkbox {...register("hasFloodCoverage")} />
            ต้องการดูแผนที่รวมความเสี่ยงน้ำท่วม
          </label>
        </div>
      )}

      {step === 2 && (
        <div className="grid gap-5 md:grid-cols-2">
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
            <label className="label-base">LINE ID</label>
            <Input {...register("lineId")} />
          </div>
          <div>
            <label className="label-base">อีเมล</label>
            <Input type="email" {...register("email")} />
            <FormError message={errors.email?.message} />
          </div>
          <div>
            <label className="label-base">อายุ</label>
            <Input type="number" {...register("age", { valueAsNumber: true })} />
            <FormError message={errors.age?.message} />
          </div>
          <div>
            <label className="label-base">จังหวัด</label>
            <Input {...register("province")} />
            <FormError message={errors.province?.message} />
          </div>
          <div className="md:col-span-2">
            <label className="label-base">ช่องทางติดต่อที่สะดวก</label>
            <Select {...register("preferredContactMethod")}>
              <option value="phone">โทรศัพท์</option>
              <option value="line">LINE</option>
              <option value="email">อีเมล</option>
            </Select>
            <FormError message={errors.preferredContactMethod?.message} />
          </div>
          <label className="md:col-span-2 flex items-start gap-3 rounded-2xl border border-border bg-surface-muted px-4 py-3 text-sm">
            <Checkbox {...register("consentPdpa")} />
            ยินยอมให้บริษัทเก็บและใช้ข้อมูลเพื่อการเสนอราคา ติดต่อกลับ และติดตามผลตามนโยบายความเป็นส่วนตัว
          </label>
          <FormError message={errors.consentPdpa?.message} />
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 rounded-2xl border border-border bg-surface-muted p-5">
          <h3 className="text-xl font-semibold text-foreground">ตรวจสอบข้อมูลก่อนส่ง</h3>
          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <p><span className="font-semibold">ประเภทประกัน:</span> {values.insuranceType}</p>
            <p><span className="font-semibold">การซ่อม:</span> {values.repairType}</p>
            <p><span className="font-semibold">รถ:</span> {values.carBrand} {values.carModel} ปี {values.carYear}</p>
            <p><span className="font-semibold">ผู้ติดต่อ:</span> {values.fullName}</p>
            <p><span className="font-semibold">โทร:</span> {values.phone}</p>
            <p><span className="font-semibold">จังหวัด:</span> {values.province}</p>
          </div>
          <FormError message={serverError} />
        </div>
      )}

      <div className="flex flex-wrap justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => setStep((value) => Math.max(0, value - 1))}
          disabled={step === 0 || isSubmitting}
        >
          ย้อนกลับ
        </Button>

        {step < 3 ? (
          <Button type="button" onClick={onNext}>
            ถัดไป
          </Button>
        ) : (
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "กำลังส่งคำขอ..." : "ยืนยันส่งคำขอ"}
          </Button>
        )}
      </div>
    </form>
  );
}
