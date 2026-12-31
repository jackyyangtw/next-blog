import { primitiveTokens } from "@jacky-dev/design-tokens";
import Box from "@mui/material/Box";

const { coral, dusk, sunset } = primitiveTokens.color;

// 版面的 main 上方保留 128px 給固定導覽列，橫幅從頁面頂端開始，
// 因此只需要在內容流中補上超出這段留白的高度。
const MAIN_TOP_SPACE = 128;
const BANNER_HEIGHT = { xs: 216, md: 296 } as const;

const PALM_GROUPS = [
  {
    align: "xMinYMax meet",
    palms: [
      { x: 96, scale: 1.05 },
      { x: 184, scale: 0.7 },
    ],
  },
  {
    align: "xMaxYMax meet",
    palms: [
      { x: 190, scale: 1.35 },
      { x: 96, scale: 0.8 },
    ],
  },
] as const;

const SUN_STRIPES = [
  { y: 204, height: 3 },
  { y: 222, height: 5 },
  { y: 240, height: 7 },
  { y: 258, height: 9 },
] as const;

const bannerSx = {
  position: "absolute",
  top: 0,
  insetInline: 0,
  height: BANNER_HEIGHT,
  overflow: "clip",
  pointerEvents: "none",
  backgroundImage:
    "linear-gradient(var(--sky-top), var(--sky-middle) 55%, var(--sky-bottom))",
  "--sky-top": sunset[200],
  "--sky-middle": coral[200],
  "--sky-bottom": coral[100],
  "--sun": sunset[400],
  "--palm": sunset[800],
  ".dark &": {
    "--sky-top": dusk[800],
    "--sky-middle": sunset[800],
    "--sky-bottom": sunset[500],
    "--sun": coral[300],
    "--palm": dusk[900],
  },
  "& svg": { position: "absolute", inset: 0, width: "100%", height: "100%" },
  // 窄螢幕只留每側的主樹，避免擋住太陽。
  "& g + g": { display: { xs: "none", md: "inline" } },
} as const;

export default function SunsetBanner() {
  return (
    <>
      <Box aria-hidden="true" sx={bannerSx}>
        <svg viewBox="0 0 300 296" preserveAspectRatio="xMidYMax meet">
          <defs>
            <mask id="home-sunset-stripes">
              <rect width="300" height="296" fill="white" />
              {SUN_STRIPES.map(({ y, height }) => (
                <rect key={y} y={y} width="300" height={height} fill="black" />
              ))}
            </mask>
          </defs>
          <circle
            cx="150"
            cy="264"
            r="100"
            fill="var(--sun)"
            mask="url(#home-sunset-stripes)"
          />
        </svg>
        {PALM_GROUPS.map(({ align, palms }) => (
          <svg key={align} viewBox="0 0 300 296" preserveAspectRatio={align}>
            {palms.map(({ x, scale }) => (
              <g
                key={x}
                transform={`translate(${x} 298) scale(${scale})`}
                fill="var(--palm)"
              >
                <path d="M-5 0C2 -44 0 -84 -8 -122L-3 -124C8 -84 9 -42 5 0Z" />
                <path d="M-5 -122C-26 -146 -54 -138 -66 -106C-46 -124 -26 -126 -5 -118Z" />
                <path d="M-5 -122C-34 -128 -52 -104 -50 -74C-40 -98 -24 -112 -4 -118Z" />
                <path d="M-5 -122C-16 -156 -42 -160 -62 -148C-38 -148 -20 -140 -6 -118Z" />
                <path d="M-5 -122C16 -146 44 -138 56 -106C36 -124 16 -126 -5 -118Z" />
                <path d="M-5 -122C24 -128 42 -104 40 -74C30 -98 14 -112 -6 -118Z" />
                <path d="M-5 -122C6 -156 32 -160 52 -148C28 -148 10 -140 -4 -118Z" />
              </g>
            ))}
          </svg>
        ))}
      </Box>
      <Box
        aria-hidden="true"
        sx={{
          height: {
            xs: BANNER_HEIGHT.xs - MAIN_TOP_SPACE,
            md: BANNER_HEIGHT.md - MAIN_TOP_SPACE,
          },
        }}
      />
    </>
  );
}
