"use client";

import { useCallback, useEffect, useState } from "react";
import { CATALOG_CACHE_MAX_AGE, parseTemplateCatalog, readCatalogCache, writeCatalogCache, type TemplateCatalog } from "@/lib/template-catalog";

const REFRESH_INTERVAL_MS = 60_000;
type CatalogState = { catalog: TemplateCatalog | null; status: "loading" | "ready" | "stale" | "error" };

let sharedState: CatalogState = { catalog: null, status: "loading" };
let sharedLastSuccess = 0;
let inflight: Promise<void> | null = null;
const listeners = new Set<(next: CatalogState) => void>();
let teardownPolling: (() => void) | null = null;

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
  if (!sharedState.catalog || sharedState.status !== "ready" || now - sharedLastSuccess > REFRESH_INTERVAL_MS) {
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
  if (!force && sharedState.catalog && sharedState.status === "ready" && Date.now() - sharedLastSuccess < REFRESH_INTERVAL_MS) {
    return Promise.resolve();
  }

  inflight = (async () => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch("/api/template-catalog", {
        cache: "no-store",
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

function ensureSharedPolling() {
  if (teardownPolling || typeof window === "undefined") return;
  const refreshIfVisible = () => {
    if (document.visibilityState === "visible") {
      void fetchSharedCatalog(true);
    }
  };
  const onFocus = () => {
    void fetchSharedCatalog(true);
  };
  const timer = window.setInterval(refreshIfVisible, REFRESH_INTERVAL_MS);
  window.addEventListener("focus", onFocus);
  document.addEventListener("visibilitychange", refreshIfVisible);
  teardownPolling = () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onFocus);
    document.removeEventListener("visibilitychange", refreshIfVisible);
    teardownPolling = null;
  };
}

export function useTemplateCatalog(initialCatalog: TemplateCatalog | null = null) {
  const [state, setState] = useState<CatalogState>(() => ({
    catalog: initialCatalog,
    status: initialCatalog ? "ready" : "loading",
  }));

  useEffect(() => {
    const listener = (next: CatalogState) => setState(next);
    listeners.add(listener);
    ensureSharedPolling();

    if (initialCatalog) {
      seedSharedCatalog(initialCatalog);
      setState({ catalog: initialCatalog, status: "ready" });
    } else if (sharedState.catalog && sharedState.status === "ready" && Date.now() - sharedLastSuccess < REFRESH_INTERVAL_MS) {
      setState(sharedState);
    } else {
      void fetchSharedCatalog(false);
    }

    return () => {
      listeners.delete(listener);
      if (listeners.size === 0 && teardownPolling) {
        teardownPolling();
      }
    };
  }, [initialCatalog]);

  const retry = useCallback(() => {
    setState((current) => ({ ...current, status: current.catalog ? "stale" : "loading" }));
    void fetchSharedCatalog(true);
  }, []);

  return { ...state, retry };
}
