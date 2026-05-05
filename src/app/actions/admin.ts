"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminUser } from "@/lib/server-auth";
import { createAuditLog } from "@/lib/audit";
import { bankAccountFormSchema, articleFormSchema, productFormSchema, settingsFormSchema } from "@/lib/validations";
import { formDataToBoolean, formDataToNumber, formDataToString } from "@/lib/form-parsers";

function revalidateAdminRoutes() {
  [
    "/admin",
    "/admin/products",
    "/admin/quotes",
    "/admin/orders",
    "/admin/payments",
    "/admin/claims",
    "/admin/members",
    "/admin/articles",
    "/admin/contacts",
    "/admin/settings",
    "/",
    "/articles",
    "/car-insurance",
  ].forEach((path) => revalidatePath(path));
}

function createMemberCode(sequence: number) {
  return `MBR-${String(sequence).padStart(5, "0")}`;
}

export async function updateQuoteStatusAction(formData: FormData) {
  const session = await requireAdminUser();
  const id = formDataToString(formData.get("id"));
  const status = formDataToString(formData.get("status"));
  const note = formDataToString(formData.get("note"));

  await prisma.quoteRequest.update({
    where: { id },
    data: {
      status: status as never,
      note: note || null,
    },
  });

  await createAuditLog({
    actorId: session.user.id,
    action: "quote.status_updated",
    entityType: "QuoteRequest",
    entityId: id,
    metadata: { status, note },
  });

  revalidateAdminRoutes();
}

export async function updatePaymentStatusAction(formData: FormData) {
  const session = await requireAdminUser();
  const id = formDataToString(formData.get("id"));
  const status = formDataToString(formData.get("status"));
  const payment = await prisma.paymentNotification.update({
    where: { id },
    data: {
      status: status as never,
      reviewedAt: new Date(),
      reviewedById: session.user.id,
    },
  });

  if (payment.quoteId && status === "verified") {
    await prisma.quoteRequest.update({
      where: { id: payment.quoteId },
      data: { status: "paid" },
    });
  }

  await createAuditLog({
    actorId: session.user.id,
    action: "payment.status_updated",
    entityType: "PaymentNotification",
    entityId: id,
    metadata: { status },
  });

  revalidateAdminRoutes();
}

export async function updateClaimStatusAction(formData: FormData) {
  const session = await requireAdminUser();
  const id = formDataToString(formData.get("id"));
  const status = formDataToString(formData.get("status"));

  await prisma.claimRequest.update({
    where: { id },
    data: { status: status as never },
  });

  await createAuditLog({
    actorId: session.user.id,
    action: "claim.status_updated",
    entityType: "ClaimRequest",
    entityId: id,
    metadata: { status },
  });

  revalidateAdminRoutes();
}

export async function updateMemberStatusAction(formData: FormData) {
  const session = await requireAdminUser();
  const id = formDataToString(formData.get("id"));
  const status = formDataToString(formData.get("status"));
  const rejectedReason = formDataToString(formData.get("rejectedReason"));

  const member = await prisma.memberProfile.findUnique({
    where: { id },
  });

  if (!member) {
    return;
  }

  let memberCode = member.memberCode;
  if (status === "approved" && !memberCode) {
    const count = await prisma.memberProfile.count({
      where: { memberCode: { not: null } },
    });
    memberCode = createMemberCode(count + 1);
  }

  await prisma.memberProfile.update({
    where: { id },
    data: {
      status: status as never,
      memberCode,
      approvedAt: status === "approved" ? new Date() : null,
      rejectedReason: rejectedReason || null,
    },
  });

  await prisma.user.update({
    where: { id: member.userId },
    data: {
      status:
        status === "approved"
          ? "active"
          : status === "suspended"
            ? "suspended"
            : "disabled",
    },
  });

  await createAuditLog({
    actorId: session.user.id,
    action: "member.status_updated",
    entityType: "MemberProfile",
    entityId: id,
    metadata: { status, rejectedReason, memberCode },
  });

  revalidateAdminRoutes();
}

export async function updateContactStatusAction(formData: FormData) {
  const session = await requireAdminUser();
  const id = formDataToString(formData.get("id"));
  const status = formDataToString(formData.get("status"));

  await prisma.contactMessage.update({
    where: { id },
    data: { status: status as never },
  });

  await createAuditLog({
    actorId: session.user.id,
    action: "contact.status_updated",
    entityType: "ContactMessage",
    entityId: id,
    metadata: { status },
  });

  revalidateAdminRoutes();
}

export async function saveProductAction(formData: FormData) {
  const session = await requireAdminUser();
  const payload = {
    id: formDataToString(formData.get("id")),
    categoryId: formDataToString(formData.get("categoryId")),
    companyId: formDataToString(formData.get("companyId")),
    title: formDataToString(formData.get("title")),
    slug: formDataToString(formData.get("slug")),
    excerpt: formDataToString(formData.get("excerpt")),
    description: formDataToString(formData.get("description")),
    coverageDetails: formDataToString(formData.get("coverageDetails")),
    eligibility: formDataToString(formData.get("eligibility")),
    requiredDocuments: formDataToString(formData.get("requiredDocuments")),
    exclusions: formDataToString(formData.get("exclusions")),
    startingPrice: formDataToString(formData.get("startingPrice")),
    isFeatured: formDataToBoolean(formData.get("isFeatured")),
    status: formDataToString(formData.get("status")),
  };

  const parsed = productFormSchema.parse(payload);
  const data = {
    categoryId: parsed.categoryId,
    companyId: parsed.companyId || null,
    title: parsed.title,
    slug: parsed.slug,
    excerpt: parsed.excerpt,
    description: parsed.description,
    coverageDetails: parsed.coverageDetails,
    eligibility: parsed.eligibility,
    requiredDocuments: parsed.requiredDocuments,
    exclusions: parsed.exclusions,
    startingPrice: parsed.startingPrice,
    isFeatured: parsed.isFeatured,
    status: parsed.status,
  };

  if (parsed.id) {
    await prisma.insuranceProduct.update({
      where: { id: parsed.id },
      data,
    });
  } else {
    await prisma.insuranceProduct.create({ data });
  }

  await createAuditLog({
    actorId: session.user.id,
    action: parsed.id ? "product.updated" : "product.created",
    entityType: "InsuranceProduct",
    entityId: parsed.id || parsed.slug,
    metadata: { slug: parsed.slug, title: parsed.title },
  });

  revalidateAdminRoutes();
}

export async function deleteProductAction(formData: FormData) {
  const session = await requireAdminUser();
  const id = formDataToString(formData.get("id"));

  await prisma.insuranceProduct.delete({ where: { id } });
  await createAuditLog({
    actorId: session.user.id,
    action: "product.deleted",
    entityType: "InsuranceProduct",
    entityId: id,
  });
  revalidateAdminRoutes();
}

export async function saveArticleAction(formData: FormData) {
  const session = await requireAdminUser();
  const payload = {
    id: formDataToString(formData.get("id")),
    title: formDataToString(formData.get("title")),
    slug: formDataToString(formData.get("slug")),
    excerpt: formDataToString(formData.get("excerpt")),
    content: formDataToString(formData.get("content")),
    category: formDataToString(formData.get("category")),
    coverImageUrl: formDataToString(formData.get("coverImageUrl")),
    status: formDataToString(formData.get("status")),
    publishedAt: formDataToString(formData.get("publishedAt")),
    seoTitle: formDataToString(formData.get("seoTitle")),
    seoDescription: formDataToString(formData.get("seoDescription")),
  };

  const parsed = articleFormSchema.parse(payload);
  const data = {
    title: parsed.title,
    slug: parsed.slug,
    excerpt: parsed.excerpt,
    content: parsed.content,
    category: parsed.category,
    coverImageUrl: parsed.coverImageUrl || null,
    status: parsed.status,
    publishedAt: parsed.publishedAt ? new Date(parsed.publishedAt) : null,
    seoTitle: parsed.seoTitle || null,
    seoDescription: parsed.seoDescription || null,
  };

  if (parsed.id) {
    await prisma.article.update({
      where: { id: parsed.id },
      data,
    });
  } else {
    await prisma.article.create({ data });
  }

  await createAuditLog({
    actorId: session.user.id,
    action: parsed.id ? "article.updated" : "article.created",
    entityType: "Article",
    entityId: parsed.id || parsed.slug,
    metadata: { slug: parsed.slug, title: parsed.title },
  });

  revalidateAdminRoutes();
}

export async function deleteArticleAction(formData: FormData) {
  const session = await requireAdminUser();
  const id = formDataToString(formData.get("id"));
  await prisma.article.delete({ where: { id } });
  await createAuditLog({
    actorId: session.user.id,
    action: "article.deleted",
    entityType: "Article",
    entityId: id,
  });
  revalidateAdminRoutes();
}

export async function saveSettingsAction(formData: FormData) {
  const session = await requireAdminUser();
  const payload = {
    companyName: formDataToString(formData.get("companyName")),
    phone: formDataToString(formData.get("phone")),
    email: formDataToString(formData.get("email")),
    lineId: formDataToString(formData.get("lineId")),
    address: formDataToString(formData.get("address")),
    facebook: formDataToString(formData.get("facebook")),
    lineUrl: formDataToString(formData.get("lineUrl")),
    website: formDataToString(formData.get("website")),
  };

  const parsed = settingsFormSchema.parse(payload);
  const socialLinks = JSON.stringify({
    facebook: parsed.facebook,
    line: parsed.lineUrl,
    website: parsed.website,
  });

  await Promise.all([
    prisma.setting.upsert({
      where: { key: "companyName" },
      update: { value: parsed.companyName, type: "text" },
      create: { key: "companyName", value: parsed.companyName, type: "text" },
    }),
    prisma.setting.upsert({
      where: { key: "phone" },
      update: { value: parsed.phone, type: "phone" },
      create: { key: "phone", value: parsed.phone, type: "phone" },
    }),
    prisma.setting.upsert({
      where: { key: "email" },
      update: { value: parsed.email, type: "email" },
      create: { key: "email", value: parsed.email, type: "email" },
    }),
    prisma.setting.upsert({
      where: { key: "lineId" },
      update: { value: parsed.lineId, type: "text" },
      create: { key: "lineId", value: parsed.lineId, type: "text" },
    }),
    prisma.setting.upsert({
      where: { key: "address" },
      update: { value: parsed.address, type: "textarea" },
      create: { key: "address", value: parsed.address, type: "textarea" },
    }),
    prisma.setting.upsert({
      where: { key: "socialLinks" },
      update: { value: socialLinks, type: "json" },
      create: { key: "socialLinks", value: socialLinks, type: "json" },
    }),
  ]);

  await createAuditLog({
    actorId: session.user.id,
    action: "settings.updated",
    entityType: "Setting",
    entityId: "site-settings",
  });

  revalidateAdminRoutes();
}

export async function saveBankAccountAction(formData: FormData) {
  const session = await requireAdminUser();
  const payload = {
    id: formDataToString(formData.get("id")),
    bankName: formDataToString(formData.get("bankName")),
    accountName: formDataToString(formData.get("accountName")),
    accountNo: formDataToString(formData.get("accountNo")),
    branch: formDataToString(formData.get("branch")),
    sortOrder: formDataToNumber(formData.get("sortOrder")),
    isActive: formDataToBoolean(formData.get("isActive")),
  };

  const parsed = bankAccountFormSchema.parse(payload);
  const data = {
    bankName: parsed.bankName,
    accountName: parsed.accountName,
    accountNo: parsed.accountNo,
    branch: parsed.branch || null,
    sortOrder: parsed.sortOrder,
    isActive: parsed.isActive,
  };

  if (parsed.id) {
    await prisma.bankAccount.update({
      where: { id: parsed.id },
      data,
    });
  } else {
    await prisma.bankAccount.create({ data });
  }

  await createAuditLog({
    actorId: session.user.id,
    action: parsed.id ? "bank_account.updated" : "bank_account.created",
    entityType: "BankAccount",
    entityId: parsed.id || parsed.accountNo,
  });

  revalidateAdminRoutes();
}
