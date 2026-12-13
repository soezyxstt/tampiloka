import { useEffect, useState } from "react";
import { type Capability, type Organization, type Resources } from "./api";
import { DirectoryPanel, OrganizationEditor } from "./DirectoryPanel";
import { EntitlementsPanel, FeedbackPanel } from "./FeaturesPanel";
import { Field, fieldClass, primaryClass, secondaryClass, sectionClass } from "./forms";
import { StaffPanel } from "./StaffPanel";
import { useAdminData } from "./use-admin-data";

const sections: Array<{ id: Capability; label: string }> = [
  { id: "directory", label: "Organisasi dan layanan" },
  { id: "staff", label: "Staf dan undangan" },
  { id: "entitlements", label: "Add-on" },
  { id: "feedback", label: "Kotak masukan" },
];

export function AdminConsole({ capabilities }: { capabilities: Capability[] }) {
  const availableSections = sections.filter((section) => capabilities.includes(section.id));
  const [requestedPanel, setPanel] = useState<Capability>("directory");
  const activePanel = capabilities.includes(requestedPanel) ? requestedPanel : availableSections[0]?.id;
  const [revision, setRevision] = useState(0);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [offset, setOffset] = useState(0);
  const [selected, setSelected] = useState<Organization>();
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [query]);
  const parameters = new URLSearchParams({ q: debouncedQuery, offset: String(offset) });
  const organizations = useAdminData<{ organizations: Organization[]; nextOffset: number | null }>(
    `/organizations?${parameters}`, revision,
  );
  const orgPath = selected ? `/organizations/${encodeURIComponent(selected.id)}` : null;
  const resourcesPath = orgPath && activePanel !== "feedback" ? `${orgPath}/resources` : null;
  const resources = useAdminData<Resources>(resourcesPath, revision);
  const refresh = () => setRevision((value) => value + 1);
  const options = organizations?.data?.organizations ?? [];
  const visibleOptions = selected && !options.some(({ id }) => id === selected.id) ? [selected, ...options] : options;
  const currentOrganization = resources?.data?.organization ?? selected;
  const selectedName = currentOrganization?.name;

  return (
    <div className="space-y-5">
      <section className={sectionClass} aria-label="Pilih organisasi">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Cari organisasi">
            <input type="search" className={fieldClass} maxLength={100} value={query}
              onChange={(event) => { setQuery(event.target.value); setOffset(0); }} />
          </Field>
          <Field label="Organisasi yang dikelola">
            <select className={fieldClass} value={selected?.id ?? ""} onChange={(event) => {
              setSelected(visibleOptions.find((option) => option.id === event.target.value));
            }}>
              <option value="">Pilih organisasi</option>
              {visibleOptions.map((option) => (
                <option key={option.id} value={option.id}>{option.name} ({option.slug})</option>
              ))}
            </select>
          </Field>
        </div>
        {!organizations && <p role="status" className="text-sm text-zinc-600">Memuat organisasi…</p>}
        {organizations?.error && <p role="alert" className="text-sm text-red-700">{organizations.error}</p>}
        {organizations?.data?.organizations.length === 0 && <p className="text-sm text-zinc-600">Tidak ada organisasi yang cocok.</p>}
        {organizations?.data && (offset > 0 || organizations.data.nextOffset !== null) && (
          <div className="flex flex-wrap gap-2">
            <button type="button" className={secondaryClass} disabled={offset === 0}
              onClick={() => setOffset(Math.max(0, offset - 50))}>Sebelumnya</button>
            <button type="button" className={secondaryClass} disabled={organizations.data.nextOffset === null}
              onClick={() => setOffset(organizations.data?.nextOffset ?? offset)}>Berikutnya</button>
          </div>
        )}
        {capabilities.includes("directory") && (
          <details>
            <summary className="type-label cursor-pointer">Organisasi baru</summary>
            <div className="mt-3"><OrganizationEditor changed={(organization) => {
              setSelected(organization);
              setPanel("directory");
              refresh();
            }} /></div>
          </details>
        )}
      </section>

      {orgPath && (
        <section className="space-y-4" aria-label={selectedName ? `Kelola ${selectedName}` : "Kelola organisasi"}>
          <div className="space-y-2">
            <h2 className="type-heading-4">
              {selectedName} <span className="text-sm font-normal text-zinc-600">({currentOrganization?.slug})</span>
            </h2>
            <div className="flex flex-wrap gap-2" aria-label="Bagian administrasi">
              {availableSections.map(({ id, label }) => (
                <button type="button" key={id} className={activePanel === id ? primaryClass : secondaryClass}
                  aria-pressed={activePanel === id}
                  onClick={() => setPanel(id)}>{label}</button>
              ))}
            </div>
          </div>
          {resourcesPath && !resources && <p role="status" className="text-sm text-zinc-600">Memuat detail organisasi…</p>}
          {resources?.error && <p role="alert" className="text-sm text-red-700">{resources.error}</p>}
          {activePanel === "directory" && resources?.data && (
            <DirectoryPanel key={orgPath} orgPath={orgPath} resources={resources.data} changed={refresh} />
          )}
          {activePanel === "staff" && resources?.data && <StaffPanel key={orgPath} orgPath={orgPath} resources={resources.data} />}
          {activePanel === "entitlements" && resources?.data && (
            <EntitlementsPanel key={orgPath} orgPath={orgPath} outlets={resources.data.outlets} />
          )}
          {activePanel === "feedback" && <FeedbackPanel key={orgPath} orgPath={orgPath} />}
        </section>
      )}
    </div>
  );
}
