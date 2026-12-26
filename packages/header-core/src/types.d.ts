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
};
export type HeaderSchema = {
    brandName: string;
    brandHref: string;
    icon: string;
    siteType: string;
    siteName: string;
    siteHref: string;
    palette: Palette;
    menu: MenuItem[];
};
export type PaletteOverride = Partial<Palette>;
