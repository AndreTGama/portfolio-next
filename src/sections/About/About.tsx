import { Check } from "lucide-react";
import { useTranslations } from "next-intl";

import ExperienceTimeline from "@/components/experiences/Experiences";
import Divider from "@/components/ui/Divider/Divider";

export default function About() {
  const t = useTranslations("about");
  const differentials = t.raw("headline.differential.content") as string[];

  return (
    <section id="about">
      <Divider>{t("title")}</Divider>

      <div className="grid grid-cols-1 gap-12 py-12 md:grid-cols-[2fr_3fr] md:gap-16 lg:gap-20">
        <div className="flex flex-col items-center text-center space-y-7 md:items-start md:text-left">
          
          <div className="space-y-4">
            <h3 className="max-w-2xl text-xl font-bold leading-tight md:text-2xl">
              {t("headline.title")}
            </h3>

            <p className="max-w-2xl text-lg leading-8 text-gray-700 dark:text-gray-300 md:text-xl">
              {t("headline.content")}
            </p>
          </div>

          <div className="w-full space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {t("headline.differential.title")}
            </h4>

            <ul className="space-y-4">
              {differentials.map((item) => (
                <li
                  key={item}
                  className="flex flex-col items-center gap-3 text-lg leading-8 text-gray-700 dark:text-gray-300 md:flex-row md:items-start md:text-xl"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>

                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t-2 border-blue-500/30 pt-4 md:border-t-0 md:border-l-2 md:pl-4 md:pt-0">
            <p className="max-w-2xl text-base leading-7 text-gray-600 dark:text-gray-400 md:text-lg">
              {t("headline.differential.footer")}
            </p>
          </div>
        </div>

        <ExperienceTimeline />
      </div>
    </section>
  );
}