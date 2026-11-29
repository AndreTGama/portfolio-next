import type { Language } from "@/i18n/constants";
import type { Post, PostContentBlock } from "@/types/Post";

type JsonObject = Record<string, unknown>;
type ApiCategory = JsonObject & { name: string };
type ApiAuthor = JsonObject & { name: string };

function isJsonObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isApiCategory(value: unknown): value is ApiCategory {
  return isJsonObject(value) && typeof value.name === "string";
}

function isApiAuthor(value: unknown): value is ApiAuthor {
  return isJsonObject(value) && typeof value.name === "string";
}

function requireString(value: unknown, field: string): string {
  if (typeof value !== "string") {
    throw new Error(`The blog API returned an invalid "${field}" field`);
  }

  return value;
}

function parseContent(value: unknown): PostContentBlock[] {
  if (typeof value === "string") {
    return value ? [{ type: "paragraph", text: value }] : [];
  }

  if (!Array.isArray(value)) {
    throw new Error('The blog API returned an invalid "content" field');
  }

  return value.map((block): PostContentBlock => {
    if (!isJsonObject(block)) {
      throw new Error('The blog API returned an invalid content block');
    }

    if (block.type === "paragraph" && typeof block.text === "string") {
      return { type: "paragraph", text: block.text };
    }

    if (block.type === "code_tabs" && Array.isArray(block.tabs)) {
      const tabs = block.tabs.map((tab) => {
        if (
          !isJsonObject(tab) ||
          typeof tab.label !== "string" ||
          typeof tab.language !== "string" ||
          typeof tab.code !== "string"
        ) {
          throw new Error('The blog API returned an invalid "code_tabs" block');
        }

        return { label: tab.label, language: tab.language, code: tab.code };
      });

      return { type: "code_tabs", tabs };
    }

    throw new Error('The blog API returned an unsupported content block');
  });
}

function parsePost(value: unknown): Post {
  if (!isJsonObject(value)) {
    throw new Error("The blog API returned an invalid post");
  }

  const categories = value.categories;
  if (!Array.isArray(categories) || !categories.every(isApiCategory)) {
    throw new Error('The blog API returned an invalid "categories" field');
  }

  const author = value.author;
  if (author !== null && !isApiAuthor(author)) {
    throw new Error('The blog API returned an invalid "author" field');
  }

  const thumbnail = value.cover_image;
  if (thumbnail !== null && typeof thumbnail !== "string") {
    throw new Error('The blog API returned an invalid "cover_image" field');
  }

  const publishedAt = requireString(value.published_at, "published_at");
  if (Number.isNaN(Date.parse(publishedAt))) {
    throw new Error('The blog API returned an invalid "published_at" date');
  }

  const categoryNames = categories.map((category) => category.name);

  return {
    id: requireString(value.id, "id"),
    slug: requireString(value.slug, "slug"),
    title: requireString(value.title, "title"),
    excerpt: requireString(value.excerpt, "excerpt"),
    thumbnail,
    author: author === null ? null : author.name,
    category: categoryNames[0] ?? null,
    publishedAt,
    tags: categoryNames,
    content: parseContent(value.content),
  };
}

function getApiBaseUrl(): URL {
  const baseUrl = process.env.BLOG_API_BASE_URL ?? "http://localhost:8000/api/v1";

  try {
    return new URL(`${baseUrl.replace(/\/+$/, "")}/`);
  } catch (cause) {
    throw new Error("BLOG_API_BASE_URL must be a valid absolute URL", { cause });
  }
}

async function requestApi(path: string): Promise<unknown | undefined> {
  const url = new URL(path, getApiBaseUrl());
  let response: Response;

  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
  } catch (cause) {
    throw new Error("Could not connect to the blog API", { cause });
  }

  if (!response.ok) {
    if (response.status === 404) {
      return undefined;
    }

    throw new Error(`The blog API returned HTTP ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (!isJsonObject(payload) || typeof payload.error !== "boolean" || !("data" in payload)) {
    throw new Error("The blog API returned an invalid response");
  }

  if (payload.error) {
    const message = typeof payload.message === "string" ? payload.message : "Unknown API error";
    throw new Error(`The blog API reported an error: ${message}`);
  }

  return payload.data;
}

export async function getPosts(locale: Language): Promise<Post[]> {
  const query = new URLSearchParams({
    limit: "100",
    order_direction: "desc",
    "filters[locale]": locale,
  });
  const data = await requestApi(`posts?${query.toString()}`);

  if (!isJsonObject(data) || !Array.isArray(data.items)) {
    throw new Error("The blog API returned an invalid paginated post list");
  }

  const publishedPosts = data.items.flatMap((item) => {
    if (!isJsonObject(item)) {
      throw new Error("The blog API returned an invalid post");
    }

    if (typeof item.status !== "string" || typeof item.locale !== "string") {
      throw new Error('The blog API returned a post without "status" or "locale"');
    }

    if (
      item.status !== "published" ||
      item.locale !== locale ||
      typeof item.published_at !== "string"
    ) {
      return [];
    }

    return [parsePost(item)];
  });

  return publishedPosts
    .sort((first, second) => Date.parse(second.publishedAt) - Date.parse(first.publishedAt))
    .slice(0, 4);
}

export async function getPostBySlug(
  slug: string,
  locale: Language,
): Promise<Post | undefined> {
  const data = await requestApi(`posts/${encodeURIComponent(slug)}`);

  if (data === undefined) {
    return undefined;
  }

  if (!isJsonObject(data)) {
    throw new Error("The blog API returned an invalid post");
  }

  if (
    data.status !== "published" ||
    data.locale !== locale ||
    typeof data.published_at !== "string"
  ) {
    return undefined;
  }

  return parsePost(data);
}
