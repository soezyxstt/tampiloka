import type { ReactNode } from "react";
import type { DocsLocale } from "@/lib/docs/types";

/** Localized string pair used by every visual in this library. */
export type L = Record<DocsLocale, string>;

export function pick(locale: DocsLocale, value: L): string {
  return value[locale];
}

/** Brand-system palette (mirrors `@tampiloka/brand-system` + docs.css tokens). */
export const BRAND = {
  green: "#22c55e",
  greenDark: "#15803d",
  greenLight: "#dcfce7",
  ink: "#0f172a",
  surface: "#f8fafc",
  border: "#e2e8f0",
  amber: "#f59e0b",
  amberDark: "#d97706",
  blue: "#3b82f6",
  blueDark: "#2563eb",
  red: "#ef4444",
  redDark: "#dc2626",
  slate: "#64748b",
  slateStrong: "#475569",
} as const;

export type ArrowColor = "green" | "slate" | "amber" | "blue" | "red";

export const ARROW_COLORS: Record<ArrowColor, string> = {
  green: BRAND.greenDark,
  slate: BRAND.slateStrong,
  amber: BRAND.amberDark,
  blue: BRAND.blueDark,
  red: BRAND.redDark,
};

/**
 * Arrowhead markers for pure-SVG diagrams. `idPrefix` must be unique per
 * diagram instance on the page (e.g. `"arch"`, `"onboard"`).
 */
export function MarkerDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      {(Object.keys(ARROW_COLORS) as ArrowColor[]).map((color) => (
        <marker
          key={color}
          id={`${idPrefix}-${color}`}
          viewBox="0 0 10 10"
          refX={8.4}
          refY={5}
          markerWidth={6.5}
          markerHeight={6.5}
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill={ARROW_COLORS[color]} />
        </marker>
      ))}
    </defs>
  );
}

export function SvgArrow({
  idPrefix,
  d,
  color = "green",
  width = 2.2,
  dashed = false,
  opacity = 1,
}: {
  idPrefix: string;
  d: string;
  color?: ArrowColor;
  width?: number;
  dashed?: boolean;
  opacity?: number;
}) {
  return (
    <path
      d={d}
      fill="none"
      stroke={ARROW_COLORS[color]}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dashed ? "7 5" : undefined}
      markerEnd={`url(#${idPrefix}-${color})`}
      opacity={opacity}
    />
  );
}

export function SvgLabel({
  x,
  y,
  text,
  fill = BRAND.slateStrong,
  size = 12,
  weight = 600,
  anchor = "middle",
  mono = false,
  letterSpacing,
}: {
  x: number;
  y: number;
  text: string;
  fill?: string;
  size?: number;
  weight?: number;
  anchor?: "start" | "middle" | "end";
  mono?: boolean;
  letterSpacing?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill={fill}
      fontSize={size}
      fontWeight={weight}
      letterSpacing={letterSpacing}
      style={{
        fontFamily: mono
          ? 'var(--docs-font-mono, ui-monospace, "SF Mono", Menlo, monospace)'
          : "inherit",
      }}
    >
      {text}
    </text>
  );
}

export function SvgNode({
  x,
  y,
  w,
  h,
  title,
  lines = [],
  fill = "#ffffff",
  stroke = "#cbd5e1",
  titleFill = BRAND.ink,
  subFill = BRAND.slateStrong,
  titleSize = 15,
  lineSize = 12,
  monoTitle = false,
  monoLines = false,
  dashed = false,
  strokeWidth = 1.6,
  radius = 12,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines?: string[];
  fill?: string;
  stroke?: string;
  titleFill?: string;
  subFill?: string;
  titleSize?: number;
  lineSize?: number;
  monoTitle?: boolean;
  monoLines?: boolean;
  dashed?: boolean;
  strokeWidth?: number;
  radius?: number;
}) {
  const titleY = lines.length > 0 ? y + 26 : y + h / 2 + titleSize * 0.36;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={radius}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeDasharray={dashed ? "7 5" : undefined}
      />
      <text
        x={x + w / 2}
        y={titleY}
        textAnchor="middle"
        fill={titleFill}
        fontSize={titleSize}
        fontWeight={700}
        style={{
          fontFamily: monoTitle
            ? 'var(--docs-font-mono, ui-monospace, "SF Mono", Menlo, monospace)'
            : "inherit",
        }}
      >
        {title}
      </text>
      {lines.map((line, i) => (
        <text
          key={`${line}-${i}`}
          x={x + w / 2}
          y={titleY + 19 + i * (lineSize + 5)}
          textAnchor="middle"
          fill={subFill}
          fontSize={lineSize}
          fontWeight={500}
          style={{
            fontFamily: monoLines
              ? 'var(--docs-font-mono, ui-monospace, "SF Mono", Menlo, monospace)'
              : "inherit",
          }}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** Numbered badge sitting on top-edge of an SVG node (drawn, not HTML). */
export function SvgBadge({
  cx,
  cy,
  n,
  fill = BRAND.greenDark,
}: {
  cx: number;
  cy: number;
  n: number;
  fill?: string;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={13} fill={fill} stroke="#ffffff" strokeWidth={3} />
      <text
        x={cx}
        y={cy + 4.5}
        textAnchor="middle"
        fill="#ffffff"
        fontSize={13}
        fontWeight={800}
      >
        {n}
      </text>
    </g>
  );
}

/**
 * Responsive wrapper for pure-SVG diagrams: horizontal scroll on narrow
 * viewports (with a readable minimum width) instead of illegible shrinking.
 */
export function SvgDiagram({
  viewBox,
  label,
  minWidth = 560,
  children,
}: {
  viewBox: string;
  label: string;
  minWidth?: number;
  children: ReactNode;
}) {
  return (
    <div className="overflow-x-auto">
      <svg
        role="img"
        aria-label={label}
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
        style={{ width: "100%", height: "auto", minWidth }}
      >
        {children}
      </svg>
    </div>
  );
}

/** Small legend chip used under diagrams (HTML, so it wraps on mobile). */
export function LegendChip({
  swatch,
  label,
  dashed = false,
}: {
  swatch: string;
  label: string;
  dashed?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600">
      <span
        aria-hidden="true"
        className="inline-block h-2.5 w-4 rounded-sm"
        style={{
          backgroundColor: `${swatch}26`,
          border: `1.5px ${dashed ? "dashed" : "solid"} ${swatch}`,
        }}
      />
      {label}
    </span>
  );
}
