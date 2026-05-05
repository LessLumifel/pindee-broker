import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-strong focus-visible:ring-primary/30",
  secondary:
    "bg-secondary text-white hover:bg-secondary/90 focus-visible:ring-secondary/30",
  outline:
    "border border-border bg-white text-foreground hover:border-primary hover:text-primary focus-visible:ring-primary/20",
  ghost:
    "bg-transparent text-foreground hover:bg-surface-muted focus-visible:ring-primary/20",
  danger:
    "bg-danger text-white hover:bg-danger/90 focus-visible:ring-danger/20",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl font-semibold shadow-sm outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
