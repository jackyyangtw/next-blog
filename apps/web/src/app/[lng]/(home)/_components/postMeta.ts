import type { PostSummary } from "@/schema/type/post";

export function getHomePostMeta(post: PostSummary) {
  return {
    date: new Date(post._createdAt)
      .toISOString()
      .slice(0, 10)
      .replaceAll("-", "."),
    categories: (post.categories ?? [])
      .map((category) => category?.title)
      .filter(Boolean)
      .slice(0, 2)
      .join(" / "),
  };
}
