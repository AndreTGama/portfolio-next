import Link from "next/link";

import { ButtonProps, ButtonVariant } from "@/types/Button";

const baseClasses =
  "inline-flex items-center gap-2 border px-8 py-4 text-sm font-bold uppercase tracking-wider transition-colors";

const variantClasses: Record<ButtonVariant, string> = {
  dark: "dark-button",
  light: "light-button",
};

export function buttonClassName(variant: ButtonVariant = "light", className = "") {
  return `${baseClasses} ${variantClasses[variant]} ${className}`.trim();
}

export default function Button({
  variant = "light",
  className = "",
  ...props
}: ButtonProps) {
  return <Link className={buttonClassName(variant, className)} {...props} />;
}
