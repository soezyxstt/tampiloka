import Link from "next/link";
import {
  ArrowRight,
  Check,
  FlaskConical,
  Info,
  Lightbulb,
  ShieldAlert,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import type {
  DocsBlock,
  DocsCalloutTone,
  DocsLocale,
  DocsPageContent,
} from "@/lib/docs/types";
import { DocsVisual } from "@/components/docs/visuals";
import { DocsCodeBlock } from "./code-block";
import { localizeDocsHref } from "./localize";
import { docsIconForKey } from "./track-icons";

/** Render plain text with inline `code` spans preserved as <code>. */
function renderInline(text: string) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) =>
    part.startsWith("`") && part.endsWith("`") && part.length > 1 ? (
      <code key={index}>{part.slice(1, -1)}</code>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

const CALLOUT_ICONS: Record<DocsCalloutTone, LucideIcon> = {
  info: Info,
  tip: Lightbulb,
  warning: TriangleAlert,
  security: ShieldAlert,
  demo: FlaskConical,
};

function resolveHref(href: string | undefined, locale: DocsLocale): string | undefined {
  if (!href) return undefined;
  if (href.startsWith("/")) return localizeDocsHref(href, locale);
  return href;
}

function renderBlock(block: DocsBlock, locale: DocsLocale, key: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={key} className="docs-paragraph">
          {renderInline(block.text)}
        </p>
      );

    case "callout": {
      const Icon = CALLOUT_ICONS[block.tone];
      return (
        <aside key={key} className={`docs-callout docs-callout--${block.tone}`}>
          <span className="docs-callout__icon" aria-hidden="true">
            <Icon />
          </span>
          <div>
            <p className="docs-callout__title">{block.title}</p>
            <p className="docs-callout__body">{renderInline(block.body)}</p>
            {block.items?.length ? (
              <ul className="docs-callout__list">
                {block.items.map((item) => (
                  <li key={item}>{renderInline(item)}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </aside>
      );
    }

    case "visual":
      return (
        <DocsVisual
          key={key}
          visualId={block.visualId}
          locale={locale}
          title={block.title}
          caption={block.caption}
        />
      );

    case "steps":
      return (
        <div key={key} className="docs-steps">
          {block.title ? <h3 className="docs-steps__title">{block.title}</h3> : null}
          <ol className="docs-steps__list">
            {block.steps.map((step, index) => (
              <li key={`${step.title}-${index}`} className="docs-step">
                <span className="docs-step__index" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <div className="docs-step__head">
                    <h4 className="docs-step__title">{step.title}</h4>
                    {step.badge ? <span className="docs-step__badge">{step.badge}</span> : null}
                  </div>
                  <p className="docs-step__description">{renderInline(step.description)}</p>
                  {step.code ? <code className="docs-step__code">{step.code}</code> : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      );

    case "code": {
      return (
        <DocsCodeBlock
          key={key}
          code={block.code}
          label={block.label}
          language={block.language}
          caption={block.caption}
          copyLabel={locale === "id" ? "Salin" : "Copy"}
          copiedLabel={locale === "id" ? "Disalin" : "Copied"}
        />
      );
    }

    case "table":
      return (
        <div key={key} className="docs-table">
          <div className="docs-table__wrap">
            <table>
              {block.caption ? <caption>{block.caption}</caption> : null}
              <thead>
                <tr>
                  {block.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{renderInline(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "cards":
      return (
        <div key={key} className={`docs-cards docs-cards--${block.columns ?? 2}`}>
          {block.items.map((item) => {
            const Icon = docsIconForKey(item.icon);
            const href = resolveHref(item.href, locale);
            const inner = (
              <>
                <span className="docs-card__icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                {item.badge ? (
                  <span className="docs-badge docs-card__badge">{item.badge}</span>
                ) : null}
                <h4 className="docs-card__title">{item.title}</h4>
                <p className="docs-card__description">{renderInline(item.description)}</p>
                {href ? (
                  <span className="docs-card__cta">
                    {locale === "id" ? "Buka panduan" : "Open guide"} <ArrowRight size={13} aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} />
                  </span>
                ) : null}
              </>
            );
            return href ? (
              <Link key={item.title} href={href} className="docs-card">
                {inner}
              </Link>
            ) : (
              <div key={item.title} className="docs-card">
                {inner}
              </div>
            );
          })}
        </div>
      );

    case "checklist":
      return (
        <div key={key} className="docs-checklist">
          {block.title ? <h3 className="docs-checklist__title">{block.title}</h3> : null}
          <ul className="docs-checklist__list">
            {block.items.map((item) => (
              <li key={item.label} className="docs-checklist__item">
                <span className="docs-checklist__marker" aria-hidden="true">
                  <Check size={13} />
                </span>
                <div>
                  <p className="docs-checklist__label">{item.label}</p>
                  {item.detail ? (
                    <p className="docs-checklist__detail">{renderInline(item.detail)}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      );

    case "comparison":
      return (
        <div key={key} className="docs-comparison">
          <div className="docs-comparison__wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col" aria-hidden="true" />
                  <th scope="col">
                    {block.leftTitle}
                    {block.leftBadge ? (
                      <span className="docs-badge docs-badge--green" style={{ marginLeft: "0.5rem" }}>
                        {block.leftBadge}
                      </span>
                    ) : null}
                  </th>
                  <th scope="col">
                    {block.rightTitle}
                    {block.rightBadge ? (
                      <span className="docs-badge docs-badge--slate" style={{ marginLeft: "0.5rem" }}>
                        {block.rightBadge}
                      </span>
                    ) : null}
                  </th>
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.topic}>
                    <td>{row.topic}</td>
                    <td>{renderInline(row.left)}</td>
                    <td>{renderInline(row.right)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "badges":
      return (
        <div key={key} className="docs-badges">
          {block.items.map((item) => (
            <div key={item.label} className="docs-badges__item">
              <span className={`docs-badge docs-badge--${item.tone ?? "green"}`}>{item.label}</span>
              {item.description ? (
                <span className="docs-badges__description">{renderInline(item.description)}</span>
              ) : null}
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
}

export interface DocsContentRendererProps {
  page: DocsPageContent;
  locale: DocsLocale;
}

/** Renders one docs page's sections/blocks (all 10 DocsBlock variants). */
export function DocsContentRenderer({ page, locale }: DocsContentRendererProps) {
  return (
    <div className="docs-article">
      {page.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="docs-section"
          data-docs-section
          data-docs-title={section.heading}
          aria-labelledby={`${section.id}-heading`}
        >
          {section.eyebrow ? <p className="docs-section__eyebrow">{section.eyebrow}</p> : null}
          <h2 id={`${section.id}-heading`} className="docs-section__heading" data-docs-heading>
            <a href={`#${section.id}`} className="docs-section__heading-link">
              {section.heading}
            </a>
          </h2>
          {section.blocks.map((block, index) => renderBlock(block, locale, index))}
        </section>
      ))}
    </div>
  );
}
