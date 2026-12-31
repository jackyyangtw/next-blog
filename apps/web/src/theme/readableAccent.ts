import { webSemanticTokens } from "@jacky-dev/design-tokens";

export const readableAccentSx = {
  color: webSemanticTokens.light.primary,
  ".dark &": { color: "primary.main" },
} as const;
