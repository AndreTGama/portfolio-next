import { useTranslations } from "next-intl";

import Button from "@/components/ui/Button/Button";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 py-24 text-center">
      <span className="text-8xl font-bold leading-none md:text-9xl">404</span>

      <h1 className="text-2xl font-bold uppercase tracking-[0.2em] md:text-3xl">
        {t("title")}
      </h1>

      <p className="max-w-xl text-lg leading-8 text-foreground/70">{t("description")}</p>

      <Button href="/" variant="dark">
        {t("backHome")}
        <span aria-hidden>↗</span>
      </Button>
    </main>
  );
}
