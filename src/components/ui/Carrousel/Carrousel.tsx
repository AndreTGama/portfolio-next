"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { useGitHubRepositories } from "@/hooks/useGitHubRepositories";
import Card from "../Card/Card";
import Pagination from "../Pagination/Pagination";

export default function Carrousel() {
  const t = useTranslations("general");

  const { repositories, isLoading, error, retry } =
    useGitHubRepositories("AndreTGama");
  const carouselRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    scrollLeft: number;
  } | null>(null);
  const draggedRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const updateCarousel = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel || carousel.clientWidth === 0) {
      return;
    }

    const pages = Math.max(
      1,
      Math.ceil(carousel.scrollWidth / carousel.clientWidth),
    );
    setPageCount(pages);
    setCurrentPage(
      Math.min(
        pages - 1,
        Math.round(carousel.scrollLeft / carousel.clientWidth),
      ),
    );
  }, []);

  const scrollToPage = useCallback(
    (page: number) => {
      const carousel = carouselRef.current;
      if (!carousel) return;

      const nextPage = page >= pageCount ? 0 : Math.max(0, page);
      carousel.scrollTo({
        left: nextPage * carousel.clientWidth,
        behavior: "smooth",
      });
      setCurrentPage(nextPage);
    },
    [pageCount],
  );

  useEffect(() => {
    if (isPaused || pageCount < 2) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      return;
    }

    const interval = window.setInterval(
      () => scrollToPage(currentPage + 1),
      4000,
    );
    return () => window.clearInterval(interval);
  }, [currentPage, isPaused, pageCount, scrollToPage]);

  useEffect(() => {
    updateCarousel();
    window.addEventListener("resize", updateCarousel);
    return () => window.removeEventListener("resize", updateCarousel);
  }, [repositories.length, updateCarousel]);

  return (
    <div id="carrousel">
      {isLoading && (
        <p className="py-8 text-center text-foreground/70" role="status">
          {t("loading")}
        </p>
      )}

      {error && (
        <div
          className="flex flex-col items-center gap-3 py-8 text-center"
          role="alert"
        >
          <p className="text-foreground/70">{t("error")}</p>
          <button
            type="button"
            className="text-sm font-bold underline underline-offset-4"
            onClick={retry}
          >
            {t("retry")}
          </button>
        </div>
      )}

      {!isLoading && !error && repositories.length === 0 && (
        <p className="py-8 text-center text-foreground/70">
          {t("empty.noProjects")}
        </p>
      )}

      {!isLoading && !error && repositories.length > 0 && (
        <>
          <div
            ref={carouselRef}
            className={`flex ${isDragging ? "snap-none cursor-grabbing" : "snap-x snap-mandatory cursor-grab"} gap-4 overflow-x-auto py-8 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
            onScroll={updateCarousel}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsPaused(false);
              }
            }}
            onPointerDown={(event) => {
              if (event.pointerType !== "mouse" || event.button !== 0) {
                return;
              }

              dragRef.current = {
                pointerId: event.pointerId,
                startX: event.clientX,
                scrollLeft: event.currentTarget.scrollLeft,
              };
              draggedRef.current = false;
              setIsDragging(true);
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              const drag = dragRef.current;
              if (!drag || drag.pointerId !== event.pointerId) {
                return;
              }

              const distance = event.clientX - drag.startX;
              if (Math.abs(distance) > 4) {
                draggedRef.current = true;
              }
              if (draggedRef.current) {
                event.preventDefault();
                event.currentTarget.scrollLeft = drag.scrollLeft - distance;
              }
            }}
            onPointerUp={(event) => {
              if (dragRef.current?.pointerId === event.pointerId) {
                dragRef.current = null;
                setIsDragging(false);
                event.currentTarget.releasePointerCapture(event.pointerId);
                window.setTimeout(() => {
                  draggedRef.current = false;
                }, 0);
              }
            }}
            onPointerCancel={() => {
              dragRef.current = null;
              draggedRef.current = false;
              setIsDragging(false);
            }}
            onClickCapture={(event) => {
              if (draggedRef.current) {
                event.preventDefault();
                event.stopPropagation();
                draggedRef.current = false;
              }
            }}
            aria-label={t("projectsCarousel")}
          >
            {repositories.map((repository) => (
              <Card key={repository.id} repository={repository} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            pageCount={pageCount}
            scrollToPage={scrollToPage}
          />
        </>
      )}
    </div>
  );
}
