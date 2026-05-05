import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import {
  articlesSeed,
  bankAccountsSeed,
  garagesSeed,
  hospitalsSeed,
  insuranceCategoriesSeed,
  insuranceCompaniesSeed,
  insuranceProductsSeed,
  settingsSeed,
  testimonialsSeed,
} from "../src/lib/seed-data";
import { serializeList } from "../src/lib/utils";

const prisma = new PrismaClient();

async function main() {
  const adminPasswordHash = await hash("ChangeMe123!", 12);

  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {
      name: "Lumifel Admin",
      passwordHash: adminPasswordHash,
      role: "super_admin",
      status: "active",
    },
    create: {
      name: "Lumifel Admin",
      email: "admin@example.com",
      phone: "0800000000",
      passwordHash: adminPasswordHash,
      role: "super_admin",
      status: "active",
    },
  });

  const categoryMap = new Map<string, string>();
  for (const category of insuranceCategoriesSeed) {
    const record = await prisma.insuranceCategory.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
    categoryMap.set(category.slug, record.id);
  }

  const companyMap = new Map<string, string>();
  for (const company of insuranceCompaniesSeed) {
    const record = await prisma.insuranceCompany.upsert({
      where: { name: company.name },
      update: company,
      create: company,
    });
    companyMap.set(company.name, record.id);
  }

  for (const product of insuranceProductsSeed) {
    await prisma.insuranceProduct.upsert({
      where: { slug: product.slug },
      update: {
        categoryId: categoryMap.get(product.categorySlug)!,
        companyId: product.companyName ? companyMap.get(product.companyName) : null,
        title: product.title,
        excerpt: product.excerpt,
        description: product.description,
        coverageDetails: serializeList(product.coverageDetails),
        eligibility: serializeList(product.eligibility),
        requiredDocuments: serializeList(product.requiredDocuments),
        exclusions: serializeList(product.exclusions),
        startingPrice: product.startingPrice,
        isFeatured: product.isFeatured ?? false,
        status: "published",
      },
      create: {
        categoryId: categoryMap.get(product.categorySlug)!,
        companyId: product.companyName ? companyMap.get(product.companyName) : null,
        slug: product.slug,
        title: product.title,
        excerpt: product.excerpt,
        description: product.description,
        coverageDetails: serializeList(product.coverageDetails),
        eligibility: serializeList(product.eligibility),
        requiredDocuments: serializeList(product.requiredDocuments),
        exclusions: serializeList(product.exclusions),
        startingPrice: product.startingPrice,
        isFeatured: product.isFeatured ?? false,
        status: "published",
      },
    });
  }

  for (const article of articlesSeed) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {
        ...article,
        publishedAt: article.publishedAt ? new Date(article.publishedAt) : null,
      },
      create: {
        ...article,
        publishedAt: article.publishedAt ? new Date(article.publishedAt) : null,
      },
    });
  }

  await prisma.testimonial.deleteMany();
  await prisma.testimonial.createMany({ data: testimonialsSeed as never });

  for (const account of bankAccountsSeed) {
    await prisma.bankAccount.upsert({
      where: { accountNo: account.accountNo },
      update: account,
      create: account,
    });
  }

  await prisma.garage.deleteMany();
  await prisma.garage.createMany({ data: garagesSeed as never });

  await prisma.hospital.deleteMany();
  await prisma.hospital.createMany({ data: hospitalsSeed as never });

  for (const setting of settingsSeed) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: setting,
      create: setting,
    });
  }

  console.info("Seed completed", {
    adminEmail: "admin@example.com",
    adminPassword: "ChangeMe123!",
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
