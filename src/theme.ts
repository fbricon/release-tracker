export const THEME = {
  light: {
    bg: "#f6f8fa",
    surface: "#ffffff",
    surfaceAlt: "#f0f1f3",
    ink: "#1f2328",
    muted: "#656d76",
    line: "#d1d9e0",
    accent: "#8250df",
    accentSoft: "#ede7f6",
    gradient: "linear-gradient(135deg, #8250df 0%, #a371f7 50%, #d2a8ff 100%)",
    gradientSubtle: "linear-gradient(135deg, #f5f0ff 0%, #ede7f6 100%)",
    barFrom: "#8250df",
    barTo: "#a371f7",
  },
  dark: {
    bg: "#0d1117",
    surface: "#161b22",
    surfaceAlt: "#1c2129",
    ink: "#e6edf3",
    muted: "#7d8590",
    line: "#30363d",
    accent: "#a371f7",
    accentSoft: "#2d1f4e",
    gradient: "linear-gradient(135deg, #8250df 0%, #a371f7 50%, #d2a8ff 100%)",
    gradientSubtle: "linear-gradient(135deg, #1a1230 0%, #2d1f4e 100%)",
    barFrom: "#a371f7",
    barTo: "#d2a8ff",
  },
} as const;

export type ThemeMode = keyof typeof THEME;
export type ThemeColors = (typeof THEME)[ThemeMode];

export interface Category {
  key: string;
  label: string;
  test: (name: string) => boolean;
  defaultOn: boolean;
  custom?: boolean;
}

export const CATEGORIES: Category[] = [
  {
    key: "tar.gz",
    label: "tar.gz",
    test: (n) => n.endsWith(".tar.gz"),
    defaultOn: true,
  },
  {
    key: "zip",
    label: "zip",
    test: (n) => n.endsWith(".zip"),
    defaultOn: true,
  },
  {
    key: "dmg",
    label: "dmg",
    test: (n) => n.endsWith(".dmg"),
    defaultOn: true,
  },
  {
    key: "exe",
    label: "exe / msi",
    test: (n) => n.endsWith(".exe") || n.endsWith(".msi"),
    defaultOn: true,
  },
  {
    key: "deb",
    label: "deb",
    test: (n) => n.endsWith(".deb"),
    defaultOn: true,
  },
  {
    key: "rpm",
    label: "rpm",
    test: (n) => n.endsWith(".rpm"),
    defaultOn: true,
  },
  {
    key: "vsix",
    label: "vsix",
    test: (n) => n.endsWith(".vsix"),
    defaultOn: true,
  },
  {
    key: "checksum",
    label: "checksums / sigs",
    test: (n) => /\.(sha256|sig|asc)$|^checksums?\.txt$/i.test(n),
    defaultOn: false,
  },
];

export function categorize(
  name: string,
  cats: Category[] = CATEGORIES,
): string {
  return cats.find((c) => c.test(name))?.key ?? "other";
}

export function fmtBytes(b: number | undefined): string {
  if (!b || b < 1024) return `${b || 0} B`;
  const kb = b / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function fmtNum(n: number | undefined): string {
  return (n || 0).toLocaleString("en-US");
}

export const DEFAULT_REPO = "openkaiden/kaiden";
