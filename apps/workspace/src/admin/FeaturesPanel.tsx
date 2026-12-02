import { useState } from "react";
import { adminRequest, downloadFeedbackScreenshot, type Outlet } from "./api";
import { AdminForm, Field, fieldClass, formValue, secondaryClass, sectionClass } from "./forms";
import { useAdminData } from "./use-admin-data";

const attendanceCode = "selfie-attendance";
type Entitlement = { code: string; enabled: boolean };
type EntitlementSettings = {
  organization: Entitlement[];
  outlets: Array<Entitlement & { outletId: string }>;
};

export function EntitlementsPanel({ orgPath, outlets }: { orgPath: string; outlets: Outlet[] }) {
  const [revision, setRevision] = useState(0);
  const [outletId, setOutletId] = useState("");
  const path = `${orgPath}/entitlements`;
  const loaded = useAdminData<EntitlementSettings>(path, revision);
  const organization = loaded?.data?.organization.find((entry) => entry.code === attendanceCode);
  const outlet = loaded?.data?.outlets.find((entry) => entry.outletId === outletId && entry.code === attendanceCode);
  const config = outletId ? outlet : organization;
  const enabled = config?.enabled ?? (outletId ? organization?.enabled : false) ?? false;

  return (
    <section className={sectionClass}>
      <h3 className="type-heading-5">Presensi swafoto</h3>
      <Field label="Cakupan add-on">
        <select className={fieldClass} value={outletId} onChange={(event) => setOutletId(event.target.value)}>
          <option value="">Organisasi</option>
          {outlets.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}
        </select>
      </Field>
      {!loaded && <p role="status" className="text-sm text-zinc-600">Memuat pengaturan…</p>}
      {loaded?.error && <p role="alert" className="text-sm text-red-700">{loaded.error}</p>}
      {loaded?.data && (
        <AdminForm submitLabel="Simpan add-on" key={`${outletId}:${config?.enabled}`} submit={async (form) => {
          const value = formValue(form, "enabled");
          await adminRequest(path, {
            method: "PUT",
            data: { outletId: outletId || null, code: attendanceCode, enabled: value === "" ? null : value === "true" },
          });
          setRevision((previous) => previous + 1);
        }}>
          <p className="text-sm text-zinc-600">Status saat ini {enabled ? "aktif" : "nonaktif"}.</p>
          <Field label="Pengaturan presensi swafoto">
            <select name="enabled" className={fieldClass} defaultValue={config ? String(config.enabled) : ""}>
              <option value="">{outletId ? "Ikuti pengaturan organisasi" : "Gunakan nilai bawaan nonaktif"}</option>
              <option value="true">Aktifkan</option>
              <option value="false">Nonaktifkan</option>
            </select>
          </Field>
        </AdminForm>
      )}
    </section>
  );
}

type Feedback = {
  id: string; source: "web" | "mobile" | "desktop"; message: string; createdAt: string; resolvedAt: string | null;
  sender: { name: string; email: string } | null;
  appVersion: string | null;
  device: { os: string; osVersion?: string; model?: string } | null;
  screenshotAvailable: boolean;
};
const sourceLabel: Record<Feedback["source"], string> = { web: "Web", mobile: "Seluler", desktop: "Desktop" };

export function FeedbackPanel({ orgPath }: { orgPath: string }) {
  const [revision, setRevision] = useState(0);
  const [status, setStatus] = useState("open");
  const [offset, setOffset] = useState(0);
  const path = `${orgPath}/feedback`;
  const loaded = useAdminData<{ feedback: Feedback[]; nextOffset: number | null }>(
    `${path}?status=${status}&offset=${offset}`, revision,
  );

  return (
    <section className={sectionClass}>
      <Field label="Status masukan">
        <select className={fieldClass} value={status} onChange={(event) => { setStatus(event.target.value); setOffset(0); }}>
          <option value="open">Terbuka</option>
          <option value="resolved">Selesai</option>
          <option value="all">Semua</option>
        </select>
      </Field>
      {!loaded && <p role="status" className="text-sm text-zinc-600">Memuat masukan…</p>}
      {loaded?.error && <p role="alert" className="text-sm text-red-700">{loaded.error}</p>}
      {loaded?.data?.feedback.length === 0 && <p className="text-sm text-zinc-600">Tidak ada masukan dengan status ini.</p>}
      {loaded?.data?.feedback.map((item) => (
        <article className="space-y-2 border-t border-zinc-200 pt-3" key={item.id}>
          <p className="break-all text-sm text-zinc-600">
            {sourceLabel[item.source]} · {new Date(item.createdAt).toLocaleString("id-ID")}
            {item.sender && ` · ${item.sender.name} (${item.sender.email})`}
          </p>
          <p className="whitespace-pre-wrap break-words text-sm">{item.message}</p>
          {(item.appVersion || item.device) && (
            <p className="break-words text-sm text-zinc-600">
              {[item.appVersion, item.device?.os, item.device?.osVersion, item.device?.model].filter(Boolean).join(" · ")}
            </p>
          )}
          {item.screenshotAvailable && (
            <AdminForm submitLabel="Unduh tangkapan layar" successMessage="Unduhan dimulai."
              submit={() => downloadFeedbackScreenshot(orgPath, item.id)}>
              {null}
            </AdminForm>
          )}
          <AdminForm submitLabel={item.resolvedAt ? "Buka kembali" : "Tandai selesai"} submit={async () => {
            await adminRequest(`${path}/${encodeURIComponent(item.id)}`, {
              method: "PATCH", data: { resolved: !item.resolvedAt },
            });
            setRevision((value) => value + 1);
          }}>{null}</AdminForm>
        </article>
      ))}
      {loaded?.data && (offset > 0 || loaded.data.nextOffset !== null) && (
        <div className="flex gap-2">
          <button type="button" className={secondaryClass} disabled={offset === 0}
            onClick={() => setOffset(Math.max(0, offset - 50))}>Sebelumnya</button>
          <button type="button" className={secondaryClass} disabled={loaded.data.nextOffset === null}
            onClick={() => setOffset(loaded.data?.nextOffset ?? offset)}>Berikutnya</button>
        </div>
      )}
    </section>
  );
}
