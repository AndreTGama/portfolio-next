import { useTranslations } from "next-intl";

import Divider from "@/components/ui/Divider/Divider";
import WhiteButton from "@/components/ui/Button/WhiteButton";

export default function Projects() {
  const t = useTranslations("projects");

  return (
    <section id="projects">
      <Divider>
        <div className="flex justify-between">
          <span>{t("title")}</span>
          <WhiteButton
            href="/resume.pdf"
            variant="secondary"
          >
            {t("buttons.viewProjects")}
          </WhiteButton>
        </div>
      </Divider>
    </section>
  );
}