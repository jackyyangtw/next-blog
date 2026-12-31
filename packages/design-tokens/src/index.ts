/**
 * Platform-neutral design tokens.
 *
 * Primitive values are intentionally presentation-agnostic. Web MUI and
 * React Native Paper adapt the semantic and component layers for their APIs.
 */
export const primitiveTokens = {
  color: {
    brand: {
      50: "hsl(172, 100%, 95%)",
      100: "hsl(172, 100%, 92%)",
      200: "hsl(172, 100%, 80%)",
      300: "hsl(172, 100%, 65%)",
      400: "hsl(172, 98%, 48%)",
      500: "hsl(172, 98%, 42%)",
      600: "hsl(173, 98%, 55%)",
      700: "hsl(172, 100%, 35%)",
      800: "hsl(172, 100%, 16%)",
      900: "hsl(172, 100%, 10%)",
    },
    gray: {
      50: "hsl(220, 35%, 97%)",
      100: "hsl(220, 30%, 94%)",
      200: "hsl(220, 20%, 88%)",
      300: "hsl(220, 20%, 80%)",
      400: "hsl(220, 20%, 65%)",
      500: "hsl(220, 20%, 42%)",
      600: "hsl(220, 20%, 35%)",
      700: "hsl(220, 20%, 25%)",
      800: "hsl(220, 30%, 6%)",
      900: "hsl(220, 35%, 3%)",
    },
    green: {
      50: "hsl(120, 80%, 98%)",
      100: "hsl(120, 75%, 94%)",
      200: "hsl(120, 75%, 87%)",
      300: "hsl(120, 61%, 77%)",
      400: "hsl(120, 44%, 53%)",
      500: "hsl(120, 59%, 30%)",
      600: "hsl(120, 70%, 25%)",
      700: "hsl(120, 75%, 16%)",
      800: "hsl(120, 84%, 10%)",
      900: "hsl(120, 87%, 6%)",
    },
    orange: {
      50: "hsl(45, 100%, 97%)",
      100: "hsl(45, 92%, 90%)",
      200: "hsl(45, 94%, 80%)",
      300: "hsl(45, 90%, 65%)",
      400: "hsl(45, 90%, 40%)",
      500: "hsl(45, 90%, 35%)",
      600: "hsl(45, 91%, 25%)",
      700: "hsl(45, 94%, 20%)",
      800: "hsl(45, 95%, 16%)",
      900: "hsl(45, 93%, 12%)",
    },
    red: {
      50: "hsl(0, 100%, 97%)",
      100: "hsl(0, 92%, 90%)",
      200: "hsl(0, 94%, 80%)",
      300: "hsl(0, 90%, 65%)",
      400: "hsl(0, 90%, 40%)",
      500: "hsl(0, 90%, 30%)",
      600: "hsl(0, 91%, 25%)",
      700: "hsl(0, 94%, 18%)",
      800: "hsl(0, 95%, 12%)",
      900: "hsl(0, 93%, 6%)",
    },
    sunset: {
      50: "hsl(334, 100%, 97%)",
      100: "hsl(334, 100%, 94%)",
      200: "hsl(334, 100%, 88%)",
      300: "hsl(334, 100%, 80%)",
      400: "hsl(334, 100%, 72%)",
      500: "hsl(334, 85%, 62%)",
      600: "hsl(334, 78%, 52%)",
      700: "hsl(333, 75%, 41%)",
      800: "hsl(332, 72%, 24%)",
      900: "hsl(331, 68%, 14%)",
    },
    dusk: {
      50: "hsl(280, 30%, 97%)",
      100: "hsl(280, 24%, 94%)",
      200: "hsl(280, 18%, 88%)",
      300: "hsl(278, 16%, 80%)",
      400: "hsl(265, 18%, 71%)",
      500: "hsl(275, 14%, 44%)",
      600: "hsl(279, 14%, 38%)",
      700: "hsl(270, 20%, 25%)",
      800: "hsl(263, 31%, 10%)",
      900: "hsl(258, 33%, 6%)",
    },
    coral: {
      100: "hsl(24, 100%, 90%)",
      200: "hsl(24, 100%, 81%)",
      300: "hsl(23, 100%, 71%)",
      700: "hsl(20, 83%, 36%)",
    },
  },
  radius: { sm: 8, md: 12, lg: 20, xl: 24, full: 999 },
  space: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    "2xl": 48,
    "3xl": 64,
    "4xl": 80,
  },
  fontFamily: {
    // Ordered candidates; platform adapters choose or serialize the family list.
    monospace: ["SFMono-Regular", "Consolas", "Liberation Mono", "monospace"],
  },
  typography: {
    body: 16,
    small: 14,
    caption: 12,
    heading1: 48,
    heading2: 36,
    heading3: 30,
    heading4: 24,
    heading5: 20,
    heading6: 18,
  },
} as const;

const { brand, coral, dusk, gray, green, orange, red, sunset } =
  primitiveTokens.color;

export const semanticTokens = {
  dark: {
    accent: brand[400],
    background: gray[900],
    border: gray[700],
    card: "hsl(220, 30%, 7%)",
    foreground: "hsl(0, 0%, 100%)",
    muted: gray[800],
    mutedForeground: gray[400],
    navigationGlass: "hsla(220, 30%, 12%, 0.72)",
    navigationGlassActive: "hsla(0, 0%, 100%, 0.12)",
    onPrimary: brand[50],
    primary: brand[400],
    primaryStrong: brand[800],
    secondary: gray[600],
  },
  light: {
    accent: brand[700],
    background: gray[100],
    border: gray[300],
    card: gray[50],
    foreground: gray[800],
    muted: gray[100],
    mutedForeground: gray[600],
    navigationGlass: "hsla(220, 35%, 97%, 0.72)",
    navigationGlassActive: "hsla(220, 20%, 20%, 0.08)",
    onPrimary: brand[50],
    primary: brand[800],
    primaryStrong: brand[800],
    secondary: gray[600],
  },
  status: { error: red[400], success: green[400], warning: orange[400] },
} as const;

/** Sunset theme used by the web app only; mobile keeps `semanticTokens`. */
export const webSemanticTokens = {
  dark: {
    accentCool: brand[400],
    accentWarm: coral[300],
    background: dusk[900],
    card: dusk[800],
    foreground: "hsl(0, 0%, 100%)",
    mutedForeground: dusk[400],
    primary: sunset[400],
  },
  light: {
    accentCool: brand[700],
    accentWarm: coral[700],
    background: "hsl(20, 100%, 98%)",
    card: "hsl(0, 0%, 100%)",
    foreground: "hsl(274, 42%, 13%)",
    mutedForeground: dusk[600],
    primary: sunset[700],
  },
} as const;

export const componentTokens = {
  articleCard: { radius: primitiveTokens.radius.lg },
  button: { minHeight: 52, radius: primitiveTokens.radius.md },
  featuredCard: { radius: primitiveTokens.radius.xl },
} as const;
