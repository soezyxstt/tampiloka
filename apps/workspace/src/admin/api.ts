import { getIdentityBaseUrl } from "../lib/identity-client";

export type Capability = "directory" | "staff" | "entitlements" | "feedback";
export type EntityStatus = "active" | "suspended" | "archived";
export type Geofence = { latitude: number; longitude: number; radiusMeters: number };

export type Organization = { id: string; name: string; slug: string; status: EntityStatus };
export type Outlet = {
  id: string; name: string; slug: string; timezone: string; status: EntityStatus; geofence: Geofence | null;
};
export type Service = {
  id: string; serviceType: string; label: string; baseUrl: string | null; status: EntityStatus;
};
export type Resources = { organization: Organization; outlets: Outlet[]; services: Service[] };

const errors: Record<string, string> = {
  UNAUTHORIZED: "Sesi Anda telah berakhir. Masuk kembali.",
  FORBIDDEN: "Akun Anda tidak memiliki akses untuk tindakan ini.",
  ORIGIN_FORBIDDEN: "Alamat aplikasi belum diizinkan oleh Identity.",
  VALIDATION_ERROR: "Periksa kembali isian Anda.",
  NOT_FOUND: "Data sudah tidak tersedia.",
  MEMBER_NOT_FOUND: "Anggota aktif tidak ditemukan.",
  ORGANIZATION_SLUG_EXISTS: "Slug organisasi sudah dipakai.",
  OUTLET_SLUG_EXISTS: "Slug outlet sudah dipakai di organisasi ini.",
  UNTRUSTED_SERVICE_ORIGIN: "URL layanan harus menggunakan origin yang diizinkan.",
  DOMAIN_ALREADY_REGISTERED: "Domain sudah terdaftar.",
  INVALID_WORKSPACE_SCOPE: "Pilih organisasi, outlet, dan layanan yang aktif dan sesuai.",
  LAST_OWNER: "Tunjuk pemilik organisasi lain sebelum mencabut peran ini.",
};

class IdentityRequestError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

async function requestResponse(path: string, options: {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  data?: unknown;
  signal?: AbortSignal;
} = {}) {
  const { method, data, signal } = options;
  const response = await fetch(new URL(path, getIdentityBaseUrl()), {
    method, signal,
    credentials: "include",
    headers: data === undefined ? undefined : { "content-type": "application/json" },
    body: data === undefined ? undefined : JSON.stringify(data),
  });
  if (!response.ok) {
    const payload = await response.json().catch(() => null) as { error?: string } | null;
    throw new IdentityRequestError(response.status, errors[payload?.error ?? ""] ?? "Permintaan ke Identity gagal.");
  }
  return response;
}

async function identityRequest<T>(path: string, options?: Parameters<typeof requestResponse>[1]): Promise<T> {
  const response = await requestResponse(path, options);
  return response.json() as Promise<T>;
}

export function adminRequest<T>(path: string, options?: Parameters<typeof identityRequest>[1]) {
  return identityRequest<T>(`/v1/admin${path}`, options);
}

export async function fetchAdminCapabilities(signal: AbortSignal) {
  try {
    return (await adminRequest<{ capabilities: Capability[] }>("/access", { signal })).capabilities;
  } catch (error) {
    if (error instanceof IdentityRequestError && [401, 403, 404].includes(error.status)) return [];
    throw error;
  }
}

export function sendWorkspaceFeedback(orgId: string, message: string) {
  return identityRequest<{ id: string }>(`/v1/organizations/${encodeURIComponent(orgId)}/feedback`, {
    method: "POST", data: { source: "web", message },
  });
}

export async function downloadFeedbackScreenshot(orgPath: string, feedbackId: string) {
  const response = await requestResponse(`/v1/admin${orgPath}/feedback/${encodeURIComponent(feedbackId)}/screenshot`);
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = blob.type === "image/png" ? "feedback-screenshot.png" : "feedback-screenshot.jpg";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
