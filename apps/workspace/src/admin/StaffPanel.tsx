import { useState } from "react";
import { formatRoleLabel, type TampilokaRole } from "../lib/identity-client";
import { adminRequest, type Resources } from "./api";
import { AdminForm, Field, fieldClass, formValue, sectionClass } from "./forms";
import { useAdminData } from "./use-admin-data";

type Scope = { role: TampilokaRole; outletId: string | null; serviceInstanceId: string | null };
type Roster = {
  members: Array<{ id: string; name: string; email: string; status: string }>;
  assignments: Array<Scope & { id: string; userId: string }>;
  invitations: Array<Scope & { id: string; email: string; expiresAt: string }>;
};

const roles: TampilokaRole[] = ["owner", "admin", "manager", "cashier", "kitchen", "staff", "viewer"];

function ScopeFields({ resources }: { resources: Resources }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <Field label="Peran">
        <select name="role" className={fieldClass} defaultValue="staff">
          {roles.map((role) => <option key={role} value={role}>{formatRoleLabel(role)}</option>)}
        </select>
      </Field>
      <Field label="Cakupan outlet">
        <select name="outletId" className={fieldClass}>
          <option value="">Semua outlet</option>
          {resources.outlets.filter((outlet) => outlet.status === "active").map((outlet) =>
            <option key={outlet.id} value={outlet.id}>{outlet.name}</option>)}
        </select>
      </Field>
      <Field label="Cakupan layanan">
        <select name="serviceInstanceId" className={fieldClass}>
          <option value="">Semua layanan</option>
          {resources.services.filter((service) => service.status === "active").map((service) =>
            <option key={service.id} value={service.id}>{service.label}</option>)}
        </select>
      </Field>
    </div>
  );
}

function roleData(form: FormData) {
  return {
    role: formValue(form, "role"),
    outletId: formValue(form, "outletId") || null,
    serviceInstanceId: formValue(form, "serviceInstanceId") || null,
  };
}

function scopeName(scope: Scope, resources: Resources) {
  const outlet = scope.outletId
    ? resources.outlets.find((entry) => entry.id === scope.outletId)?.name ?? "Outlet tidak tersedia"
    : "Semua outlet";
  const service = scope.serviceInstanceId
    ? resources.services.find((entry) => entry.id === scope.serviceInstanceId)?.label ?? "Layanan tidak tersedia"
    : "Semua layanan";
  return `${formatRoleLabel(scope.role)} · ${outlet} · ${service}`;
}

export function StaffPanel({ resources, orgPath }: { resources: Resources; orgPath: string }) {
  const [revision, setRevision] = useState(0);
  const [issuedToken, setIssuedToken] = useState("");
  const roster = useAdminData<Roster>(`${orgPath}/staff`, revision);
  const reload = () => setRevision((value) => value + 1);

  return (
    <div className="space-y-5">
      <section className={sectionClass}>
        <h3 className="type-heading-5">Undang pemilik atau staf</h3>
        <AdminForm reset submitLabel="Buat undangan" submit={async (form) => {
          setIssuedToken("");
          const result = await adminRequest<{ invitation: { token: string } }>(`${orgPath}/invitations`, {
            method: "POST", data: { email: formValue(form, "email"), ...roleData(form) },
          });
          setIssuedToken(result.invitation.token);
          reload();
        }}>
          <Field label="Email penerima">
            <input name="email" type="email" className={fieldClass} required />
          </Field>
          <ScopeFields resources={resources} />
        </AdminForm>
        {issuedToken && (
          <div className="space-y-2 border-t border-zinc-200 pt-3">
            <Field label="Token undangan">
              <input className={fieldClass} value={issuedToken} readOnly onFocus={(event) => event.currentTarget.select()} />
            </Field>
            <p className="text-sm text-zinc-600">Kirim token kepada penerima. Penerima memasukkannya di Notifikasi dengan akun email yang sama dan terverifikasi.</p>
          </div>
        )}
      </section>
      {!roster && <p role="status" className="text-sm text-zinc-600">Memuat anggota…</p>}
      {roster?.error && <p role="alert" className="text-sm text-red-700">{roster.error}</p>}
      {roster?.data && (
        <>
          <section className={sectionClass}>
            <h3 className="type-heading-5">Anggota dan peran</h3>
            {roster.data.members.length === 0 && <p className="text-sm text-zinc-600">Belum ada anggota.</p>}
            {roster.data.members.map((member) => (
              <details key={member.id} className="rounded-lg border border-zinc-200 p-3">
                <summary className="type-label cursor-pointer">
                  <strong>{member.name}</strong> <span className="break-all text-zinc-600">{member.email}</span>
                </summary>
                <div className="mt-3 space-y-3">
                  {roster.data?.assignments.filter((assignment) => assignment.userId === member.id).map((assignment) => (
                    <div key={assignment.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-2">
                      <span className="text-sm">{scopeName(assignment, resources)}</span>
                      <AdminForm submitLabel="Cabut peran" submit={async () => {
                        await adminRequest(`${orgPath}/role-assignments/${encodeURIComponent(assignment.id)}`, { method: "DELETE" });
                        reload();
                      }}>{null}</AdminForm>
                    </div>
                  ))}
                  {member.status === "active" && (
                    <AdminForm submitLabel="Tambahkan peran" submit={async (form) => {
                      await adminRequest(`${orgPath}/role-assignments`, {
                        method: "POST", data: { userId: member.id, ...roleData(form) },
                      });
                      reload();
                    }}>
                      <ScopeFields resources={resources} />
                    </AdminForm>
                  )}
                </div>
              </details>
            ))}
          </section>
          <section className={sectionClass}>
            <h3 className="type-heading-5">Undangan tertunda</h3>
            {roster.data.invitations.length === 0 && <p className="text-sm text-zinc-600">Tidak ada undangan tertunda.</p>}
            {roster.data.invitations.map((invitation) => (
              <div key={invitation.id} className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-2">
                <div className="text-sm">
                  <p className="break-all font-medium">{invitation.email}</p>
                  <p className="text-zinc-600">{scopeName(invitation, resources)}</p>
                  <p className="text-zinc-600">Berlaku hingga {new Date(invitation.expiresAt).toLocaleString("id-ID")}</p>
                </div>
                <AdminForm submitLabel="Cabut undangan" submit={async () => {
                  await adminRequest(`${orgPath}/invitations/${encodeURIComponent(invitation.id)}`, { method: "DELETE" });
                  setIssuedToken("");
                  reload();
                }}>{null}</AdminForm>
              </div>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
