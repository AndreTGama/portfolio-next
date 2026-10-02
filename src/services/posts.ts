import posts from "@/data/posts.json";
import { Post } from "@/types/Post";

// TODO: trocar o mock pelas chamadas da API do blog
export function getPosts(): Post[] {
  return posts as Post[];
}

export function getPostBySlug(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug);
}
