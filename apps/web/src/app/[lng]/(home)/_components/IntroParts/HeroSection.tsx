import { primitiveTokens } from "@jacky-dev/design-tokens";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";
import type { Locale } from "@/i18n/types";
import { localizedPath } from "@/utils/seo";
import { bodyCopySx, rem } from "../homeStyles";
import HeroDecomposition from "./HeroDecomposition";
import type { HomePageT } from "./types";

export default function HeroSection({ lng, t }: { lng: Locale; t: HomePageT }) {
  return (
    <Box
      component="header"
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "minmax(0, 1fr)",
          md: "minmax(0, 1.15fr) minmax(0, 1fr)",
        },
        alignItems: "center",
        gap: {
          xs: rem(primitiveTokens.space["2xl"]),
          lg: rem(primitiveTokens.space["4xl"]),
        },
        pt: {
          xs: rem(primitiveTokens.space.xl),
          md: rem(primitiveTokens.space["2xl"]),
        },
        pb: {
          xs: rem(primitiveTokens.space["3xl"]),
          md: rem(primitiveTokens.space["4xl"]),
        },
      }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography
          component="h1"
          sx={{
            fontFamily: "inherit",
            fontSize: `clamp(1.625rem, 4vw, ${rem(primitiveTokens.typography.heading1)})`,
            fontWeight: 600,
            lineHeight: 1.35,
            letterSpacing: "-0.02em",
            overflowWrap: "anywhere",
            whiteSpace: "pre-line",
            mb: rem(primitiveTokens.space.lg),
          }}
        >
          <Box
            component="span"
            sx={{
              display: "block",
              color: "text.secondary",
              fontSize: rem(primitiveTokens.typography.body),
              fontWeight: 400,
              letterSpacing: 0,
              mb: rem(primitiveTokens.space.md),
            }}
          >
            {t("hero.intro")}
          </Box>
          {t("hero.title_lead")}
          <span className="home-accent">{t("hero.title_accent")}</span>
          {t("hero.title_tail")}
        </Typography>
        <Typography component="p" sx={{ ...bodyCopySx, maxWidth: 560 }}>
          {t("hero.description")}
        </Typography>
        <NextLink
          className="home-text-link"
          href={localizedPath(lng, "/post")}
          style={{ marginTop: rem(primitiveTokens.space.md) }}
        >
          {t("hero.cta")} <span aria-hidden="true">→</span>
        </NextLink>
      </Box>
      <HeroDecomposition t={t} />
    </Box>
  );
}
