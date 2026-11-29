import { getLocale, getTranslations } from "next-intl/server";

import Divider from "@/components/ui/Divider/Divider";
import PostItem from "@/components/ui/PostItem/PostItem";
import { isLanguage } from "@/i18n/constants";
import { getPosts } from "@/services/posts";
import type { Post } from "@/types/Post";

export default async function Blog() {
  const t = await getTranslations("blog");
  const locale = await getLocale();
  if (!isLanguage(locale)) {
    throw new Error(`Unsupported blog locale: ${locale}`);
  }

  let latestPosts: Post[];

  try {
    latestPosts = await getPosts(locale);
  } catch (error) {
    console.error("Failed to load blog posts", error);

    return (
      <section id="blog">
        <Divider>{t("title")}</Divider>
        <p className="py-12 text-center text-foreground/70">{t("loadError")}</p>
      </section>
    );
  }

  return (
    <section id="blog">
      <Divider>{t("title")}</Divider>

      {latestPosts.length > 0 ? (
        <div>
          {latestPosts.map((post) => (
            <PostItem key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="py-12 text-center text-foreground/70">{t("empty")}</p>
      )}
    </section>
  );
}
