import { ContactTopic, InsuranceType, PreferredContactMethod, RepairType } from "@prisma/client";
import { z } from "zod";

const emailSchema = z
  .string()
  .trim()
  .email("กรุณาระบุอีเมลให้ถูกต้อง")
  .optional()
  .or(z.literal(""));

export const quoteRequestSchema = z.object({
  insuranceType: z.nativeEnum(InsuranceType, { error: "กรุณาเลือกประเภทประกัน" }),
  repairType: z.nativeEnum(RepairType, { error: "กรุณาเลือกประเภทการซ่อม" }),
  needCompulsoryInsurance: z.boolean().default(false),
  needRoadTaxRenewal: z.boolean().default(false),
  carYear: z.string().trim().min(4, "กรุณาระบุปีรถ"),
  carBrand: z.string().trim().min(1, "กรุณาระบุยี่ห้อรถ"),
  carModel: z.string().trim().min(1, "กรุณาระบุรุ่นรถ"),
  carSubModel: z.string().trim().optional().or(z.literal("")),
  licensePlate: z.string().trim().optional().or(z.literal("")),
  licenseProvince: z.string().trim().optional().or(z.literal("")),
  usageType: z.string().trim().min(1, "กรุณาระบุการใช้งานรถ"),
  hasDashcam: z.boolean().default(false),
  hasFloodCoverage: z.boolean().default(false),
  fullName: z.string().trim().min(2, "กรุณาระบุชื่อผู้ติดต่อ"),
  phone: z
    .string()
    .trim()
    .min(9, "กรุณาระบุเบอร์โทรศัพท์")
    .max(20, "เบอร์โทรศัพท์ยาวเกินไป"),
  lineId: z.string().trim().optional().or(z.literal("")),
  email: emailSchema,
  age: z
    .number({ error: "กรุณาระบุอายุ" })
    .int("อายุต้องเป็นตัวเลขจำนวนเต็ม")
    .min(18, "อายุต้องไม่น้อยกว่า 18 ปี")
    .max(90, "อายุต้องไม่เกิน 90 ปี"),
  province: z.string().trim().min(1, "กรุณาระบุจังหวัด"),
  preferredContactMethod: z.nativeEnum(PreferredContactMethod, { error: "กรุณาเลือกช่องทางติดต่อ" }),
  consentPdpa: z.literal(true, { error: "กรุณายอมรับการเก็บข้อมูลตาม PDPA" }),
});

export const memberRegistrationServerSchema = z.object({
  referrerCode: z.string().trim().optional().or(z.literal("")),
  referrerName: z.string().trim().optional().or(z.literal("")),
  fullName: z.string().trim().min(2, "กรุณาระบุชื่อ-นามสกุล"),
  nationalId: z.string().trim().length(13, "เลขบัตรประชาชนต้องมี 13 หลัก"),
  phone: z.string().trim().min(9, "กรุณาระบุเบอร์โทรศัพท์"),
  email: z.string().trim().email("กรุณาระบุอีเมลให้ถูกต้อง"),
  password: z
    .string()
    .min(8, "รหัสผ่านต้องอย่างน้อย 8 ตัวอักษร")
    .regex(/[A-Z]/, "รหัสผ่านต้องมีตัวพิมพ์ใหญ่อย่างน้อย 1 ตัว")
    .regex(/[a-z]/, "รหัสผ่านต้องมีตัวพิมพ์เล็กอย่างน้อย 1 ตัว")
    .regex(/[0-9]/, "รหัสผ่านต้องมีตัวเลขอย่างน้อย 1 ตัว"),
  occupation: z.string().trim().min(2, "กรุณาระบุอาชีพ"),
  birthDate: z.string().trim().min(1, "กรุณาระบุวันเกิด"),
  address: z.string().trim().min(5, "กรุณาระบุที่อยู่"),
  province: z.string().trim().min(1, "กรุณาระบุจังหวัด"),
  district: z.string().trim().min(1, "กรุณาระบุเขต/อำเภอ"),
  subDistrict: z.string().trim().min(1, "กรุณาระบุตำบล/แขวง"),
  postalCode: z.string().trim().length(5, "รหัสไปรษณีย์ต้องมี 5 หลัก"),
  brokerLicenseNo: z.string().trim().optional().or(z.literal("")),
  brokerLicenseExpiryDate: z.string().trim().optional().or(z.literal("")),
  bankName: z.string().trim().min(1, "กรุณาระบุธนาคาร"),
  bankAccountNo: z.string().trim().min(6, "กรุณาระบุเลขที่บัญชี"),
  bankAccountName: z.string().trim().min(2, "กรุณาระบุชื่อบัญชี"),
  beneficiaryName: z.string().trim().min(2, "กรุณาระบุชื่อผู้รับผลประโยชน์"),
  beneficiaryRelation: z.string().trim().min(2, "กรุณาระบุความสัมพันธ์"),
  acceptTerms: z.literal(true, { error: "กรุณายอมรับเงื่อนไขการสมัคร" }),
  consentPdpa: z.literal(true, { error: "กรุณายอมรับการเก็บข้อมูลตาม PDPA" }),
});

export const paymentNotificationServerSchema = z.object({
  payerName: z.string().trim().min(2, "กรุณาระบุชื่อผู้โอน"),
  phone: z.string().trim().min(9, "กรุณาระบุเบอร์โทรศัพท์"),
  quoteReference: z.string().trim().min(4, "กรุณาระบุเลขอ้างอิงใบเสนอราคา"),
  bankName: z.string().trim().min(2, "กรุณาระบุธนาคารต้นทาง"),
  transferredAmount: z.number({ error: "กรุณาระบุยอดโอน" }).positive("ยอดโอนต้องมากกว่า 0"),
  transferredAt: z.string().trim().min(1, "กรุณาระบุวันและเวลาโอน"),
  note: z.string().trim().optional().or(z.literal("")),
});

export const claimRequestServerSchema = z.object({
  policyNo: z.string().trim().min(4, "กรุณาระบุเลขกรมธรรม์"),
  licensePlate: z.string().trim().min(2, "กรุณาระบุทะเบียนรถ"),
  fullName: z.string().trim().min(2, "กรุณาระบุชื่อผู้แจ้ง"),
  phone: z.string().trim().min(9, "กรุณาระบุเบอร์โทรศัพท์"),
  accidentDateTime: z.string().trim().min(1, "กรุณาระบุวันและเวลาเกิดเหตุ"),
  accidentLocation: z.string().trim().min(4, "กรุณาระบุสถานที่เกิดเหตุ"),
  hasCounterparty: z.boolean().default(false),
  hasInjury: z.boolean().default(false),
  description: z.string().trim().min(10, "กรุณาอธิบายเหตุการณ์อย่างน้อย 10 ตัวอักษร"),
  gpsLocation: z.string().trim().optional().or(z.literal("")),
});

export const contactMessageSchema = z.object({
  topic: z.nativeEnum(ContactTopic, { error: "กรุณาเลือกหัวข้อ" }),
  fullName: z.string().trim().min(2, "กรุณาระบุชื่อผู้ติดต่อ"),
  phone: z.string().trim().min(9, "กรุณาระบุเบอร์โทรศัพท์"),
  email: emailSchema,
  message: z.string().trim().min(10, "กรุณาระบุรายละเอียดอย่างน้อย 10 ตัวอักษร"),
  consentPdpa: z.literal(true, { error: "กรุณายอมรับการเก็บข้อมูลตาม PDPA" }),
});

export const productFormSchema = z.object({
  id: z.string().trim().optional().or(z.literal("")),
  categoryId: z.string().trim().min(1, "กรุณาเลือกหมวดหมู่"),
  companyId: z.string().trim().optional().or(z.literal("")),
  title: z.string().trim().min(2, "กรุณาระบุชื่อสินค้า"),
  slug: z.string().trim().min(2, "กรุณาระบุ slug"),
  excerpt: z.string().trim().min(10, "กรุณาระบุคำอธิบายสั้น"),
  description: z.string().trim().min(20, "กรุณาระบุรายละเอียดสินค้า"),
  coverageDetails: z.string().trim().min(5, "กรุณาระบุความคุ้มครอง"),
  eligibility: z.string().trim().min(5, "กรุณาระบุคุณสมบัติผู้สมัคร"),
  requiredDocuments: z.string().trim().min(5, "กรุณาระบุเอกสารที่ใช้"),
  exclusions: z.string().trim().min(5, "กรุณาระบุข้อยกเว้นสำคัญ"),
  startingPrice: z.string().trim().min(2, "กรุณาระบุราคาเริ่มต้น"),
  isFeatured: z.boolean().default(false),
  status: z.enum(["draft", "published", "archived"]),
});

export const articleFormSchema = z.object({
  id: z.string().trim().optional().or(z.literal("")),
  title: z.string().trim().min(2, "กรุณาระบุชื่อบทความ"),
  slug: z.string().trim().min(2, "กรุณาระบุ slug"),
  excerpt: z.string().trim().min(10, "กรุณาระบุบทคัดย่อ"),
  content: z.string().trim().min(50, "กรุณาระบุเนื้อหาอย่างน้อย 50 ตัวอักษร"),
  category: z.string().trim().min(2, "กรุณาระบุหมวดบทความ"),
  coverImageUrl: z.string().trim().optional().or(z.literal("")),
  status: z.enum(["draft", "published", "archived"]),
  publishedAt: z.string().trim().optional().or(z.literal("")),
  seoTitle: z.string().trim().optional().or(z.literal("")),
  seoDescription: z.string().trim().optional().or(z.literal("")),
});

export const settingsFormSchema = z.object({
  companyName: z.string().trim().min(2, "กรุณาระบุชื่อบริษัท"),
  phone: z.string().trim().min(9, "กรุณาระบุเบอร์โทรศัพท์"),
  email: z.string().trim().email("กรุณาระบุอีเมลให้ถูกต้อง"),
  lineId: z.string().trim().min(2, "กรุณาระบุ LINE ID"),
  address: z.string().trim().min(4, "กรุณาระบุที่อยู่"),
  facebook: z.string().trim().url("กรุณาระบุลิงก์ Facebook ที่ถูกต้อง").optional().or(z.literal("")),
  lineUrl: z.string().trim().url("กรุณาระบุลิงก์ LINE ที่ถูกต้อง").optional().or(z.literal("")),
  website: z.string().trim().url("กรุณาระบุเว็บไซต์ที่ถูกต้อง").optional().or(z.literal("")),
});

export const bankAccountFormSchema = z.object({
  id: z.string().trim().optional().or(z.literal("")),
  bankName: z.string().trim().min(2, "กรุณาระบุชื่อธนาคาร"),
  accountName: z.string().trim().min(2, "กรุณาระบุชื่อบัญชี"),
  accountNo: z.string().trim().min(6, "กรุณาระบุเลขที่บัญชี"),
  branch: z.string().trim().optional().or(z.literal("")),
  sortOrder: z.number().int().min(0),
  isActive: z.boolean().default(true),
});
