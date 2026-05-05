import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "default" | "success" | "warning" | "danger" | "info";
  className?: string;
};

const toneClasses = {
  default: "bg-surface-muted text-foreground",
  success: "bg-primary-soft text-primary-strong",
  warning: "bg-accent-soft text-accent",
  danger: "bg-red-100 text-danger",
  info: "bg-secondary-soft text-secondary",
};

export function Badge({ children, tone = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
