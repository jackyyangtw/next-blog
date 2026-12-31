import { primitiveTokens } from "@jacky-dev/design-tokens";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { bodyCopySx, rem } from "../homeStyles";
import SectionHeading from "./SectionHeading";
import type { HomePageT } from "./types";

const PRINCIPLES = ["component", "state", "automation"] as const;
const TOPICS = ["state", "quality", "performance", "security"] as const;

const subheadingSx = {
  fontSize: rem(primitiveTokens.typography.heading6),
  fontWeight: 600,
  lineHeight: 1.6,
  mb: rem(primitiveTokens.space.sm),
} as const;

const smallCopySx = {
  ...bodyCopySx,
  fontSize: rem(primitiveTokens.typography.small),
} as const;

export default function ApproachSection({ t }: { t: HomePageT }) {
  return (
    <Box
      component="section"
      aria-labelledby="principles-heading"
      sx={{
        py: {
          xs: rem(primitiveTokens.space["2xl"]),
          md: rem(primitiveTokens.space["4xl"]),
        },
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <SectionHeading id="principles-heading" number="02">
        {t("principles.section_title")}
      </SectionHeading>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "repeat(3, minmax(0, 1fr))",
          },
          gap: {
            xs: rem(primitiveTokens.space.xl),
            md: rem(primitiveTokens.space["2xl"]),
          },
        }}
      >
        {PRINCIPLES.map((key) => (
          <Box key={key} sx={{ minWidth: 0 }}>
            <Typography component="h3" sx={subheadingSx}>
              {t(`principles.items.${key}.title`)}
            </Typography>
            <Typography component="p" sx={bodyCopySx}>
              {t(`principles.items.${key}.description`)}
            </Typography>
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1fr) minmax(0, 2fr)",
          },
          gap: {
            xs: rem(primitiveTokens.space.lg),
            md: rem(primitiveTokens.space["2xl"]),
          },
          mt: rem(primitiveTokens.space["2xl"]),
          p: {
            xs: rem(primitiveTokens.space.lg),
            md: rem(primitiveTokens.space.xl),
          },
          bgcolor: "action.hover",
          borderRadius: rem(primitiveTokens.radius.md),
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography component="h3" sx={subheadingSx}>
            {t("case_studies.section_title")}
          </Typography>
          <Typography component="p" sx={smallCopySx}>
            {t("case_studies.description")}
          </Typography>
        </Box>
        <Box
          component="dl"
          sx={{
            m: 0,
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
            },
            gap: rem(primitiveTokens.space.lg),
          }}
        >
          {TOPICS.map((key) => (
            <Box key={key} sx={{ minWidth: 0 }}>
              <Box
                component="dt"
                sx={{
                  fontSize: rem(primitiveTokens.typography.body),
                  fontWeight: 600,
                }}
              >
                {t(`case_studies.items.${key}.title`)}
              </Box>
              <Box component="dd" sx={{ ...smallCopySx, m: 0 }}>
                {t(`case_studies.items.${key}.description`)}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
