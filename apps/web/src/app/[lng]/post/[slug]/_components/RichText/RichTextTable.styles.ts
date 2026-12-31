import { webSemanticTokens } from "@jacky-dev/design-tokens";
import { alpha, type SxProps, type Theme } from "@mui/material/styles";
import { tableClasses } from "@mui/material/Table";
import { tableBodyClasses } from "@mui/material/TableBody";
import { tableCellClasses } from "@mui/material/TableCell";
import { tableHeadClasses } from "@mui/material/TableHead";
import { tableRowClasses } from "@mui/material/TableRow";

export const richTextTableContainerSx: SxProps<Theme> = (theme) => ({
  my: 4,
  overflowX: "auto",
  border: "1px solid",
  borderRadius: "8px",
  borderColor: alpha(theme.palette.grey[900], 0.14),
  backgroundColor: webSemanticTokens.light.card,
  boxShadow: `0 18px 48px ${alpha(theme.palette.grey[900], 0.08)}`,
  [`& .${tableClasses.root}`]: {
    minWidth: 560,
  },
  [`& .${tableCellClasses.root}`]: {
    borderColor: alpha(theme.palette.grey[900], 0.1),
    whiteSpace: "pre-line",
  },
  [`& .${tableHeadClasses.root} .${tableCellClasses.root}`]: {
    backgroundColor: alpha(theme.palette.grey[200], 0.72),
    fontWeight: 700,
  },
  [`& .${tableBodyClasses.root} .${tableRowClasses.root}:nth-of-type(odd) .${tableCellClasses.root}`]:
    {
      backgroundColor: "transparent",
    },
  [`& .${tableBodyClasses.root} .${tableRowClasses.root}:nth-of-type(even) .${tableCellClasses.root}`]:
    {
      backgroundColor: alpha(theme.palette.grey[100], 0.46),
    },
  [`& .${tableBodyClasses.root} .${tableRowClasses.root}:hover .${tableCellClasses.root}`]:
    {
      backgroundColor: alpha(theme.palette.grey[200], 0.62),
    },
  ...theme.applyStyles("dark", {
    borderColor: alpha(theme.palette.common.white, 0.1),
    backgroundColor: webSemanticTokens.dark.card,
    boxShadow: `0 18px 48px ${alpha(theme.palette.common.black, 0.26)}`,
    [`& .${tableCellClasses.root}`]: {
      borderColor: alpha(theme.palette.common.white, 0.08),
    },
    [`& .${tableHeadClasses.root} .${tableCellClasses.root}`]: {
      backgroundColor: alpha(theme.palette.grey[700], 0.72),
    },
    [`& .${tableBodyClasses.root} .${tableRowClasses.root}:nth-of-type(odd) .${tableCellClasses.root}`]:
      {
        backgroundColor: alpha(theme.palette.grey[900], 0.4),
      },
    [`& .${tableBodyClasses.root} .${tableRowClasses.root}:nth-of-type(even) .${tableCellClasses.root}`]:
      {
        backgroundColor: alpha(theme.palette.grey[700], 0.36),
      },
    [`& .${tableBodyClasses.root} .${tableRowClasses.root}:hover .${tableCellClasses.root}`]:
      {
        backgroundColor: alpha(theme.palette.grey[600], 0.48),
      },
  }),
});
