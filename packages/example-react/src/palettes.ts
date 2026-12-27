import type { Palette } from "@martinshaw/header-react";

export type NamedPalette = {
  id: string;
  label: string;
  palette: Palette;
};

export const PALETTES: NamedPalette[] = [
  {
    id: "slate",
    label: "Slate",
    palette: {
      background: "#1c2430",
      foreground: "#f4f7fb",
      muted: "#b7c3d4",
      border: "#3c4b60",
      accent: "#9ec1ff",
    },
  },
  {
    id: "paper",
    label: "Paper",
    palette: {
      background: "#f6f1e7",
      foreground: "#1d1a16",
      muted: "#6d6458",
      border: "#d9cfc0",
      accent: "#8a3b12",
    },
  },
  {
    id: "ink",
    label: "Ink",
    palette: {
      background: "#191a1a",
      foreground: "#f2f2f2",
      muted: "#b7b7b7",
      border: "#3a3b3c",
      accent: "#f2f2f2",
    },
  },
  {
    id: "grove",
    label: "Grove",
    palette: {
      background: "#1b2a22",
      foreground: "#e7f2ea",
      muted: "#a9c0b0",
      border: "#345244",
      accent: "#b7e0c2",
    },
  },
];

export const DEFAULT_PALETTE_ID = "slate";
