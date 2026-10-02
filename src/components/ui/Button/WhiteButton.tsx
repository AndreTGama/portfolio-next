import Link from "next/link";

import { ButtonProps } from "@/types/Button";

export default function WhiteButton({
  href,
  children,
  target,
  rel,
}: ButtonProps) {
  
  return (
    <Link
      href={href}
      className="light-button inline-flex items-center gap-2 border px-8 py-4 text-sm font-bold uppercase tracking-wider transition-colors"
      target={target}
      rel={rel}
    >
      {children}
    </Link>
  );
}