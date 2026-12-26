export type Palette = {
  background: string;
  foreground: string;
  muted: string;
  border: string;
  accent: string;
};

export type MenuItem = {
  label: string;
  href: string;
  items?: MenuItem[];
};

export type HeaderSchema = {
  menu: MenuItem[];
};

export type PaletteOverride = Partial<Palette>;
