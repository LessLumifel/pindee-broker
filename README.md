# Lumifel Broker MVP

เว็บแอป MVP สำหรับโบรกเกอร์ประกันภัยภาษาไทย ภายใต้แบรนด์สมมติ "Lumifel Broker" โดยออกแบบให้รองรับงานขายประกัน, ขอใบเสนอราคา, สมัครสมาชิกนายหน้า, แจ้งชำระเงิน, แจ้งเคลม, บทความ, และหลังบ้านแอดมินในโปรเจกต์เดียว

## Project Overview

- Public website ภาษาไทยพร้อมหน้า product catalog หลายหมวด
- ฟอร์มขอใบเสนอราคารถยนต์แบบหลายขั้นตอน พร้อมบันทึกลงฐานข้อมูล
- ฟอร์มสมัครสมาชิกนายหน้า พร้อมแนบเอกสารและสถานะอนุมัติ
- ฟอร์มแจ้งชำระเงิน พร้อมอัปโหลดสลิป
- ฟอร์มเคลมรถและแบบฟอร์มติดต่อ
- ระบบบทความและหน้า article detail
- Admin dashboard สำหรับจัดการ quotes, payments, claims, members, contacts, products, articles, settings
- Member area สำหรับ dashboard, profile, quote history, media, training, postal tracking, contact
- Authentication และ role-based access สำหรับ `admin`, `super_admin`, `member`

## Tech Stack

- Next.js 16 App Router
- React 19 + TypeScript
- Tailwind CSS 4
- Prisma ORM
- NextAuth Credentials Authentication
- React Hook Form + Zod
- SQLite สำหรับ local development
- Local private file storage adapter ที่สลับไป S3/R2 ภายหลังได้

## Architecture Notes

- โค้ดฝั่ง UI อยู่ใน `src/app`, `src/components`
- โค้ด validation, auth, Prisma, query helpers และ utility อยู่ใน `src/lib`
- API routes สำหรับฟอร์มหลักอยู่ใน `src/app/api`
- admin mutations ใช้ server actions ใน `src/app/actions/admin.ts`
- private uploads เก็บไว้ใน `storage/private`
- middleware ป้องกัน route ฝั่ง `admin` และ `member`

## Key Modules

- Public pages: หน้าแรก, หมวดประกัน, บทความ, โปรโมชั่น, รีวิว, about, why-us, licenses, privacy, cookie, contact
- Quote flow: `/quote/car`
- Member flows: `/member/register`, `/member/login`
- Payment: `/payment/bank-account`, `/payment/notify`
- Claim: `/claim`, `/claim/car`
- Admin: `/admin/*`
- Member dashboard: `/member/dashboard` และหน้าที่เกี่ยวข้อง

## Setup

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment

คัดลอกค่าจาก `.env.example` ไปยัง `.env`

```bash
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="change-this-to-a-long-random-secret"
AUTH_TRUST_HOST="true"
NEXT_PUBLIC_COMPANY_NAME="Lumifel Broker"
```

หมายเหตุ:

- สำหรับ SQLite, `file:./dev.db` จะถูก resolve จากโฟลเดอร์ `prisma` ทำให้ไฟล์ฐานข้อมูลจริงอยู่ที่ `prisma/dev.db`
- ใน production ควรเปลี่ยนเป็น PostgreSQL พร้อม managed backups และ secret ที่ยาวและสุ่มจริง

### 3. Generate Prisma client

```bash
pnpm db:generate
```

### 4. Apply database schema

```bash
pnpm db:migrate
```

หมายเหตุ:

- ใน environment นี้ `prisma migrate dev` และ `prisma db push` ของ Prisma schema engine มีปัญหา runtime
- โปรเจกต์จึงมี fallback script `scripts/prisma-migrate.ts` ที่ใช้ `prisma migrate diff` + `prisma db execute`
- สคริปต์นี้ใช้ได้กับ local SQLite และทำให้โปรเจกต์รันได้จริงในเครื่องนี้

### 5. Seed sample data

```bash
pnpm db:seed
```

### 6. Start development server

```bash
pnpm dev
```

เปิด [http://localhost:3000](http://localhost:3000)

## Available Commands

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm typecheck
pnpm db:generate
pnpm db:migrate
pnpm db:push
pnpm db:seed
pnpm db:studio
```

## Default Admin Login

- Email: `admin@example.com`
- Password: `ChangeMe123!`

ต้องเปลี่ยนรหัสผ่านนี้ทันทีเมื่อใช้จริง

## Seed Data Included

- Super admin account
- Insurance categories
- Placeholder insurance companies
- Sample insurance products
- Bank accounts แบบข้อมูลสมมติ
- Seed articles ภาษาไทย
- Testimonials
- Garages
- Hospitals
- Site settings

## File Uploads

- เอกสารสมาชิกและสลิปชำระเงินใช้ local adapter ใน `src/lib/upload.ts`
- ไฟล์เก็บไว้ใต้ `storage/private`
- มีการตรวจชนิดไฟล์และขนาดก่อนบันทึก
- การเข้าถึงไฟล์ private ผ่าน route `src/app/api/admin/files/[...filePath]/route.ts`

Production recommendation:

- เปลี่ยนไปใช้ object storage เช่น S3 หรือ Cloudflare R2
- เพิ่ม signed URLs หรือ short-lived access tokens
- เพิ่ม antivirus / file scanning หากรับไฟล์จากผู้ใช้จริง

## Security Notes

- Validation ฝั่ง server ใช้ Zod
- Password จัดเก็บแบบ hash ด้วย `bcryptjs`
- Admin/member routes ถูกป้องกันด้วย NextAuth middleware และ server-side guards
- มี consent logs สำหรับ PDPA
- private uploads ไม่ถูกเสิร์ฟตรงจาก public folder
- มี rate limit แบบ in-memory ขั้นพื้นฐานใน `src/lib/rate-limit.ts`

ข้อจำกัดปัจจุบัน:

- rate limit ยังไม่ distributed-safe และจะหายเมื่อ restart process
- production ควรย้ายไป Redis หรือ edge-compatible store
- ควรมี PDPA/legal review ก่อนใช้งานจริง

## Testing And Quality Checks

คำสั่งที่ใช้ตรวจในเครื่องนี้:

```bash
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm lint
pnpm typecheck
pnpm build
```

สถานะล่าสุด:

- `pnpm db:generate` ผ่าน
- `pnpm db:migrate` ผ่าน
- `pnpm db:seed` ผ่าน
- `pnpm lint` ผ่าน โดยมี warning เดียวจาก React Hook Form watch usage ใน `src/components/forms/quote-form.tsx`
- `pnpm typecheck` ผ่าน
- `pnpm build` ผ่าน

## Important Assumptions

- ใช้ SQLite แทน PostgreSQL เพื่อให้โปรเจกต์รัน locally ได้ทันทีใน environment นี้
- หน้า `/admin/orders` ใช้มุมมองเชิงปฏิบัติการจาก `QuoteRequest` แทนการสร้าง `Order` model แยก
- ฟอร์มสมัครสมาชิกเพิ่ม field รหัสผ่านเพื่อให้รองรับ member login ได้จริง
- `MemberProfile` ถูกขยายด้วย field สำหรับ path ของไฟล์อัปโหลดและ `referrerName`

## Production Next Steps

- เชื่อมต่อ real insurance quotation APIs
- เชื่อมต่อ payment gateway จริง
- เชื่อมต่อ SMS / LINE / email notification service
- ย้าย file storage ไป cloud object storage
- เปลี่ยนฐานข้อมูลเป็น PostgreSQL
- เพิ่ม audit trails เชิงลึกและ admin activity alerts
- เพิ่ม pagination/filter/search ที่ซับซ้อนขึ้นในทุกตารางหลังบ้าน
- เพิ่ม automated tests สำหรับ critical flows
- ทำ PDPA / legal / security review ก่อน deploy จริง

## Project Structure

```text
prisma/                  Prisma schema and seed
scripts/                 Environment-specific utilities
src/app/                 App Router pages, layouts, API routes, server actions
src/components/          Reusable UI, forms, layout components
src/lib/                 Auth, Prisma, validation, uploads, queries, utilities
src/types/               Type augmentations
storage/private/         Development-only uploaded files
```
