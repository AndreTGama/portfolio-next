import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getPostBySlug, getPosts } from "@/services/posts";

type BlogPostPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getPosts().map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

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
  setRequestLocale(locale);

  const post = getPostBySlug(slug);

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
            {post.category} · {t("by", { author: post.author })} ·{" "}
            <time dateTime={post.publishedAt}>
              {format.dateTime(new Date(`${post.publishedAt}T00:00:00`), { dateStyle: "long" })}
            </time>
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{post.title}</h1>

          <p className="text-lg leading-8 text-foreground/70 md:text-xl">{post.excerpt}</p>
        </header>

        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={post.thumbnail}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        <div className="space-y-6 text-lg leading-8">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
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
