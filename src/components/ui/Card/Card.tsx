"use client";

import { ExternalLink, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { CardProps } from "@/types/CardProps";

export default function Card({ repository }: CardProps) {
  const t = useTranslations("projects");
  

  return (
    <article
      key={repository.id}
      className="flex min-h-52 min-w-0 flex-[0_0_82%] snap-start flex-col border border-foreground/20 p-5 sm:flex-[0_0_44%] lg:flex-[0_0_30%]"
    >
      <a
        href={repository.html_url}
        target="_blank"
        rel="noreferrer"
        className="group flex items-start justify-between gap-3"
      >
        <h3 className="break-words text-lg font-bold group-hover:underline">
          {repository.name}
        </h3>
        <ExternalLink className="mt-1 shrink-0" size={16} aria-hidden="true" />
      </a>

      <p className="mt-3 flex-1 text-sm leading-6 text-foreground/70">
        {repository.description || t("noDescription")}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-foreground/15 pt-3 text-xs text-foreground/70">
        <span>{repository.language || t("noLanguage")}</span>
        <span className="inline-flex items-center gap-1">
          <Star size={14} aria-hidden="true" />
          {repository.stargazers_count}
        </span>
      </div>
    </article>
  );
}
