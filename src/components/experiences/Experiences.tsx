import { Experience } from "@/interfaces/Experiences";
import { useTranslations } from "next-intl";

export default function ExperienceTimeline() {
  const experiences = useTranslations("experiences");
  const contentList: Experience[] = experiences.raw("content");

  const renderIcon = (type: Experience["type"]) => {
    if (type === "education") {
      return (
        <svg
          className="h-6 w-6 text-blue-900 dark:text-blue-950" 
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 14l9-5-9-5-9 5 9 5z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 14l6.16-3.422A12.083 12.083 0 0121 12.05v4.95M3 12.05v4.95M12 14v7"
          />
        </svg>
      );
    }

    return (
      <svg
        className="h-6 w-6 text-blue-900 dark:text-blue-950"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    );
  };

  return (
    <div>
      {/* Borda lateral ativada apenas do breakpoint md para cima */}
      <ol className="relative border-s-0 border-gray-300 dark:border-gray-700 md:border-s">
        {contentList.map((experience: Experience, index: number) => (
          <li
            key={experience.year}
            className={`flex flex-col items-center text-center md:block md:text-left ${
              index !== contentList.length - 1 ? "mb-10" : ""
            } md:ms-8`}
          >
            {/* Ícone: relativo no mobile (muda a ordem no fluxo) e absoluto à esquerda no desktop */}
            <span className="static mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-blue-300 ring-8 ring-blue-500 md:absolute md:-start-5 md:mb-0">
              {renderIcon(experience.type)}
            </span>

            <time className="inline-block rounded-md border border-blue-200 bg-blue-50 px-2 py-1 text-xs font-bold text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
              {experience.year}
            </time>

            <h3 className="mt-3 text-lg font-bold text-gray-900 dark:text-white md:text-xl">
              {experience.title}
            </h3>

            <p className="mt-2 mb-4 max-w-xl leading-7 text-gray-600 dark:text-gray-400">
              {experience.description}
            </p>

            <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              {experience.technologies}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}