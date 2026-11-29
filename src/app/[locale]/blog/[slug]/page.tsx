import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { isLanguage } from "@/i18n/constants";
import { getPostBySlug } from "@/services/posts";

type BlogPostPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLanguage(locale)) {
    return {};
  }

  const post = await getPostBySlug(slug, locale);

  if (!post) {
    return {};
  }

  return {
    title: `${post.title} | André Gama`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { locale, slug } = await params;
  if (!isLanguage(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const post = await getPostBySlug(slug, locale);

  if (!post) {
    notFound();
  }

  const t = await getTranslations("blog");
  const format = await getFormatter();

  return (
    <main className="py-8">
      <Link
        href="/#blog"
        className="text-sm font-bold uppercase tracking-wider underline-offset-4 hover:underline"
      >
        ← {t("backToBlog")}
      </Link>

      <article className="mt-6 space-y-8">
        <header className="space-y-4">
          <p className="text-sm italic text-foreground/70">
            {post.category ? `${post.category} · ` : ""}
            {post.author ? `${t("by", { author: post.author })} · ` : ""}
            <time dateTime={post.publishedAt}>
              {format.dateTime(new Date(post.publishedAt), { dateStyle: "long" })}
            </time>
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{post.title}</h1>

          <p className="text-lg leading-8 text-foreground/70 md:text-xl">{post.excerpt}</p>
        </header>

        {post.thumbnail ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={post.thumbnail}
              alt=""
              fill
              priority
              unoptimized
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="space-y-6 text-lg leading-8">
          {post.content.map((block, index) => {
            if (block.type === "paragraph") {
              return <p key={`${index}-${block.text}`}>{block.text}</p>;
            }

            return (
              <div key={`${index}-${block.type}`} className="space-y-4">
                {block.tabs.map((tab) => (
                  <section key={`${tab.label}-${tab.language}`} className="space-y-2">
                    <h2 className="text-sm font-semibold text-foreground/70">
                      {tab.label} · {tab.language}
                    </h2>
                    <pre className="overflow-x-auto rounded-lg bg-foreground/5 p-4 text-sm leading-6">
                      <code>{tab.code}</code>
                    </pre>
                  </section>
                ))}
              </div>
            );
          })}
        </div>

        <ul className="flex flex-wrap gap-2 border-t border-foreground/15 pt-6">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="border border-foreground/40 px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wider"
            >
              {tag}
            </li>
          ))}
        </ul>
      </article>
    </main>
  );
}
