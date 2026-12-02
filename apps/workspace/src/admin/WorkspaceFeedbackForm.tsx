import type { WorkspaceEntry } from "../lib/identity-client";
import { sendWorkspaceFeedback } from "./api";
import { AdminForm, Field, fieldClass, formValue, sectionClass } from "./forms";

export function WorkspaceFeedbackForm({ workspaces }: { workspaces: WorkspaceEntry[] }) {
  if (workspaces.length === 0) return null;
  return (
    <section className={`mt-5 ${sectionClass}`}>
      <h2 className="type-heading-5">Kirim masukan</h2>
      <AdminForm reset submitLabel="Kirim ke Tampiloka" successMessage="Masukan terkirim." submit={async (form) => {
        await sendWorkspaceFeedback(formValue(form, "organizationId"), formValue(form, "message"));
      }}>
        <Field label="Organisasi untuk masukan">
          <select name="organizationId" className={fieldClass} required>
            {workspaces.map(({ organization }) => <option key={organization.id} value={organization.id}>{organization.name}</option>)}
          </select>
        </Field>
        <Field label="Masukan">
          <textarea name="message" className={fieldClass} required maxLength={2_000} rows={4} />
        </Field>
      </AdminForm>
    </section>
  );
}
