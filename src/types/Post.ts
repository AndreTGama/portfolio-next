export type PostContentBlock =
  | { type: "paragraph"; text: string }
  | {
      type: "code_tabs";
      tabs: { label: string; language: string; code: string }[];
    };

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  thumbnail: string | null;
  author: string | null;
  category: string | null;
  publishedAt: string;
  tags: string[];
  content: PostContentBlock[];
};

export type PostItemProps = {
  post: Post;
};
