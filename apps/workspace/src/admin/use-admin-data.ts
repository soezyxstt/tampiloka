import { useEffect, useState } from "react";
import { adminRequest } from "./api";
import { errorMessage } from "./forms";

export function useAdminData<T>(path: string | null, revision: number) {
  const [result, setResult] = useState<{ path: string; data?: T; error?: string }>();
  useEffect(() => {
    if (!path) return;
    const abort = new AbortController();
    adminRequest<T>(path, { signal: abort.signal }).then(
      (data) => { if (!abort.signal.aborted) setResult({ path, data }); },
      (error: unknown) => { if (!abort.signal.aborted) setResult({ path, error: errorMessage(error) }); },
    );
    return () => abort.abort();
  }, [path, revision]);
  return result?.path === path ? result : null;
}
