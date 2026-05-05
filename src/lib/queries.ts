import type { BankAccount, ContactMessage, User } from "@prisma/client";
import { ContentStatus, DirectoryStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  articlesSeed,
  bankAccountsSeed,
  garagesSeed,
  hospitalsSeed,
  insuranceCompaniesSeed,
  insuranceProductsSeed,
  productSeedMap,
  settingsSeed,
  testimonialsSeed,
} from "@/lib/seed-data";
import { DEFAULT_COMPANY_SETTINGS } from "@/lib/site-content";
import { safeJsonParse, splitTextLines } from "@/lib/utils";

async function withFallback<T>(query: () => Promise<T>, fallback: T) {
  try {
    return await query();
  } catch (error) {
    console.error("Database fallback engaged", error);
    return fallback;
  }
}

export async function getSiteSettings() {
  return withFallback(
    async () => {
      const settings = await prisma.setting.findMany();
      const settingMap = Object.fromEntries(settings.map((item) => [item.key, item.value]));
      const socialLinks = safeJsonParse(settingMap.socialLinks ?? "{}", {
        facebook: DEFAULT_COMPANY_SETTINGS.facebookUrl,
        line: `https://line.me/R/ti/p/${DEFAULT_COMPANY_SETTINGS.lineId}`,
        website: DEFAULT_COMPANY_SETTINGS.websiteUrl,
      });

      return {
        companyName: settingMap.companyName || DEFAULT_COMPANY_SETTINGS.companyName,
        phone: settingMap.phone || DEFAULT_COMPANY_SETTINGS.phone,
        email: settingMap.email || DEFAULT_COMPANY_SETTINGS.email,
        lineId: settingMap.lineId || DEFAULT_COMPANY_SETTINGS.lineId,
        address: settingMap.address || DEFAULT_COMPANY_SETTINGS.address,
        socialLinks,
      };
    },
    {
      ...DEFAULT_COMPANY_SETTINGS,
      socialLinks: {
        facebook: DEFAULT_COMPANY_SETTINGS.facebookUrl,
        line: `https://line.me/R/ti/p/${DEFAULT_COMPANY_SETTINGS.lineId}`,
        website: DEFAULT_COMPANY_SETTINGS.websiteUrl,
      },
    }
  );
}

export async function getFeaturedProducts() {
  return withFallback<any>(
    async () =>
      prisma.insuranceProduct.findMany({
        where: { status: ContentStatus.published, isFeatured: true },
        orderBy: { updatedAt: "desc" },
        include: { category: true, company: true },
      }),
    insuranceProductsSeed.filter((product) => product.isFeatured).map(mapSeedProduct) as any
  );
}

export async function getPublishedProducts() {
  return withFallback<any>(
    async () =>
      prisma.insuranceProduct.findMany({
        where: { status: ContentStatus.published },
        orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
        include: { category: true, company: true },
      }),
    insuranceProductsSeed.map(mapSeedProduct) as any
  );
}

export async function getProductBySlug(slug: string) {
  return withFallback<any>(
    async () =>
      prisma.insuranceProduct.findUnique({
        where: { slug },
        include: { category: true, company: true },
      }),
    mapSeedProduct(productSeedMap[slug]) as any
  );
}

export async function getLatestArticles(limit = 3) {
  return withFallback<any>(
    async () =>
      prisma.article.findMany({
        where: { status: ContentStatus.published },
        orderBy: { publishedAt: "desc" },
        take: limit,
      }),
    articlesSeed.slice(0, limit) as any
  );
}

export async function getAllArticles() {
  return withFallback<any>(
    async () =>
      prisma.article.findMany({
        where: { status: ContentStatus.published },
        orderBy: { publishedAt: "desc" },
      }),
    [...articlesSeed] as any
  );
}

export async function getArticleBySlug(slug: string) {
  return withFallback<any>(
    async () =>
      prisma.article.findUnique({
        where: { slug },
      }),
    (articlesSeed.find((article) => article.slug === slug) ?? null) as any
  );
}

export async function getTestimonials() {
  return withFallback<any>(
    async () =>
      prisma.testimonial.findMany({
        where: { status: DirectoryStatus.active },
        orderBy: { createdAt: "desc" },
      }),
    [...testimonialsSeed] as any
  );
}

export async function getGarages(search?: string) {
  return withFallback<any>(
    async () =>
      prisma.garage.findMany({
        where: {
          status: DirectoryStatus.active,
          ...(search
            ? {
                OR: [
                  { name: { contains: search } },
                  { province: { contains: search } },
                  { district: { contains: search } },
                ],
              }
            : {}),
        },
        orderBy: [{ province: "asc" }, { name: "asc" }],
      }),
    garagesSeed.filter((garage) => {
      if (!search) return true;
      const pattern = search.toLowerCase();
      return (
        garage.name.toLowerCase().includes(pattern) ||
        garage.province.toLowerCase().includes(pattern) ||
        garage.district.toLowerCase().includes(pattern)
      );
    }) as any
  );
}

export async function getHospitals(search?: string) {
  return withFallback<any>(
    async () =>
      prisma.hospital.findMany({
        where: {
          status: DirectoryStatus.active,
          ...(search
            ? {
                OR: [
                  { name: { contains: search } },
                  { province: { contains: search } },
                  { district: { contains: search } },
                ],
              }
            : {}),
        },
        orderBy: [{ province: "asc" }, { name: "asc" }],
      }),
    hospitalsSeed.filter((hospital) => {
      if (!search) return true;
      const pattern = search.toLowerCase();
      return (
        hospital.name.toLowerCase().includes(pattern) ||
        hospital.province.toLowerCase().includes(pattern) ||
        hospital.district.toLowerCase().includes(pattern)
      );
    }) as any
  );
}

export async function getPartnerCompanies() {
  return withFallback<any>(
    async () =>
      prisma.insuranceCompany.findMany({
        where: { status: DirectoryStatus.active },
        orderBy: { name: "asc" },
      }),
    [...insuranceCompaniesSeed] as any
  );
}

export async function getBankAccounts() {
  return withFallback(
    async () =>
      prisma.bankAccount.findMany({
        where: { isActive: true },
        orderBy: [{ sortOrder: "asc" }, { bankName: "asc" }],
      }),
    [...bankAccountsSeed] as unknown as BankAccount[]
  );
}

export async function getAdminDashboardStats() {
  return withFallback(
    async () => {
      const [
        totalQuoteRequests,
        pendingPayments,
        pendingClaims,
        pendingMembers,
        latestContacts,
      ] = await Promise.all([
        prisma.quoteRequest.count(),
        prisma.paymentNotification.count({ where: { status: "pending" } }),
        prisma.claimRequest.count({ where: { status: "new" } }),
        prisma.memberProfile.count({ where: { status: "pending" } }),
        prisma.contactMessage.findMany({
          take: 5,
          orderBy: { createdAt: "desc" },
        }),
      ]);

      return {
        totalQuoteRequests,
        pendingPayments,
        pendingClaims,
        pendingMembers,
        latestContacts,
      };
    },
    {
      totalQuoteRequests: 0,
      pendingPayments: 0,
      pendingClaims: 0,
      pendingMembers: 0,
      latestContacts: [] as ContactMessage[],
    }
  );
}

export async function getMemberDashboard(userId: string, email?: string | null) {
  return withFallback(
    async () => {
      const [profile, quotes] = await Promise.all([
        prisma.memberProfile.findUnique({
          where: { userId },
          include: { user: true },
        }),
        prisma.quoteRequest.findMany({
          where: {
            OR: [{ submittedById: userId }, ...(email ? [{ email }] : [])],
          },
          include: { vehicle: true },
          orderBy: { createdAt: "desc" },
          take: 10,
        }),
      ]);

      return { profile, quotes };
    },
    {
      profile: null,
      quotes: [],
    }
  );
}

export function getProductContent(slug: string) {
  return productSeedMap[slug] ?? null;
}

export function parseProductList(value: string) {
  return splitTextLines(value);
}

function mapSeedProduct(product: (typeof insuranceProductsSeed)[number] | undefined) {
  if (!product) {
    return null;
  }

  return {
    id: product.slug,
    slug: product.slug,
    title: product.title,
    excerpt: product.excerpt,
    description: product.description,
    coverageDetails: product.coverageDetails.join("\n"),
    eligibility: product.eligibility.join("\n"),
    requiredDocuments: product.requiredDocuments.join("\n"),
    exclusions: product.exclusions.join("\n"),
    startingPrice: product.startingPrice,
    isFeatured: product.isFeatured ?? false,
    status: "published",
    category: {
      id: product.categorySlug,
      name: product.categorySlug,
      slug: product.categorySlug,
      description: "",
      sortOrder: 0,
      status: "active",
    },
    company: product.companyName
      ? {
          id: product.companyName,
          name: product.companyName,
          logoUrl: null,
          status: "active",
        }
      : null,
  };
}

export function getFallbackSettingsValue(key: string) {
  return settingsSeed.find((item) => item.key === key)?.value ?? "";
}

export function isAdminUser(user: Pick<User, "role"> | null | undefined) {
  return user?.role === "admin" || user?.role === "super_admin";
}

export function normalizeSearchTerm(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value?.trim() || "";
}
