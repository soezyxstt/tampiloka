import type { ReactElement } from "react";
import type { DocsLocale, DocsVisualId } from "@/lib/docs/types";
import {
  InstallChannels,
  MediaUploadFlow,
  MultiTenantIsolation,
  SystemArchitecture,
} from "./architecture-diagrams";
import {
  PosAnatomyCashier,
  PosAnatomyMenu,
  PosAnatomyOrders,
  PosAnatomyOwner,
  PosAnatomyRekap,
  PosAnatomyShiftClose,
} from "./pos-annotated-mockups";
import {
  CashierKitchenStateMachine,
  InteractiveRoleMatrix,
  RolePickerCards,
  TroubleshootingDecisionTree,
} from "./workflow-diagrams";
import {
  AdminCapabilities,
  IncidentDecisionTree,
  InfisicalFolderMap,
  OnboardingPipeline,
} from "./internal-diagrams";

export { AnnotatedScreenshot } from "./annotated-screenshot";
export type {
  AnnotationTone,
  LiveScreenshotKey,
  ScreenshotAnnotation,
} from "./annotated-screenshot";

/**
 * Entry point for the docs visual library. The docs shell renders a
 * `"visual"` block (or a page `leadVisual`) through this component;
 * every `DocsVisualId` is handled exhaustively below.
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
  let visual: ReactElement;
  switch (visualId) {
    case "system-architecture":
      visual = <SystemArchitecture locale={locale} />;
      break;
    case "multi-tenant-isolation":
      visual = <MultiTenantIsolation locale={locale} />;
      break;
    case "install-channels":
      visual = <InstallChannels locale={locale} />;
      break;
    case "media-upload-flow":
      visual = <MediaUploadFlow locale={locale} />;
      break;
    case "pos-anatomy-owner":
      visual = <PosAnatomyOwner locale={locale} />;
      break;
    case "pos-anatomy-cashier":
      visual = <PosAnatomyCashier locale={locale} />;
      break;
    case "pos-anatomy-orders":
      visual = <PosAnatomyOrders locale={locale} />;
      break;
    case "pos-anatomy-menu":
      visual = <PosAnatomyMenu locale={locale} />;
      break;
    case "pos-anatomy-shift-close":
      visual = <PosAnatomyShiftClose locale={locale} />;
      break;
    case "pos-anatomy-rekap":
      visual = <PosAnatomyRekap locale={locale} />;
      break;
    case "cashier-kitchen-state-machine":
      visual = <CashierKitchenStateMachine locale={locale} />;
      break;
    case "role-picker-cards":
      visual = <RolePickerCards locale={locale} />;
      break;
    case "interactive-role-matrix":
      visual = <InteractiveRoleMatrix locale={locale} />;
      break;
    case "troubleshooting-decision-tree":
      visual = <TroubleshootingDecisionTree locale={locale} />;
      break;
    case "onboarding-pipeline":
      visual = <OnboardingPipeline locale={locale} />;
      break;
    case "infisical-folder-map":
      visual = <InfisicalFolderMap locale={locale} />;
      break;
    case "admin-capabilities":
      visual = <AdminCapabilities locale={locale} />;
      break;
    case "incident-decision-tree":
      visual = <IncidentDecisionTree locale={locale} />;
      break;
    default: {
      const exhaustive: never = visualId;
      visual = (
        <p role="note">
          {locale === "id"
            ? `Visual tidak dikenal: ${exhaustive}`
            : `Unknown visual: ${exhaustive}`}
        </p>
      );
      break;
    }
  }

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
      <div
        className="overflow-hidden rounded-2xl border border-[#e2e8f0] p-[clamp(1rem,3vw,1.75rem)]"
        style={{
          backgroundColor: "var(--docs-surface, #f8fafc)",
          backgroundImage:
            "radial-gradient(circle, #cbd5e1 1px, transparent 1px), linear-gradient(to right, rgba(226, 232, 240, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(226, 232, 240, 0.55) 1px, transparent 1px)",
          backgroundSize: "20px 20px, 20px 20px, 20px 20px",
        }}
      >
        {visual}
      </div>
      {caption ? (
        <figcaption className="docs-visual__caption">{caption}</figcaption>
      ) : null}
    </figure>
  );
}

export default DocsVisual;
