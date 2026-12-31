import { useEffect, useRef } from "react";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Typography from "@mui/material/Typography";
import { type Theme } from "@mui/material/styles";

import { webSemanticTokens } from "@jacky-dev/design-tokens";
import type { CategoryDoc } from "@/schema/type/category";
import { readableAccentSx } from "@/theme/readableAccent";

const selectedCategoryIconSx = { ...readableAccentSx, minWidth: 32 };
const categoryIconSx = { color: "text.secondary", minWidth: 32 };

interface CategoryFilterOptionsProps {
  allLabel: string;
  categories: CategoryDoc[];
  emptyLabel: string;
  listLabel: string;
  selectedCategories: string[];
  onClear: () => void;
  onSelect: (slug: string) => void;
}

export default function CategoryFilterOptions({
  allLabel,
  categories,
  emptyLabel,
  listLabel,
  selectedCategories,
  onClear,
  onSelect,
}: CategoryFilterOptionsProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const selectedItemRef = useRef<HTMLDivElement>(null);
  const selectedSlug = selectedCategories[0];

  useEffect(() => {
    const list = listRef.current;
    const selectedItem = selectedItemRef.current;

    if (!selectedSlug || !list || !selectedItem) {
      return;
    }

    list.scrollTo({
      top: Math.max(
        0,
        selectedItem.offsetTop -
          (list.clientHeight - selectedItem.clientHeight) / 2,
      ),
    });
  }, [categories.length, selectedSlug]);

  return (
    <List
      aria-label={listLabel}
      ref={listRef}
      sx={{
        flex: 1,
        minHeight: 0,
        minWidth: 0,
        mt: 1,
        overflowY: "auto",
        py: 0,
      }}
    >
      <ListItemButton
        selected={!selectedCategories.length}
        sx={categoryItemStyles}
        onClick={onClear}
      >
        <ListItemIcon
          sx={
            !selectedCategories.length ? selectedCategoryIconSx : categoryIconSx
          }
        >
          <CategoryRoundedIcon fontSize="small" />
        </ListItemIcon>
        <ListItemText
          primary={allLabel}
          sx={{ "& .MuiTypography-root": { fontWeight: 700 } }}
        />
      </ListItemButton>
      {categories.map((category) => {
        const selected = selectedCategories.includes(category.slug);

        return (
          <ListItemButton
            key={category.slug}
            ref={selected ? selectedItemRef : undefined}
            selected={selected}
            sx={categoryItemStyles}
            onClick={() => onSelect(category.slug)}
          >
            <ListItemText primary={category.title} />
          </ListItemButton>
        );
      })}
      {categories.length === 0 ? (
        <Typography
          color="text.secondary"
          sx={{ px: 2, py: 3 }}
          variant="body2"
        >
          {emptyLabel}
        </Typography>
      ) : null}
    </List>
  );
}

function categoryItemStyles(theme: Theme) {
  const primary = (theme.vars || theme).palette.primary.main;
  const lightPrimary = webSemanticTokens.light.primary;

  return {
    border: "1px solid transparent",
    borderRadius: 1,
    "&.Mui-selected": {
      backgroundColor: `color-mix(in srgb, ${lightPrimary} 8%, transparent)`,
      borderColor: `color-mix(in srgb, ${lightPrimary} 24%, transparent)`,
    },
    "&.Mui-selected:hover": {
      backgroundColor: `color-mix(in srgb, ${lightPrimary} 12%, transparent)`,
    },
    ...theme.applyStyles("dark", {
      "&.Mui-selected": {
        backgroundColor: `color-mix(in srgb, ${primary} 14%, transparent)`,
        borderColor: `color-mix(in srgb, ${primary} 34%, transparent)`,
      },
      "&.Mui-selected:hover": {
        backgroundColor: `color-mix(in srgb, ${primary} 20%, transparent)`,
      },
    }),
  };
}
