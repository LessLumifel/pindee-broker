"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

type QuickQuoteValues = {
  insuranceType: string;
  carBrand: string;
  carModel: string;
  phone: string;
};

export function QuickQuoteForm() {
  const router = useRouter();
  const { register, handleSubmit } = useForm<QuickQuoteValues>({
    defaultValues: {
      insuranceType: "type1",
    },
  });

  return (
    <form
      className="grid gap-4 rounded-[2rem] bg-white/90 p-5 shadow-[0_18px_50px_-35px_rgba(8,44,35,0.45)] sm:grid-cols-2 xl:grid-cols-5"
      onSubmit={handleSubmit((values) => {
        const params = new URLSearchParams(values);
        router.push(`/quote/car?${params.toString()}`);
      })}
    >
      <div>
        <label className="label-base">ประเภทประกัน</label>
        <Select {...register("insuranceType")}>
          <option value="type1">ชั้น 1</option>
          <option value="type2plus">2+</option>
          <option value="type3plus">3+</option>
          <option value="type3">ชั้น 3</option>
          <option value="ev">EV</option>
        </Select>
      </div>
      <div>
        <label className="label-base">ยี่ห้อรถ</label>
        <Input placeholder="Toyota" {...register("carBrand")} />
      </div>
      <div>
        <label className="label-base">รุ่นรถ</label>
        <Input placeholder="Yaris Ativ" {...register("carModel")} />
      </div>
      <div>
        <label className="label-base">เบอร์โทรศัพท์</label>
        <Input placeholder="08x-xxx-xxxx" {...register("phone")} />
      </div>
      <div className="flex items-end">
        <Button type="submit" className="w-full">
          เริ่มเช็คเบี้ย
        </Button>
      </div>
    </form>
  );
}
