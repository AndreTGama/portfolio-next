import { useTranslations } from "next-intl";

import Button from "@/components/ui/Button/Button";
import Divider from "@/components/ui/Divider/Divider";
import Carrousel from "@/components/ui/Carrousel/Carrousel";

export default function Projects() {
  const t = useTranslations("projects");

  return (
    <section id="projects">
      <Divider>
        <div className="flex justify-between">
          <span>{t("title")}</span>
          <Button href="https://github.com/AndreTGama" target="_blank" rel="noreferrer">
            {t("buttons.viewProjects")}
          </Button>
        </div>
      </Divider>
      <Carrousel />
    </section>
  );
}
