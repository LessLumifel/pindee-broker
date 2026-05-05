import { Badge } from "@/components/ui/badge";

const toneMap: Record<string, "default" | "success" | "warning" | "danger" | "info"> = {
  new: "warning",
  contacted: "info",
  quoted: "info",
  waiting_payment: "warning",
  paid: "success",
  policy_issued: "success",
  cancelled: "danger",
  pending: "warning",
  verified: "success",
  rejected: "danger",
  reviewing: "info",
  in_progress: "info",
  completed: "success",
  read: "info",
  replied: "success",
  closed: "default",
  approved: "success",
  suspended: "danger",
};

export function StatusBadge({ value }: { value: string }) {
  return <Badge tone={toneMap[value] ?? "default"}>{value}</Badge>;
}
