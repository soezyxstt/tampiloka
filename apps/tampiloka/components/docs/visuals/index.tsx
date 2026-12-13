import type { ComponentType, ReactElement } from "react";
import dynamic from "next/dynamic";
import type { DocsLocale, DocsVisualId } from "@/lib/docs/types";

export type {
  AnnotationTone,
  LiveScreenshotKey,
  ScreenshotAnnotation,
} from "./annotated-screenshot";

type VisualProps = { locale: DocsLocale };

const VISUAL_COMPONENTS: Record<DocsVisualId, ComponentType<VisualProps>> = {
  "system-architecture": dynamic(() =>
    import("./architecture-diagrams").then((m) => m.SystemArchitecture),
  ),
  "multi-tenant-isolation": dynamic(() =>
    import("./architecture-diagrams").then((m) => m.MultiTenantIsolation),
  ),
  "install-channels": dynamic(() =>
    import("./architecture-diagrams").then((m) => m.InstallChannels),
  ),
  "media-upload-flow": dynamic(() =>
    import("./architecture-diagrams").then((m) => m.MediaUploadFlow),
  ),
  "pos-anatomy-owner": dynamic(() =>
    import("./pos-annotated-mockups").then((m) => m.PosAnatomyOwner),
  ),
  "pos-anatomy-cashier": dynamic(() =>
    import("./pos-annotated-mockups").then((m) => m.PosAnatomyCashier),
  ),
  "pos-anatomy-orders": dynamic(() =>
    import("./pos-annotated-mockups").then((m) => m.PosAnatomyOrders),
  ),
  "pos-anatomy-menu": dynamic(() =>
    import("./pos-annotated-mockups").then((m) => m.PosAnatomyMenu),
  ),
  "pos-anatomy-shift-close": dynamic(() =>
    import("./pos-annotated-mockups").then((m) => m.PosAnatomyShiftClose),
  ),
  "pos-anatomy-rekap": dynamic(() =>
    import("./pos-annotated-mockups").then((m) => m.PosAnatomyRekap),
  ),
  "cashier-kitchen-state-machine": dynamic(() =>
    import("./workflow-diagrams").then((m) => m.CashierKitchenStateMachine),
  ),
  "role-picker-cards": dynamic(() =>
    import("./workflow-diagrams").then((m) => m.RolePickerCards),
  ),
  "interactive-role-matrix": dynamic(() =>
    import("./workflow-diagrams").then((m) => m.InteractiveRoleMatrix),
  ),
  "troubleshooting-decision-tree": dynamic(() =>
    import("./workflow-diagrams").then((m) => m.TroubleshootingDecisionTree),
  ),
  "onboarding-pipeline": dynamic(() =>
    import("./internal-diagrams").then((m) => m.OnboardingPipeline),
  ),
  "infisical-folder-map": dynamic(() =>
    import("./internal-diagrams").then((m) => m.InfisicalFolderMap),
  ),
  "admin-capabilities": dynamic(() =>
    import("./internal-diagrams").then((m) => m.AdminCapabilities),
  ),
  "incident-decision-tree": dynamic(() =>
    import("./internal-diagrams").then((m) => m.IncidentDecisionTree),
  ),
};

/**
 * Entry point for the docs visual library. The docs shell renders a
 * `"visual"` block (or a page `leadVisual`) through this component;
 * every `DocsVisualId` is lazy-loaded via `next/dynamic` so each docs
 * route only ships the client visual modules it actually renders.
 */
export function DocsVisual({
  visualId,
  locale,
  title,
  caption,
}: {
  visualId: DocsVisualId;
  locale: DocsLocale;
  title?: string;
  caption?: string;
}): ReactElement {
  const VisualComponent = VISUAL_COMPONENTS[visualId];
  const visual = VisualComponent ? (
    <VisualComponent locale={locale} />
  ) : (
    <p role="note">
      {locale === "id"
        ? `Visual tidak dikenal: ${visualId}`
        : `Unknown visual: ${visualId}`}
    </p>
  );

  return (
    <figure className="docs-visual">
      {title ? <div className="docs-visual__title">{title}</div> : null}
      {/*
        Frame styling mirrors `.docs-visual__frame` in docs.css, but is
        applied directly instead of via that class: the shell rule
        `.docs-visual__frame svg { width: 100% }` would also stretch every
        Lucide icon inside interactive visuals to full container width.
        Diagram SVGs size themselves (`SvgDiagram` / overlay styles).
      */}
      <div className="overflow-hidden rounded-[14px] border border-[#dfe5df] bg-[#f0f5ed] p-[clamp(1rem,3vw,1.75rem)]">
        {visual}
      </div>
      {caption ? (
        <figcaption className="docs-visual__caption">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export default DocsVisual;
