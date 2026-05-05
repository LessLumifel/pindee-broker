import { prisma } from "@/lib/prisma";

export async function createAuditLog(params: {
  actorId?: string | null;
  action: string;
  entityType: string;
  entityId: string;
  metadata?: Record<string, unknown>;
}) {
  return prisma.auditLog.create({
    data: {
      actorId: params.actorId ?? null,
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      metadata: params.metadata ? JSON.stringify(params.metadata) : null,
    },
  });
}

export async function createConsentLog(params: {
  subjectType: string;
  subjectId: string;
  consentType: string;
  accepted: boolean;
  ipAddress?: string | null;
  userAgent?: string | null;
}) {
  return prisma.consentLog.create({
    data: {
      subjectType: params.subjectType,
      subjectId: params.subjectId,
      consentType: params.consentType,
      accepted: params.accepted,
      ipAddress: params.ipAddress ?? null,
      userAgent: params.userAgent ?? null,
    },
  });
}
