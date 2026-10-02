export type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  thumbnail: string;
  author: string;
  category: string;
  publishedAt: string;
  tags: string[];
  content: string[];
};

export type PostItemProps = {
  post: Post;
};
