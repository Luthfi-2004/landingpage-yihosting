export const SERVICE_DURATION_DAYS = 30;
export const RENEWAL_WARNING_DAYS = 5;
export const GRACE_PERIOD_DAYS = 5;

const DAY_MS = 24 * 60 * 60 * 1000;

export type ServiceLifecycleStatus =
  | "ACTIVE"
  | "EXPIRING_SOON"
  | "GRACE_PERIOD"
  | "SUSPENDED";

export type ServiceExpiryTone = "active" | "warning" | "grace" | "suspended";

export interface ServiceLifecycleInfo {
  status: ServiceLifecycleStatus;
  tone: ServiceExpiryTone;
  remainingDays: number;
  overdueDays: number;
  graceDaysLeft: number;
  graceEndsAt: Date;
  label: string;
}

export function addServiceDays(
  baseDate: Date,
  days: number = SERVICE_DURATION_DAYS
): Date {
  return new Date(baseDate.getTime() + days * DAY_MS);
}

export function resolveEffectiveServiceExpiry(order: {
  paymentStatus: string;
  paidAt: Date | null;
  serviceExpiresAt: Date | null;
}): Date | null {
  if (order.paymentStatus !== "PAID") {
    return null;
  }
  if (order.serviceExpiresAt) {
    return order.serviceExpiresAt;
  }
  if (order.paidAt) {
    return addServiceDays(order.paidAt, SERVICE_DURATION_DAYS);
  }
  return null;
}

export function getServiceRemainingDays(
  expiry: Date,
  reference: Date = new Date()
): number {
  return Math.ceil((expiry.getTime() - reference.getTime()) / DAY_MS);
}

export function getServiceLifecycleInfo(
  expiry: Date | null,
  reference: Date = new Date()
): ServiceLifecycleInfo | null {
  if (!expiry) {
    return null;
  }

  const diffMs = expiry.getTime() - reference.getTime();
  const graceEndsAt = addServiceDays(expiry, GRACE_PERIOD_DAYS);

  if (diffMs >= 0) {
    const remainingDays = Math.max(0, Math.ceil(diffMs / DAY_MS));
    if (remainingDays > RENEWAL_WARNING_DAYS) {
      return {
        status: "ACTIVE",
        tone: "active",
        remainingDays,
        overdueDays: 0,
        graceDaysLeft: GRACE_PERIOD_DAYS,
        graceEndsAt,
        label: `Aktif ${remainingDays} hari`,
      };
    }

    return {
      status: "EXPIRING_SOON",
      tone: "warning",
      remainingDays,
      overdueDays: 0,
      graceDaysLeft: GRACE_PERIOD_DAYS,
      graceEndsAt,
      label:
        remainingDays === 0
          ? "Berakhir hari ini"
          : `Sisa ${remainingDays} hari`,
    };
  }

  const overdueDays = Math.max(1, Math.ceil(-diffMs / DAY_MS));
  const graceDiffMs = graceEndsAt.getTime() - reference.getTime();

  if (graceDiffMs >= 0) {
    const graceDaysLeft = Math.max(1, Math.ceil(graceDiffMs / DAY_MS));
    return {
      status: "GRACE_PERIOD",
      tone: "grace",
      remainingDays: -overdueDays,
      overdueDays,
      graceDaysLeft,
      graceEndsAt,
      label: `Masa Tenggang (${graceDaysLeft} hari lagi)`,
    };
  }

  return {
    status: "SUSPENDED",
    tone: "suspended",
    remainingDays: -overdueDays,
    overdueDays,
    graceDaysLeft: 0,
    graceEndsAt,
    label: "Dinonaktifkan (Suspended)",
  };
}

export function getJakartaStartOfDay(reference: Date = new Date()): Date {
  const dateKey = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(reference);
  return new Date(`${dateKey}T00:00:00+07:00`);
}
