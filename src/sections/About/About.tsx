import ExperienceTimeline from "@/components/experiences/Experiences";
import Divider from "@/components/ui/Divider/Divider";
import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("about");

  return (
    <section id="about">
      <Divider>{t("title")}</Divider>

      <div className="grid grid-cols-1 gap-12 py-12 md:grid-cols-[2fr_3fr] md:gap-16 lg:gap-20">
        {/* About */}
        <div className="space-y-7">
          <div className="space-y-4">
            <h3 className="max-w-2xl text-xl font-bold leading-tight md:text-2xl">
              {t("headline.title")}
            </h3>

            <p className="max-w-2xl text-lg leading-8 text-gray-700 dark:text-gray-300 md:text-xl">
              {t("headline.content")}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {t("headline.differential.title")}
            </h4>

            <ul className="space-y-4">
              {t
                .raw("headline.differential.content")
                .map((item: string, index: number) => (
                  <li
                    key={index}
                    className="flex gap-3 text-lg leading-8 text-gray-700 dark:text-gray-300 md:text-xl"
                  >
                    <span className="mt-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-500">
                      <svg
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                          d="m5 12 4 4L19 6"
                        />
                      </svg>
                    </span>

                    <span>{item}</span>
                  </li>
                ))}
            </ul>
          </div>

          <div className="border-l-2 border-blue-500/30 pl-4">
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
