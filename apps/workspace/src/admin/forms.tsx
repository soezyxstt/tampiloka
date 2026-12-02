import { cloneElement, useId, useState, type FormEvent, type ReactElement, type ReactNode } from "react";
import type { EntityStatus } from "./api";

export const fieldClass = "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800";
export const primaryClass = "min-h-10 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white hover:bg-zinc-700 disabled:opacity-50";
export const secondaryClass = "min-h-10 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-50 disabled:opacity-50";
export const sectionClass = "space-y-3 rounded-xl border border-zinc-200 bg-white p-4 sm:p-5";

export function Field({ label, children }: { label: string; children: ReactElement<{ id?: string }> }) {
  const id = useId();
  return (
    <div className="min-w-0 space-y-1 text-sm font-medium text-zinc-700">
      <label className="block" htmlFor={id}>{label}</label>
      {cloneElement(children, { id })}
    </div>
  );
}

export function AdminForm({
  children, submitLabel, submit, reset = false, successMessage = "Tersimpan.", className,
}: {
  children: ReactNode;
  submitLabel: string;
  submit: (data: FormData) => Promise<void>;
  reset?: boolean;
  successMessage?: string;
  className?: string;
}) {
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<{ error: boolean; message: string }>();
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSaving(true);
    setResult(undefined);
    try {
      await submit(new FormData(form));
      if (reset) form.reset();
      setResult({ error: false, message: successMessage });
    } catch (error) {
      setResult({ error: true, message: error instanceof Error ? error.message : "Penyimpanan gagal." });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <fieldset disabled={saving} className="space-y-3">
        {children}
        <div className="flex flex-wrap items-center gap-2">
          <button type="submit" className={primaryClass}>{saving ? "Menyimpan…" : submitLabel}</button>
          {result && (
            <p role={result.error ? "alert" : "status"} className={`text-sm ${result.error ? "text-red-700" : "text-emerald-700"}`}>
              {result.message}
            </p>
          )}
        </div>
      </fieldset>
    </form>
  );
}

export function StatusField({ status }: { status: EntityStatus }) {
  return (
    <Field label="Status">
      <select name="status" className={fieldClass} defaultValue={status}>
        <option value="active">Aktif</option>
        <option value="suspended">Ditangguhkan</option>
        <option value="archived">Diarsipkan</option>
      </select>
    </Field>
  );
}

export function formValue(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Data gagal dimuat.";
}
