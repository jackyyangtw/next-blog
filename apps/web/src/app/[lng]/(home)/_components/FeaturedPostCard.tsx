import { primitiveTokens } from "@jacky-dev/design-tokens";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import NextLink from "next/link";
import type { Locale } from "@/i18n/types";
import type { PostSummary } from "@/schema/type/post";
import { getPostBannerAlt, getPostBannerImageSrc } from "@/sanity/postBanner";
import { localizedPath } from "@/utils/seo";
import { bodyCopySx, rem } from "./homeStyles";
import { getHomePostMeta } from "./postMeta";

export default function FeaturedPostCard({
  post,
  lng,
}: {
  post: PostSummary;
  lng: Locale;
}) {
  const bannerSrc = getPostBannerImageSrc(post, { width: 1200, height: 750 });
  const { date, categories } = getHomePostMeta(post);

  return (
    <Box
      component="article"
      sx={{ borderBottom: "1px solid", borderColor: "divider" }}
    >
      <NextLink
        className="home-featured-link"
        data-has-banner={Boolean(bannerSrc)}
        href={localizedPath(lng, `/post/${post.slug}/preview`)}
        scroll={false}
        aria-label={post.title}
      >
        {bannerSrc ? (
          <Box
            sx={{
              position: "relative",
              aspectRatio: "8 / 5",
              borderRadius: rem(primitiveTokens.radius.md),
              overflow: "clip",
            }}
          >
            <Image
              src={bannerSrc}
              alt={getPostBannerAlt(post)}
              fill
              sizes="(max-width: 899px) 100vw, 600px"
              style={{ objectFit: "cover" }}
            />
          </Box>
        ) : null}
        <Box sx={{ minWidth: 0 }}>
          <Box
            sx={{
              color: "text.secondary",
              fontSize: rem(primitiveTokens.typography.small),
              mb: rem(primitiveTokens.space.md),
            }}
          >
            <Box
              component="time"
              dateTime={post._createdAt}
              sx={{
                fontFamily: primitiveTokens.fontFamily.monospace.join(", "),
                fontSize: rem(primitiveTokens.typography.caption),
              }}
            >
              {date}
            </Box>
            {categories ? <span> · {categories}</span> : null}
          </Box>
          <Typography
            component="h3"
            sx={{
              fontSize: {
                xs: rem(primitiveTokens.typography.heading5),
                md: rem(primitiveTokens.typography.heading3),
              },
              fontWeight: 600,
              lineHeight: 1.45,
              overflowWrap: "anywhere",
              mb: rem(primitiveTokens.space.md),
            }}
          >
            {post.title}
          </Typography>
          <Typography component="p" sx={bodyCopySx}>
            {post.description}
          </Typography>
        </Box>
      </NextLink>
    </Box>
  );
}
