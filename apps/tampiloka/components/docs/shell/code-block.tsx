"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export interface DocsCodeBlockProps {
  code: string;
  label?: string;
  language?: string;
  caption?: string;
  copyLabel?: string;
  copiedLabel?: string;
}

export function DocsCodeBlock({
  code,
  label,
  language,
  caption,
  copyLabel = "Salin",
  copiedLabel = "Disalin",
}: DocsCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      try {
        textarea.select();
        document.execCommand("copy");
      } catch {
        /* Clipboard unavailable; leave the code visible for manual copy. */
      } finally {
        document.body.removeChild(textarea);
      }
    }
    setCopied(true);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  const headerLabel = label ?? language ?? "code";

  return (
    <div className="docs-code">
      <div className="docs-code__header">
        <span className="docs-code__label">{headerLabel}</span>
        <button type="button" className="docs-code__copy" onClick={copyCode} aria-live="polite">
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? copiedLabel : copyLabel}
        </button>
      </div>
      <pre className="docs-code__pre">
        <code>{code}</code>
      </pre>
      {caption ? <p className="docs-code__caption">{caption}</p> : null}
    </div>
  );
}
