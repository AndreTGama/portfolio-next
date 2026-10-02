import { PaginationProps } from "@/types/Pagination";
import { useTranslations } from "next-intl";

export default function Pagination({  currentPage, pageCount, scrollToPage }: PaginationProps) {
  const t = useTranslations("projects");


  return (
    <div
      className="flex justify-center gap-2 pb-8"
      aria-label={t("pagination")}
    >
      {Array.from({ length: pageCount }, (_, page) => (
        <button
          key={page}
          type="button"
          aria-label={t("goToPage", { page: page + 1 })}
          aria-current={currentPage === page ? "true" : undefined}
          onClick={() => scrollToPage(page)}
          className={`h-2 rounded-full transition-all duration-300 ${
            currentPage === page
              ? "w-6 bg-foreground"
              : "w-2 bg-foreground/30 hover:bg-foreground/60"
          }`}
        />
      ))}
    </div>
  );
}
