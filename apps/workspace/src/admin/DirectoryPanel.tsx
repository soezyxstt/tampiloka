import { useState } from "react";
import { adminRequest, type Organization, type Outlet, type Resources, type Service } from "./api";
import { AdminForm, Field, StatusField, fieldClass, formValue, sectionClass } from "./forms";
import { useAdminData } from "./use-admin-data";

const serviceTypes = ["cafe", "commerce", "operations", "booking", "school", "temura"];

export function OrganizationEditor({ organization, changed }: {
  organization?: Organization;
  changed: (organization: Organization) => void;
}) {
  return (
    <AdminForm className={sectionClass} submitLabel={organization ? "Simpan organisasi" : "Buat organisasi"}
      reset={!organization} submit={async (form) => {
        const input = { name: formValue(form, "name") };
        const result = await adminRequest<{ organization: Organization }>(
          organization ? `/organizations/${encodeURIComponent(organization.id)}` : "/organizations",
          organization
            ? { method: "PATCH", data: { ...input, status: formValue(form, "status") } }
            : { method: "POST", data: { ...input, slug: formValue(form, "slug") } },
        );
        changed(result.organization);
      }}>
      <Field label="Nama organisasi">
        <input className={fieldClass} name="name" defaultValue={organization?.name} required minLength={2} maxLength={100} />
      </Field>
      {organization ? <StatusField status={organization.status} /> : (
        <Field label="Slug organisasi">
          <input className={fieldClass} name="slug" required minLength={2} maxLength={64} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" />
        </Field>
      )}
    </AdminForm>
  );
}

type DirectoryProps = { orgPath: string; changed: () => void };

function OutletEditor({ outlet, orgPath, changed }: DirectoryProps & { outlet?: Outlet }) {
  return (
    <AdminForm reset={!outlet} submitLabel={outlet ? "Simpan outlet" : "Tambah outlet"} submit={async (form) => {
      const input = { name: formValue(form, "name"), timezone: formValue(form, "timezone") };
      await adminRequest(
        outlet ? `${orgPath}/outlets/${encodeURIComponent(outlet.id)}` : `${orgPath}/outlets`,
        outlet
          ? { method: "PATCH", data: { ...input, status: formValue(form, "status") } }
          : { method: "POST", data: { ...input, slug: formValue(form, "slug") } },
      );
      changed();
    }}>
      <Field label="Nama outlet">
        <input className={fieldClass} name="name" defaultValue={outlet?.name} required minLength={2} maxLength={100} />
      </Field>
      {!outlet && (
        <Field label="Slug outlet">
          <input className={fieldClass} name="slug" required minLength={2} maxLength={64} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" />
        </Field>
      )}
      <Field label="Zona waktu">
        <input className={fieldClass} name="timezone" defaultValue={outlet?.timezone ?? "Asia/Jakarta"} required />
      </Field>
      {outlet && <StatusField status={outlet.status} />}
    </AdminForm>
  );
}

function GeofenceEditor({ outlet, orgPath, changed }: DirectoryProps & { outlet: Outlet }) {
  const path = `${orgPath}/outlets/${encodeURIComponent(outlet.id)}/geofence`;
  return (
    <div className="mt-4 space-y-3 border-t border-zinc-200 pt-4">
      <h4 className="type-label-lg">Geofence</h4>
      <AdminForm submitLabel="Simpan geofence" key={JSON.stringify(outlet.geofence)} submit={async (form) => {
        await adminRequest(path, { method: "PUT", data: {
          latitude: Number(formValue(form, "latitude")),
          longitude: Number(formValue(form, "longitude")),
          radiusMeters: Number(formValue(form, "radiusMeters")),
        } });
        changed();
      }}>
        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Lintang">
            <input className={fieldClass} type="number" name="latitude" min={-90} max={90} step="any"
              defaultValue={outlet.geofence?.latitude} required />
          </Field>
          <Field label="Bujur">
            <input className={fieldClass} type="number" name="longitude" min={-180} max={180} step="any"
              defaultValue={outlet.geofence?.longitude} required />
          </Field>
          <Field label="Radius dalam meter">
            <input className={fieldClass} type="number" name="radiusMeters" min={1} max={10_000}
              defaultValue={outlet.geofence?.radiusMeters} required />
          </Field>
        </div>
      </AdminForm>
      {outlet.geofence && (
        <AdminForm submitLabel="Hapus geofence" submit={async () => {
          await adminRequest(path, { method: "PUT", data: null });
          changed();
        }}>{null}</AdminForm>
      )}
    </div>
  );
}

function ServiceEditor({ service, orgPath, changed }: DirectoryProps & { service?: Service }) {
  return (
    <AdminForm submitLabel={service ? "Simpan layanan" : "Tambah layanan"} reset={!service} submit={async (form) => {
      const input = { label: formValue(form, "label"), baseUrl: formValue(form, "baseUrl") };
      await adminRequest(
        service ? `${orgPath}/services/${encodeURIComponent(service.id)}` : `${orgPath}/services`,
        service
          ? { method: "PATCH", data: { ...input, status: formValue(form, "status") } }
          : { method: "POST", data: { ...input, serviceType: formValue(form, "serviceType") } },
      );
      changed();
    }}>
      {!service && (
        <Field label="Jenis layanan">
          <select className={fieldClass} name="serviceType">
            {serviceTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </Field>
      )}
      <Field label="Nama layanan">
        <input className={fieldClass} name="label" defaultValue={service?.label} required minLength={2} maxLength={100} />
      </Field>
      <Field label="URL layanan">
        <input className={fieldClass} name="baseUrl" type="url" defaultValue={service?.baseUrl ?? undefined} required />
      </Field>
      {service && <StatusField status={service.status} />}
    </AdminForm>
  );
}

function ServiceDomains({ orgPath, service }: { orgPath: string; service: Service }) {
  const [revision, setRevision] = useState(0);
  const path = `${orgPath}/services/${encodeURIComponent(service.id)}/domains`;
  const loaded = useAdminData<{ domains: Array<{ hostname: string }> }>(path, revision);
  return (
    <div className="mt-4 space-y-3 border-t border-zinc-200 pt-4">
      <h4 className="type-label-lg">Domain khusus</h4>
      <p className="text-sm text-zinc-600">Pendaftaran mencatat domain untuk penyiapan DNS dan hosting.</p>
      {loaded?.error && <p role="alert" className="text-sm text-red-700">{loaded.error}</p>}
      {!loaded && <p role="status" className="text-sm text-zinc-600">Memuat domain…</p>}
      {loaded?.data?.domains.map(({ hostname }) => (
        <div key={hostname} className="flex flex-wrap items-start justify-between gap-2 border-b border-zinc-100 pb-2">
          <span className="break-all text-sm">{hostname}</span>
          <AdminForm submitLabel="Hapus domain" submit={async () => {
            await adminRequest(`${path}/${encodeURIComponent(hostname)}`, { method: "DELETE" });
            setRevision((value) => value + 1);
          }}>{null}</AdminForm>
        </div>
      ))}
      <AdminForm reset submitLabel="Daftarkan domain" submit={async (form) => {
        await adminRequest(path, { method: "POST", data: { hostname: formValue(form, "hostname") } });
        setRevision((value) => value + 1);
      }}>
        <Field label="Nama domain">
          <input className={fieldClass} name="hostname" placeholder="layanan.example.com" maxLength={253} required />
        </Field>
      </AdminForm>
    </div>
  );
}

function ServiceDetails({ service, orgPath, changed }: DirectoryProps & { service: Service }) {
  const [opened, setOpened] = useState(false);
  return (
    <details
      className="rounded-lg border border-zinc-200 p-3"
      onToggle={(event) => {
        if (event.currentTarget.open) setOpened(true);
      }}
    >
      <summary className="type-label cursor-pointer">{service.label}</summary>
      {opened && (
        <div className="mt-3">
          <ServiceEditor service={service} orgPath={orgPath} changed={changed} />
          <ServiceDomains service={service} orgPath={orgPath} />
        </div>
      )}
    </details>
  );
}

export function DirectoryPanel({ resources, orgPath, changed }: DirectoryProps & { resources: Resources }) {
  return (
    <div className="space-y-5">
      <OrganizationEditor organization={resources.organization} changed={changed} />
      <section className={sectionClass}>
        <h3 className="type-heading-5">Outlet</h3>
        {resources.outlets.map((outlet) => (
          <details key={outlet.id} className="rounded-lg border border-zinc-200 p-3">
            <summary className="type-label cursor-pointer">{outlet.name}</summary>
            <div className="mt-3">
              <OutletEditor outlet={outlet} orgPath={orgPath} changed={changed} />
              <GeofenceEditor outlet={outlet} orgPath={orgPath} changed={changed} />
            </div>
          </details>
        ))}
        <details className="rounded-lg border border-zinc-200 p-3">
          <summary className="type-label cursor-pointer">Outlet baru</summary>
          <div className="mt-3"><OutletEditor orgPath={orgPath} changed={changed} /></div>
        </details>
      </section>
      <section className={sectionClass}>
        <h3 className="type-heading-5">Instans layanan</h3>
        {resources.services.map((service) => (
          <ServiceDetails key={service.id} service={service} orgPath={orgPath} changed={changed} />
        ))}
        <details className="rounded-lg border border-zinc-200 p-3">
          <summary className="type-label cursor-pointer">Layanan baru</summary>
          <div className="mt-3"><ServiceEditor orgPath={orgPath} changed={changed} /></div>
        </details>
      </section>
    </div>
  );
}
