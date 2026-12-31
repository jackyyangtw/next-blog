import { primitiveTokens } from "@jacky-dev/design-tokens";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { rem } from "../homeStyles";

const AVATAR_SIZE = 72;

export default function AuthorProfile({ exploring }: { exploring: string }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: rem(primitiveTokens.space.md),
        mb: rem(primitiveTokens.space.lg),
      }}
    >
      <Box
        sx={{
          flexShrink: 0,
          width: AVATAR_SIZE,
          height: AVATAR_SIZE,
          position: "relative",
          borderRadius: rem(primitiveTokens.radius.full),
          overflow: "clip",
        }}
      >
        <Image
          src="/images/avatar.jpg"
          alt="Jacky Yang"
          fill
          sizes={`${AVATAR_SIZE}px`}
          style={{ objectFit: "cover", objectPosition: "center 42%" }}
        />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          component="p"
          sx={{
            fontSize: rem(primitiveTokens.typography.body),
            fontWeight: 600,
          }}
        >
          Jacky Yang
        </Typography>
        <Typography
          component="p"
          sx={{
            fontSize: rem(primitiveTokens.typography.small),
            color: "text.secondary",
          }}
        >
          Frontend Engineer
        </Typography>
        <Typography
          component="p"
          sx={{
            fontSize: rem(primitiveTokens.typography.caption),
            color: "text.secondary",
            lineHeight: 1.7,
          }}
        >
          {exploring}: Next.js · React · Web&nbsp;Architecture
        </Typography>
      </Box>
    </Box>
  );
}
