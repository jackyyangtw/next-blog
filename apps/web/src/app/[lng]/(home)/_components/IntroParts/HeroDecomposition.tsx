import { primitiveTokens, webSemanticTokens } from "@jacky-dev/design-tokens";
import Box from "@mui/material/Box";
import { rem } from "../homeStyles";
import type { HomePageT } from "./types";

const TANGLED_LINES = [
  { concern: "server", code: "const [orders, setOrders] = useState([])" },
  { concern: "ui", code: "const [isOpen, setIsOpen] = useState(false)" },
  { concern: "server", code: 'useEffect(() => { fetch("/api/orders") … })' },
  { concern: "view", code: "return <table>…</table>" },
] as const;

const SEPARATED_FILES = [
  {
    concern: "server",
    name: "useOrders.ts",
    code: 'useQuery({ queryKey: ["orders"], queryFn })',
  },
  {
    concern: "ui",
    name: "uiStore.ts",
    code: "create(() => ({ isOpen: false }))",
  },
  {
    concern: "view",
    name: "OrderTable.tsx",
    code: "<OrderTable rows={orders} />",
  },
] as const;

const { dark, light } = webSemanticTokens;

const CONCERN_COLORS = {
  server: {
    bgcolor: light.accentCool,
    ".dark &": { bgcolor: dark.accentCool },
  },
  ui: { bgcolor: light.accentWarm, ".dark &": { bgcolor: dark.accentWarm } },
  view: { bgcolor: light.primary, ".dark &": { bgcolor: dark.primary } },
} as const;

const codeSx = {
  minWidth: 0,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
} as const;

function ConcernMarker({ concern }: { concern: keyof typeof CONCERN_COLORS }) {
  return (
    <Box
      component="span"
      sx={{
        flexShrink: 0,
        width: 8,
        height: 8,
        borderRadius: "2px",
        ...CONCERN_COLORS[concern],
      }}
    />
  );
}

export default function HeroDecomposition({ t }: { t: HomePageT }) {
  return (
    <Box
      role="img"
      aria-label={t("hero.diagram.label")}
      sx={{
        minWidth: 0,
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: rem(primitiveTokens.space.md),
        fontFamily: primitiveTokens.fontFamily.monospace.join(", "),
        fontSize: rem(primitiveTokens.typography.caption),
        lineHeight: 1.7,
      }}
    >
      <Box
        sx={{
          p: rem(primitiveTokens.space.md),
          border: "1px dashed",
          borderColor: "text.secondary",
          borderRadius: rem(primitiveTokens.radius.sm),
          color: "text.secondary",
        }}
      >
        <Box sx={{ mb: rem(primitiveTokens.space.sm) }}>Dashboard.tsx</Box>
        {TANGLED_LINES.map(({ concern, code }) => (
          <Box
            key={code}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: rem(primitiveTokens.space.sm),
            }}
          >
            <ConcernMarker concern={concern} />
            <Box component="span" sx={codeSx}>
              {code}
            </Box>
          </Box>
        ))}
      </Box>
      {SEPARATED_FILES.map(({ concern, name, code }, index) => (
        <Box
          key={name}
          className="home-split-file"
          sx={{
            p: rem(primitiveTokens.space.md),
            ml: {
              xs: 0,
              sm: rem(primitiveTokens.space.lg * index),
            },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: rem(primitiveTokens.radius.sm),
            bgcolor: "background.paper",
            // 每個檔案都從上方的 Dashboard.tsx 位置出發，依序落到自己的位置。
            "--home-split-offset": `${-100 * (index + 1)}%`,
            "--home-split-delay": `${400 + index * 140}ms`,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: rem(primitiveTokens.space.sm),
            }}
          >
            <ConcernMarker concern={concern} />
            <Box component="span" sx={{ ...codeSx, fontWeight: 600 }}>
              {name}
            </Box>
            <Box
              component="span"
              sx={{ ml: "auto", flexShrink: 0, color: "text.secondary" }}
            >
              {t(`hero.diagram.${concern}`)}
            </Box>
          </Box>
          <Box sx={{ ...codeSx, color: "text.secondary" }}>{code}</Box>
        </Box>
      ))}
    </Box>
  );
}
