export const DEFAULT_COMPANY_SETTINGS = {
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME || "Lumifel Broker Co., Ltd.",
  phone: "02-000-0000",
  email: "contact@example.com",
  lineId: "@lumifelbroker",
  address: "Bangkok, Thailand",
  facebookUrl: "https://example.com/facebook",
  websiteUrl: "https://example.com",
};

export const HOME_PROCESS_STEPS = [
  { step: "01", title: "กรอกข้อมูล", description: "แจ้งประเภทรถ ข้อมูลผู้ขับ และความคุ้มครองที่ต้องการในไม่กี่นาที" },
  { step: "02", title: "รับข้อเสนอ", description: "ทีมโบรกเกอร์คัดแผนที่เหมาะกับงบประมาณและรูปแบบการใช้งานของคุณ" },
  { step: "03", title: "ชำระเงิน", description: "ยืนยันการชำระผ่านแบบฟอร์มแจ้งโอนและตรวจสอบสถานะได้ในระบบ" },
  { step: "04", title: "รับกรมธรรม์", description: "เมื่อชำระครบถ้วนจะออกกรมธรรม์และส่งเอกสารตามช่องทางที่เลือก" },
];

export const WHY_US_POINTS = [
  {
    title: "ทีมโบรกเกอร์ที่ตอบไว",
    description: "มี workflow สำหรับติดตามใบเสนอราคา ชำระเงิน และการออกกรมธรรม์แบบเป็นระบบ",
  },
  {
    title: "ออกแบบเพื่อคนไทย",
    description: "แบบฟอร์มและข้อความใช้งานเป็นภาษาไทย พร้อมคำอธิบายที่เข้าใจง่ายสำหรับลูกค้าและนายหน้า",
  },
  {
    title: "ต่อยอดสู่ระบบจริงได้",
    description: "แยก service สำหรับ auth, upload, validation และ Prisma schema เพื่อขยายสู่ cloud storage หรือ API ภายนอกได้ต่อ",
  },
];

export const NAV_ITEMS = [
  {
    label: "ประกันรถยนต์",
    href: "/car-insurance",
    children: [
      { label: "ชั้น 1", href: "/car-insurance/type-1" },
      { label: "2+", href: "/car-insurance/type-2-plus" },
      { label: "3+", href: "/car-insurance/type-3-plus" },
      { label: "ชั้น 3", href: "/car-insurance/type-3" },
      { label: "รถ EV", href: "/car-insurance/ev" },
      { label: "รถจักรยานยนต์", href: "/car-insurance/motorcycle" },
      { label: "รถตู้", href: "/car-insurance/van" },
      { label: "แท็กซี่", href: "/car-insurance/taxi" },
      { label: "รถบรรทุก", href: "/car-insurance/truck" },
    ],
  },
  {
    label: "ประกันอื่น ๆ",
    href: "/health-insurance",
    children: [
      { label: "พ.ร.บ.", href: "/compulsory-insurance" },
      { label: "ต่อภาษีรถ", href: "/road-tax-renewal" },
      { label: "สุขภาพ", href: "/health-insurance" },
      { label: "อุบัติเหตุ", href: "/accident-insurance" },
      { label: "บ้าน", href: "/home-insurance" },
      { label: "เดินทาง", href: "/travel-insurance" },
      { label: "ชีวิต", href: "/life-insurance" },
    ],
  },
  {
    label: "บริการลูกค้า",
    href: "/claim",
    children: [
      { label: "แจ้งเคลมรถ", href: "/claim/car" },
      { label: "บัญชีรับชำระ", href: "/payment/bank-account" },
      { label: "แจ้งชำระเงิน", href: "/payment/notify" },
      { label: "อู่ในเครือ", href: "/garages" },
      { label: "โรงพยาบาล", href: "/hospitals" },
    ],
  },
  {
    label: "บทความ",
    href: "/articles",
  },
  {
    label: "สมัครสมาชิกนายหน้า",
    href: "/member/register",
  },
];

export const CONTACT_TOPIC_OPTIONS = [
  { value: "new_policy", label: "ซื้อประกันใหม่" },
  { value: "renewal", label: "ต่อประกัน" },
  { value: "claim", label: "เคลม" },
  { value: "payment", label: "แจ้งชำระเงิน" },
  { value: "policy_document", label: "เอกสารกรมธรรม์" },
  { value: "broker_registration", label: "สมัครนายหน้า" },
  { value: "website_issue", label: "ปัญหาใช้งานเว็บ" },
  { value: "other", label: "อื่น ๆ" },
];

export const MEMBER_MEDIA_LIBRARY = [
  {
    title: "ชุดภาพโปรโมตประกันรถยนต์",
    description: "ใช้สำหรับโพสต์โซเชียลหรือส่งต่อให้ลูกค้าที่ต้องการเปรียบเทียบเบี้ยเบื้องต้น",
  },
  {
    title: "คู่มือการเก็บข้อมูลลูกค้า",
    description: "เช็กลิสต์ข้อมูลที่ควรมีเมื่อรับงานต่ออายุหรือแจ้งเคลม เพื่อให้ปิดงานได้เร็วขึ้น",
  },
  {
    title: "สคริปต์ตอบลูกค้าเบื้องต้น",
    description: "แนวทางการตอบคำถามเรื่องความคุ้มครอง เงื่อนไขการซ่อม และการส่งเอกสาร",
  },
];

export const MEMBER_TRAINING_ITEMS = [
  {
    title: "พื้นฐานประกันรถยนต์สำหรับนายหน้าใหม่",
    duration: "25 นาที",
    level: "เริ่มต้น",
  },
  {
    title: "การคัดกรองความต้องการลูกค้าก่อนเสนอราคา",
    duration: "18 นาที",
    level: "กลาง",
  },
  {
    title: "Workflow การติดตามชำระเงินและออกกรมธรรม์",
    duration: "15 นาที",
    level: "กลาง",
  },
];

export const LICENSE_ITEMS = [
  "ระบบนี้เป็นต้นแบบสำหรับธุรกิจโบรกเกอร์ประกันภัยและต้องผ่านการตรวจสอบด้านกฎหมาย/PDPA ก่อนใช้งานจริง",
  "ข้อความบนหน้าใบอนุญาตใช้เป็น placeholder เพื่อเตรียมพื้นที่สำหรับเอกสารประกอบบริษัทและเลขใบอนุญาตจริง",
  "บริษัทควรกำหนดผู้รับผิดชอบการเก็บรักษาเอกสารลูกค้าและบันทึกการให้ความยินยอมอย่างเป็นทางการ",
];
