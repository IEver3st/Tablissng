import { API } from "../../types";

export type Link = {
  id: string;
  name?: string;
  icon?: string;
  url: string;
  lastUsed?: number;
  iconSize?: number;
  IconString?: string;
  IconStringIco?: string;
  SvgString?: string;
  customWidth?: number;
  customHeight?: number;
  iconifyIdentifier?: string;
  iconifyValue?: string;
  // Reference to cached icon data
  iconCacheKey?: string;
  conserveAspectRatio?: boolean;
};

export type IconCacheItem = {
  data: string;
  type: "image" | "svg" | "ico";
  size: number;
};

export type Cache = Record<string, IconCacheItem>;

export type DockOrientation = "horizontal" | "vertical";
export type DockPosition = "bottom" | "top" | "left" | "right";
export type DockEffect = "magnify" | "bounce" | "glow" | "none";

export type Data = {
  columns: number;
  links: Link[];
  visible: boolean;
  linkOpenStyle: boolean;
  linksNumbered: boolean;
  customWidth: number;
  customHeight?: number;
  sortBy: "none" | "name" | "icon" | "lastUsed";
  iconifyIdentifier: string;
  iconifyValue?: string;
  conserveAspectRatio?: boolean;
  // Appearance
  dockBackground?: string;
  dockTheme?: "dark" | "light" | "auto";
  dockBlur?: number;
  dockRadius?: number;
  iconSize?: number;
  showLabels?: boolean;
  // Layout & Effects
  orientation?: DockOrientation;
  hoverEffect?: DockEffect;
  iconSpacing?: number;
  autoHide?: boolean;
  showDividers?: boolean;
  maxMagnification?: number;
};

export type Props = API<Data, Cache>;

export type DisplayProps = Link & {
  linkOpenStyle: boolean;
  linksNumbered: boolean;
  number: number;
  customWidth?: number;
  customHeight?: number;
  cache: Cache;
  onLinkClick?: () => void;
};

export const defaultData: Data = {
  columns: 1,
  links: [{ id: 'default-link', url: "https://github.com/BookCatKid/TablissNG", name: "Tabliss Continued" }],
  visible: true,
  linkOpenStyle: false,
  linksNumbered: false,
  sortBy: "none",
  customWidth: 24,
  customHeight: 24,
  iconifyIdentifier: "feather:",
  conserveAspectRatio: false,
  // New defaults
  orientation: "horizontal",
  hoverEffect: "magnify",
  iconSpacing: 8,
  autoHide: false,
  showDividers: false,
  maxMagnification: 1.4,
};

export const defaultCache: Cache = {};
