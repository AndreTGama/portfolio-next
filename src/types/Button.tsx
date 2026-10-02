export type ButtonProps = {
  href: string;
  children: React.ReactNode;
  target?: string;
  rel?: string;
  variant?: "primary" | "secondary" | "dark";
};