import { useFormatter, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { PostItemProps } from "@/types/Post";

export default function PostItem({ post }: PostItemProps) {
  const t = useTranslations("blog");
  const format = useFormatter();

  return (
    <article className="grid grid-cols-1 gap-4 border-b border-foreground/15 py-10 md:grid-cols-[1fr_2fr] md:gap-16">
      <div className="space-y-2 text-sm italic text-foreground/70">
        <p>
          {post.category ? `${post.category}${post.author ? " · " : ""}` : ""}
          {post.author ? t("by", { author: post.author }) : ""}
        </p>
        <time dateTime={post.publishedAt} className="block">
          {format.dateTime(new Date(post.publishedAt), { dateStyle: "long" })}
        </time>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-bold leading-tight md:text-3xl">
          <Link href={`/blog/${post.slug}`} className="underline-offset-4 hover:underline">
            {post.title}
          </Link>
        </h3>

        <p className="max-w-2xl leading-7 text-foreground/70">{post.excerpt}</p>

        <ul className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="border border-foreground/40 px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wider"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
