import { useTranslations } from "next-intl";

import Divider from "@/components/ui/Divider/Divider";
import PostItem from "@/components/ui/PostItem/PostItem";
import { getPosts } from "@/services/posts";

export default function Blog() {
  const t = useTranslations("blog");
  const latestPosts = getPosts().slice(0, 4);

  return (
    <section id="blog">
      <Divider>
        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between">
          <span>{t("title")}</span>
          <span className="border border-dashed border-foreground/40 px-3 py-1 text-xs tracking-wider text-foreground/70">
            {t("underConstruction")}
          </span>
        </div>
      </Divider>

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
