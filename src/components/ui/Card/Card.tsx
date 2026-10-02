"use client";

import { ExternalLink, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { CardProps } from "@/types/CardProps";
import Image from "next/image";

import cardImage1 from "@/assets/img/cards/1.jpg";
import cardImage2 from "@/assets/img/cards/2.jpg";
import cardImage3 from "@/assets/img/cards/3.jpg";
import cardImage4 from "@/assets/img/cards/4.jpg";
import cardImage5 from "@/assets/img/cards/5.jpg";
import cardImage6 from "@/assets/img/cards/6.jpg";
import cardImage7 from "@/assets/img/cards/7.jpg";

const cardImages = [
  cardImage1,
  cardImage2,
  cardImage3,
  cardImage4,
  cardImage5,
  cardImage6,
  cardImage7,
];

export default function Card({ repository }: CardProps) {
  const t = useTranslations("projects");
  const [imageIndex, setImageIndex] = useState<number | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setImageIndex(Math.floor(Math.random() * cardImages.length));
  }, []);

  return (
    <article className="flex h-[420px] min-w-0 flex-[0_0_82%] snap-start flex-col overflow-hidden rounded-lg bg-foreground/[0.04] sm:h-[440px] sm:flex-[0_0_44%] lg:flex-[0_0_30%]">
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden">
        {imageIndex !== null && (
          <Image
            src={cardImages[imageIndex]}
            alt=""
            fill
            sizes="(max-width: 640px) 82vw, (max-width: 1024px) 44vw, 30vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="flex min-h-0 flex-1 flex-col p-5">
        <a
          href={repository.html_url}
          target="_blank"
          rel="noreferrer"
          className="group flex items-start justify-between gap-3"
        >
          <h3 className="line-clamp-2 break-words text-lg font-bold group-hover:underline">
            {repository.name}
          </h3>
          <ExternalLink
            className="mt-1 shrink-0"
            size={16}
            aria-hidden="true"
          />
        </a>

        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-foreground/70">
          {repository.description || t("noDescription")}
        </p>

        <div className="mt-5 flex items-center justify-between pt-3 text-xs text-foreground/70">
          <span>{repository.language || t("noLanguage")}</span>
          <span className="inline-flex items-center gap-1">
            <Star size={14} aria-hidden="true" />
            {repository.stargazers_count}
          </span>
        </div>
      </div>
    </article>
  );
}
