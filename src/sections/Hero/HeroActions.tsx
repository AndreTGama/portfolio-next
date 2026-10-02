import { useTranslations } from "next-intl";

import Button from "@/components/ui/Button/Button";

export default function HeroActions() {
  const t = useTranslations("home");

  return (
    <div className="mt-10 flex flex-wrap gap-4 mb-8">
      <Button href="#projects" variant="dark">
        {t("hero.viewProjects")}
        <span aria-hidden>↗</span>
      </Button>

      <Button href="/resume.pdf" download>
        {t("hero.downloadResume")}
        <span aria-hidden>↗</span>
      </Button>
    </div>
  );
}
