"use client";

import { useCallback, useEffect, useState } from "react";
import { CATALOG_CACHE_MAX_AGE, parseTemplateCatalog, readCatalogCache, writeCatalogCache, type TemplateCatalog } from "@/lib/template-catalog";

const CLIENT_FRESH_MS = 5 * 60 * 1000;
type CatalogState = { catalog: TemplateCatalog | null; status: "loading" | "ready" | "stale" | "error" };

let sharedState: CatalogState = { catalog: null, status: "loading" };
let sharedLastSuccess = 0;
let inflight: Promise<void> | null = null;
const listeners = new Set<(next: CatalogState) => void>();

function notify() {
  for (const listener of listeners) listener(sharedState);
}

function cachedCatalog(): TemplateCatalog | null {
  try {
    return readCatalogCache(window.localStorage);
  } catch {
    return null;
  }
}

function seedSharedCatalog(catalog: TemplateCatalog) {
  const now = Date.now();
  if (!sharedState.catalog || sharedState.status !== "ready" || now - sharedLastSuccess > CLIENT_FRESH_MS) {
    sharedState = { catalog, status: "ready" };
    sharedLastSuccess = now;
    try {
      writeCatalogCache(window.localStorage, catalog, now);
    } catch {
      /* Storage is optional. */
    }
    notify();
  }
}

function fetchSharedCatalog(force = false): Promise<void> {
  if (inflight) return inflight;
  if (!force && sharedState.catalog && sharedState.status === "ready" && Date.now() - sharedLastSuccess <= CLIENT_FRESH_MS) {
    return Promise.resolve();
  }

  inflight = (async () => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch("/api/template-catalog", {
        cache: force ? "no-cache" : "default",
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Catalog unavailable");
      const catalog = parseTemplateCatalog(await response.json());
      sharedLastSuccess = Date.now();
      try {
        writeCatalogCache(window.localStorage, catalog, sharedLastSuccess);
      } catch {
        /* Storage is optional. */
      }
      sharedState = { catalog, status: "ready" };
      notify();
    } catch {
      const cached = cachedCatalog();
      const hasRecentCatalog = Boolean(sharedLastSuccess && Date.now() - sharedLastSuccess <= CATALOG_CACHE_MAX_AGE);
      const catalog = hasRecentCatalog ? sharedState.catalog : cached;
      sharedState = { catalog, status: catalog ? "stale" : "error" };
      notify();
    } finally {
      window.clearTimeout(timeout);
      inflight = null;
    }
  })();

  return inflight;
}

export function useTemplateCatalog(initialCatalog: TemplateCatalog | null = null) {
  const [state, setState] = useState<CatalogState>(() => ({
    catalog: initialCatalog,
    status: initialCatalog ? "ready" : "loading",
  }));

  useEffect(() => {
    const listener = (next: CatalogState) => setState(next);
    listeners.add(listener);

    if (initialCatalog) {
      seedSharedCatalog(initialCatalog);
      setState({ catalog: initialCatalog, status: "ready" });
    } else if (sharedState.catalog && sharedState.status === "ready" && Date.now() - sharedLastSuccess <= CLIENT_FRESH_MS) {
      setState(sharedState);
    } else {
      void fetchSharedCatalog(false);
    }

    return () => {
      listeners.delete(listener);
    };
  }, [initialCatalog]);

  const retry = useCallback(() => {
    setState((current) => ({ ...current, status: current.catalog ? "stale" : "loading" }));
    void fetchSharedCatalog(true);
  }, []);

  return { ...state, retry };
}
