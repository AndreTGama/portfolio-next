"use client";

import { useTranslations } from "next-intl";
import type { FormEvent } from "react";

import { buttonClassName } from "@/components/ui/Button/Button";
import Divider from "@/components/ui/Divider/Divider";

const fieldClasses =
  "w-full border border-foreground/30 bg-transparent px-4 py-3 text-base outline-none transition-colors placeholder:text-foreground/40 focus:border-foreground";

const labelClasses = "text-sm font-bold uppercase tracking-wider";

export default function Contact() {
  const t = useTranslations("contact");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: integrar envio do formulário
  }

  return (
    <section id="contact">
      <Divider>{t("title")}</Divider>

      <div className="grid grid-cols-1 gap-12 py-12 md:grid-cols-[2fr_3fr] md:gap-16 lg:gap-20">
        <div className="space-y-4 text-center md:text-left">
          <h3 className="text-3xl font-bold leading-tight md:text-4xl">{t("headline")}</h3>
          <p className="text-lg leading-8 text-foreground/70">{t("description")}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <label className="flex flex-col gap-2">
              <span className={labelClasses}>{t("form.name")}</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder={t("form.namePlaceholder")}
                className={fieldClasses}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className={labelClasses}>{t("form.email")}</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder={t("form.emailPlaceholder")}
                className={fieldClasses}
              />
            </label>
          </div>

          <label className="flex flex-col gap-2">
            <span className={labelClasses}>{t("form.subject")}</span>
            <input
              type="text"
              name="subject"
              placeholder={t("form.subjectPlaceholder")}
              className={fieldClasses}
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className={labelClasses}>{t("form.message")}</span>
            <textarea
              name="message"
              rows={6}
              required
              placeholder={t("form.messagePlaceholder")}
              className={`${fieldClasses} resize-y`}
            />
          </label>

          <button type="submit" className={buttonClassName("dark", "cursor-pointer")}>
            {t("form.submit")}
            <span aria-hidden>↗</span>
          </button>
        </form>
      </div>
    </section>
  );
}
