import {
  Building2,
  FileText,
  Rocket,
  ShieldCheck,
  Store,
  type LucideIcon,
} from "lucide-react";
import type { DocsTrackId } from "@/lib/docs/types";

/** Track id → lucide icon. Manifest/shell order: getting-started, owner-manager, cashier-kitchen, internal. */
export const DOCS_TRACK_ICONS: Record<DocsTrackId, LucideIcon> = {
  "getting-started": Rocket,
  "owner-manager": Building2,
  "cashier-kitchen": Store,
  internal: ShieldCheck,
};

/** Generic icon-name key (as used in manifest/content `icon` fields) → lucide icon. */
export const DOCS_ICON_BY_KEY: Record<string, LucideIcon> = {
  rocket: Rocket,
  building: Building2,
  "building-2": Building2,
  store: Store,
  shield: ShieldCheck,
  "shield-check": ShieldCheck,
};

export function docsIconForKey(key: string | undefined): LucideIcon {
  if (!key) return FileText;
  return DOCS_ICON_BY_KEY[key.toLowerCase()] ?? FileText;
}

export function DocsTrackIcon({
  track,
  size = 16,
}: {
  track: DocsTrackId;
  size?: number;
}) {
  const Icon = DOCS_TRACK_ICONS[track];
  return <Icon size={size} aria-hidden="true" />;
}
