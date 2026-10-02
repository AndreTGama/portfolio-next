import Button from "@/components/ui/Button/Button";
import DarkButton from "@/components/ui/Button/DarkButton";
import { useTranslations } from "next-intl";

export default function HeroActions() {
    const t = useTranslations("home");
    return (
        <div className="mt-10 flex flex-wrap gap-4 mb-8">
            <DarkButton
                href="#projects"
            >
                {t("hero.viewProjects")}
                <span aria-hidden>↗</span>
            </DarkButton>

            <Button
                href="/resume.pdf"
                variant="secondary"
            >
                {t("hero.downloadResume")}
                <span aria-hidden>↗</span>
            </Button>
        </div>
    );
}