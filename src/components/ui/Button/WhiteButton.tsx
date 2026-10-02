import Link from "next/link";

import { ButtonProps } from "@/types/Button";

export default function WhiteButton({
  href,
  children,
}: ButtonProps) {
  
  return (
    <Link
      href={href}
      className="dark-button inline-flex items-center gap-2 border px-8 py-4 text-sm font-bold uppercase tracking-wider transition-colors"
    >
      {children}
    </Link>
  );
}