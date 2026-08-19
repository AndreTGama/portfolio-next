import Link from "next/link";

import { ButtonProps } from "@/types/Button";

export default function Button({
  href,
  children,
}: ButtonProps) {
  
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 border border-white px-8 py-4 text-sm font-bold uppercase tracking-wider text-foreground transition-colors light-button"
    >
      {children}

      <span aria-hidden>↗</span>
    </Link>
  );
}