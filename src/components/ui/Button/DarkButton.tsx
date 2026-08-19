import Link from "next/link";

import { ButtonProps } from "@/types/Button";

export default function DarkButton({
  href,
  children,
}: ButtonProps) {
  
  return (
    <Link
      href={href}
      className={`dark-button inline-flex items-center gap-2 px-8 py-4 text-sm font-bold uppercase tracking-wider transition-colors border border-white text-foreground hover:bg-transparent`}
    >
      {children}

      <span aria-hidden>↗</span>
    </Link>
  );
}