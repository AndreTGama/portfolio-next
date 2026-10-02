import type { ComponentProps } from "react";
import type Link from "next/link";

export type ButtonVariant = "dark" | "light";

export type ButtonProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
};
