/**
 * Shared TypeScript contract for the Tampiloka documentation portal.
 *
 * Content is modelled as plain, serializable data (no MDX, no JSX in
 * content files) so the shell, the SVG visual library, and every content
 * track can be built in parallel against this single source of truth.
 * Rizky-language Indonesian is the source locale; English is the mirror.
 */

/** Locales supported by the portal. `"id"` is canonical, `"en"` mirrors it. */
export type DocsLocale = "id" | "en";

/** The four documentation tracks, in sidebar order. */
export type DocsTrackId =
  | "getting-started"
  | "owner-manager"
  | "cashier-kitchen"
  | "internal";

/** Who a track/page is written for. `"all"` = any reader. */
export type DocsAudience =
  | "all"
  | "owner-manager"
  | "cashier-kitchen"
  | "internal";

/** Visual treatment for a page badge in the track/page metadata. */
export type DocsBadgeVariant =
  | "client"
  | "pos"
  | "internal"
  | "demo-note"
  | "security";

/**
 * Every SVG visual component in the visual library.
 * The shell resolves a `DocsBlock` of type `"visual"` (and a page's
 * `leadVisual`) through this union — adding a visual means adding its id
 * here first, then the component.
 */
export type DocsVisualId =
  | "system-architecture"
  | "multi-tenant-isolation"
  | "role-picker-cards"
  | "interactive-role-matrix"
  | "cashier-kitchen-state-machine"
  | "pos-anatomy-owner"
  | "pos-anatomy-cashier"
  | "pos-anatomy-orders"
  | "pos-anatomy-menu"
  | "pos-anatomy-shift-close"
  | "pos-anatomy-rekap"
  | "install-channels"
  | "media-upload-flow"
  | "troubleshooting-decision-tree"
  | "onboarding-pipeline"
  | "infisical-folder-map"
  | "admin-capabilities"
  | "incident-decision-tree";

/** Tone of a callout block. */
export type DocsCalloutTone = "info" | "tip" | "warning" | "security" | "demo";

/** Tone of an inline badge in a `"badges"` block. */
export type DocsBadgeTone = "green" | "slate" | "amber" | "blue" | "red";

export interface DocsParagraphBlock {
  type: "paragraph";
  text: string;
}

export interface DocsCalloutBlock {
  type: "callout";
  tone: DocsCalloutTone;
  title: string;
  body: string;
  items?: string[];
}

export interface DocsVisualBlock {
  type: "visual";
  visualId: DocsVisualId;
  caption?: string;
  title?: string;
}

export interface DocsStep {
  title: string;
  description: string;
  badge?: string;
  code?: string;
}

export interface DocsStepsBlock {
  type: "steps";
  title?: string;
  steps: DocsStep[];
}

export interface DocsCodeBlock {
  type: "code";
  label?: string;
  language?: string;
  code: string;
  caption?: string;
}

export interface DocsTableBlock {
  type: "table";
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface DocsCardItem {
  title: string;
  description: string;
  badge?: string;
  href?: string;
  /** Lucide icon-name key (e.g. `"rocket"`); the shell maps it to a component. */
  icon?: string;
}

export interface DocsCardsBlock {
  type: "cards";
  columns?: 2 | 3;
  items: DocsCardItem[];
}

export interface DocsChecklistItem {
  label: string;
  detail?: string;
}

export interface DocsChecklistBlock {
  type: "checklist";
  title?: string;
  items: DocsChecklistItem[];
}

export interface DocsComparisonRow {
  topic: string;
  left: string;
  right: string;
}

export interface DocsComparisonBlock {
  type: "comparison";
  leftTitle: string;
  rightTitle: string;
  leftBadge?: string;
  rightBadge?: string;
  rows: DocsComparisonRow[];
}

export interface DocsBadgeItem {
  label: string;
  tone?: DocsBadgeTone;
  description?: string;
}

export interface DocsBadgesBlock {
  type: "badges";
  items: DocsBadgeItem[];
}

/** Discriminated union of every structured content block a page may contain. */
export type DocsBlock =
  | DocsParagraphBlock
  | DocsCalloutBlock
  | DocsVisualBlock
  | DocsStepsBlock
  | DocsCodeBlock
  | DocsTableBlock
  | DocsCardsBlock
  | DocsChecklistBlock
  | DocsComparisonBlock
  | DocsBadgesBlock;

/** One anchored section of a page (rendered as an `<h2>` + TOC entry). */
export interface DocsSection {
  id: string;
  heading: string;
  eyebrow?: string;
  blocks: DocsBlock[];
}

/** Fully-localized content for a single page in a single locale. */
export interface DocsPageContent {
  slug: string;
  track: DocsTrackId;
  locale: DocsLocale;
  title: string;
  summary: string;
  readingTimeMinutes: number;
  /** ISO date (`YYYY-MM-DD`) of the last content review. */
  lastUpdated: string;
  leadVisual?: DocsVisualId;
  sections: DocsSection[];
}

/** Localized string pair used throughout the manifest. */
export type DocsLocalized<T> = Record<DocsLocale, T>;

/** One badge attached to a page in {@link DocsPageMeta}. */
export interface DocsPageBadge {
  label: Record<DocsLocale, string>;
  variant: DocsBadgeVariant;
}

/**
 * Locale-independent metadata for one page — the rows of the manifest.
 * `title`/`summary`/`keywords` carry both locales; the shell picks by locale.
 */
export interface DocsPageMeta {
  track: DocsTrackId;
  slug: string;
  /** Canonical path: `/docs/${track}/${slug}` (internal: `/docs/internal/${slug}`). */
  href: string;
  isInternal: boolean;
  audience: DocsAudience;
  badges: Array<{ label: Record<DocsLocale, string>; variant: DocsBadgeVariant }>;
  title: Record<DocsLocale, string>;
  shortTitle: Record<DocsLocale, string>;
  summary: Record<DocsLocale, string>;
  keywords: Record<DocsLocale, string[]>;
  readingTimeMinutes: number;
}

/** Locale-independent metadata for one track (sidebar group / landing card). */
export interface DocsTrackMeta {
  id: DocsTrackId;
  isInternal: boolean;
  audience: DocsAudience;
  /** Lucide icon-name key (e.g. `"rocket"`); the shell maps it to a component. */
  icon: string;
  badge: Record<DocsLocale, string>;
  title: Record<DocsLocale, string>;
  shortTitle: Record<DocsLocale, string>;
  description: Record<DocsLocale, string>;
}

/** Result of {@link import("./manifest").getAdjacentPages}. */
export interface DocsAdjacentPages {
  prev: DocsPageMeta | undefined;
  next: DocsPageMeta | undefined;
}
