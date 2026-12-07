import { Lock } from "lucide-react";
import type { DocsLocale } from "@/lib/docs/types";
import {
  MarkerDefs,
  SvgArrow,
  SvgBadge,
  SvgDiagram,
  SvgLabel,
  SvgNode,
  pick,
} from "./shared";

/* ── onboarding-pipeline ───────────────────────────────────────────────── */

export function OnboardingPipeline({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  const row1 = [
    {
      cmd: "onboard-cafe-client",
      flag: "--dry-run",
      note: t("rencana saja, tanpa menulis", "plan only, writes nothing"),
      gate: t("DRY-RUN", "DRY-RUN"),
      gateFill: "#fef3c7", gateStroke: "#f59e0b", gateText: "#92400e",
    },
    {
      cmd: "onboard-cafe-client",
      flag: "--apply",
      note: t("tulis tenant & owner", "writes tenant & owner"),
      gate: t("APPLY", "APPLY"),
      gateFill: "#dcfce7", gateStroke: "#22c55e", gateText: "#15803d",
    },
    {
      cmd: "tampiloka new-cafe",
      flag: "",
      note: t("provisioning awal outlet", "initial outlet provisioning"),
      gate: t("BARU", "NEW"),
      gateFill: "#eff6ff", gateStroke: "#3b82f6", gateText: "#1d4ed8",
    },
    {
      cmd: "tampiloka doctor",
      flag: "",
      note: t("cek semua layanan", "checks every service"),
      gate: t("CEK", "CHECK"),
      gateFill: "#eff6ff", gateStroke: "#3b82f6", gateText: "#1d4ed8",
    },
  ];
  const row2 = [
    {
      cmd: "tampiloka deploy",
      flag: "--dry-run",
      note: t("pratinjau perubahan", "preview the changes"),
      gate: t("DRY-RUN", "DRY-RUN"),
      gateFill: "#fef3c7", gateStroke: "#f59e0b", gateText: "#92400e",
      n: 5,
    },
    {
      cmd: "tampiloka deploy",
      flag: "--preflight",
      note: t("validasi env & secret", "validates env & secrets"),
      gate: t("PREFLIGHT", "PREFLIGHT"),
      gateFill: "#fef3c7", gateStroke: "#f59e0b", gateText: "#92400e",
      n: 6,
    },
    {
      cmd: "tampiloka deploy",
      flag: "--env production",
      note: "--confirm-production",
      gate: t("KONFIRMASI", "CONFIRM"),
      gateFill: "#fee2e2", gateStroke: "#ef4444", gateText: "#991b1b",
      n: 7,
    },
    {
      cmd: "GET /api/v1/deployment",
      flag: "verified: true",
      note: t("verifikasi tenant hidup", "verifies the tenant is live"),
      gate: t("TERVERIFIKASI", "VERIFIED"),
      gateFill: "#dcfce7", gateStroke: "#22c55e", gateText: "#15803d",
      n: 8,
    },
  ] as const;

  const renderNode = (
    stage: (typeof row1)[number] | (typeof row2)[number],
    x: number,
    y: number,
    n: number,
  ) => (
    <g key={`${stage.cmd}-${stage.flag}-${n}`}>
      <SvgNode
        x={x} y={y} w={208} h={104}
        title={stage.cmd}
        lines={[
          ...(stage.flag ? [stage.flag] : []),
          stage.note,
        ]}
        fill="#ffffff"
        stroke={stage.gateStroke}
        titleSize={stage.cmd.length > 18 ? 12 : 14.5}
        lineSize={11}
        monoTitle
        monoLines={stage.flag === "verified: true"}
      />
      <SvgBadge cx={x + 14} cy={y} n={n} fill={stage.gateStroke} />
      {/* safety gate chip */}
      <rect x={x + 44} y={y + 112} width={120} height={24} rx={12} fill={stage.gateFill} stroke={stage.gateStroke} strokeWidth={1.4} />
      <text x={x + 104} y={y + 128} textAnchor="middle" fill={stage.gateText} fontSize={10.5} fontWeight={800}>
        {stage.gate}
      </text>
      <path d={`M ${x + 104} ${y + 104} L ${x + 104} ${y + 112}`} stroke={stage.gateStroke} strokeWidth={1.6} />
    </g>
  );

  return (
    <SvgDiagram
      viewBox="0 0 960 372"
      label={t(
        "Pipeline onboarding klien tujuh tahap dari dry-run hingga verifikasi deployment, dengan gerbang keamanan di setiap langkah.",
        "The seven-stage client onboarding pipeline from dry-run to deployment verification, with safety gates at every step.",
      )}
      minWidth={720}
    >
      <MarkerDefs idPrefix="onb" />
      {row1.map((stage, i) => renderNode(stage, 16 + i * 236, 24, i + 1))}
      {/* Deeper stage notes under row 1 are omitted: chevrons carry the order */}
      <SvgLabel x={480} y={170} text={t("setiap gerbang harus lulus sebelum lanjut", "every gate must pass before moving on")} size={11.5} weight={700} fill="#64748b" />
      {row2.map((stage, i) => renderNode(stage, 16 + (3 - i) * 236, 196, stage.n))}
      {/* Row 1 arrows L→R */}
      {[0, 1, 2].map((i) => (
        <SvgArrow key={`r1-${i}`} idPrefix="onb" d={`M ${228 + i * 236} 76 L ${246 + i * 236} 76`} color="green" width={2.6} />
      ))}
      {/* Down the right side */}
      <SvgArrow idPrefix="onb" d="M 828 160 L 828 188" color="green" width={2.6} />
      {/* Row 2 arrows R→L */}
      {[0, 1, 2].map((i) => (
        <SvgArrow key={`r2-${i}`} idPrefix="onb" d={`M ${722 - i * 236} 248 L ${704 - i * 236} 248`} color="green" width={2.6} />
      ))}
      <SvgLabel x={480} y={360} text={t("Urutan baca: kiri → kanan, lalu kanan → kiri. Tanpa lulus doctor/preflight, deploy produksi tidak jalan.", "Read order: left → right, then right → left. Without passing doctor/preflight, production deploy never runs.")} size={11.5} weight={600} fill="#475569" />
    </SvgDiagram>
  );
}

/* ── infisical-folder-map ──────────────────────────────────────────────── */

function DrawnLock({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M ${x + 5} ${y + 8} v-3 a5 5 0 0 1 10 0 v3`} fill="none" stroke="#ffffff" strokeWidth={2.4} />
      <rect x={x} y={y + 8} width={20} height={15} rx={3} fill="#ffffff" />
      <circle cx={x + 10} cy={y + 15.5} r={2.4} fill="#dc2626" />
    </g>
  );
}

export function InfisicalFolderMap({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  const folders = [
    { path: "/platform", note: t("infra bersama", "shared infra") },
    { path: "/identity", note: "auth.tampiloka.site" },
    { path: "/portal", note: t("app + PKCE", "app + PKCE") },
    { path: "/native", note: t("kunci rilis APK/Tauri", "APK/Tauri release keys") },
    { path: "/clients/<client>/<outlet>", note: t("DB · R2 · secret outlet", "DB · R2 · outlet secrets") },
  ];
  const repos = [
    { name: "tampiloka-core", note: t("backend & CLI", "backend & CLI") },
    { name: "tampiloka-app", note: t("Android & Windows Tauri", "Android & Windows Tauri") },
    { name: "tampiloka", note: t("web & portal publik", "web & public portal") },
  ];
  return (
    <div>
      <SvgDiagram
        viewBox="0 0 960 472"
        label={t(
          "Peta folder Infisical Tampiloka yang disinkronkan script sync-prod-to-github.mjs ke tiga repo GitHub, dengan kunci operator-only yang tidak pernah ikut tersinkron.",
          "Map of Infisical Tampiloka folders synced by sync-prod-to-github.mjs to three GitHub repos, with operator-only keys that never sync.",
        )}
        minWidth={680}
      >
        <MarkerDefs idPrefix="inf" />
        <SvgLabel x={24} y={30} text="INFISICAL · Tampiloka" size={12} weight={800} anchor="start" fill="#15803d" letterSpacing={1} />
        {/* Root + tree */}
        <SvgNode x={24} y={44} w={170} h={52} title="Tampiloka" lines={[]} fill="#0f172a" stroke="#0f172a" titleFill="#ffffff" titleSize={16} />
        {folders.map((folder, i) => {
          const y = 116 + i * 58;
          return (
            <g key={folder.path}>
              <path d={`M 60 96 L 60 ${y + 23} L 84 ${y + 23}`} fill="none" stroke="#94a3b8" strokeWidth={1.8} />
              <SvgNode
                x={86} y={y} w={252} h={46}
                title={folder.path}
                lines={[]}
                fill={i === folders.length - 1 ? "#f0fdf4" : "#ffffff"}
                stroke={i === folders.length - 1 ? "#22c55e" : "#cbd5e1"}
                titleSize={folder.path.length > 20 ? 12 : 13.5}
                monoTitle
              />
              <SvgLabel x={348} y={y + 28} text={folder.note} size={10.5} weight={600} anchor="start" fill="#64748b" />
            </g>
          );
        })}

        {/* Sync script */}
        <SvgNode
          x={506} y={168} w={196} h={116}
          title="sync-prod-to"
          lines={["github.mjs", t("fan-out per folder", "fan-out per folder")]}
          fill="#eff6ff" stroke="#3b82f6" titleSize={14} lineSize={11.5} monoTitle monoLines
        />
        <SvgArrow idPrefix="inf" d="M 468 226 L 500 226" color="blue" width={2.4} />

        {/* Repos */}
        {repos.map((repo, i) => {
          const y = 76 + i * 90;
          return (
            <g key={repo.name}>
              <SvgArrow idPrefix="inf" d={`M 702 226 Q 736 226 758 ${y + 30}`} color="blue" width={2.4} />
              <SvgNode x={764} y={y} w={176} h={60} title={repo.name} lines={[repo.note]} fill="#ffffff" stroke="#3b82f6" titleSize={13.5} lineSize={10.5} />
            </g>
          );
        })}
        <SvgLabel x={852} y={62} text={t("GitHub Actions secrets", "GitHub Actions secrets")} size={11.5} weight={800} fill="#1d4ed8" />

        {/* Operator-only lock callout (below the tree; never part of the sync fan-out) */}
        <rect x={24} y={406} width={700} height={54} rx={14} fill="#fef2f2" stroke="#ef4444" strokeWidth={1.8} />
        <rect x={40} y={415} width={36} height={36} rx={10} fill="#dc2626" />
        <DrawnLock x={48} y={423} />
        <text x={92} y={430} fill="#991b1b" fontSize={13} fontWeight={800}>
          {t("Operator-only: tidak pernah sync ke GitHub", "Operator-only: never syncs to GitHub")}
        </text>
        <text x={92} y={449} fill="#475569" fontSize={11} fontFamily="ui-monospace, Menlo, monospace" fontWeight={600}>
          {"TAMPILOKA_CAFE_PRODUCTION_DEPLOY_TOKEN · TAMPILOKA_TURSO_PLATFORM_TOKEN"}
        </text>
      </SvgDiagram>
      <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
        <Lock aria-hidden="true" className="h-3.5 w-3.5 text-red-600" />
        {t(
          "Hanya nama kunci yang ditampilkan di sini; nilai secret tidak ditulis di dokumentasi atau repo.",
          "Only key names are shown here; secret values aren't written in docs or repos.",
        )}
      </p>
    </div>
  );
}

/* ── admin-capabilities ────────────────────────────────────────────────── */

export function AdminCapabilities({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  const caps = [
    { name: "directory", desc: t("direktori outlet & staf", "outlet & staff directory") },
    { name: "staff", desc: t("kelola akun staf", "manage staff accounts") },
    { name: "entitlements", desc: t("hak fitur per tenant", "per-tenant feature entitlements") },
    { name: "feedback", desc: t("triage feedback pengguna", "user feedback triage") },
  ];
  return (
    <SvgDiagram
      viewBox="0 0 960 378"
      label={t(
        "Perintah provision:admin memberi empat kemampuan Identity Admin API (directory, staff, entitlements, dan feedback), terpisah dari allowlist CMS.",
        "The provision:admin command grants four Identity Admin API capabilities (directory, staff, entitlements, and feedback), separate from the CMS allowlist.",
      )}
      minWidth={680}
    >
      <MarkerDefs idPrefix="adm" />
      {/* Command */}
      <SvgNode
        x={24} y={120} w={252} h={128}
        title="provision:admin"
        lines={["-- <email> <capabilities>", t("contoh: directory staff", "e.g. directory staff")]}
        fill="#0f172a" stroke="#0f172a" titleFill="#ffffff" subFill="#cbd5e1"
        titleSize={19} lineSize={12} monoTitle monoLines
      />
      <SvgLabel x={150} y={100} text={t("OPERATOR MENJALANKAN", "OPERATOR RUNS")} size={11} weight={800} fill="#15803d" letterSpacing={1.2} />
      <SvgLabel x={150} y={278} text={t("email = operator internal", "email = internal operator")} size={11} weight={600} fill="#64748b" mono />

      {/* Capability arrows + boxes */}
      {caps.map((cap, i) => {
        const y = 30 + i * 74;
        return (
          <g key={cap.name}>
            <SvgArrow idPrefix="adm" d={`M 276 184 Q 356 184 396 ${y + 30}`} color="green" width={2.4} />
            <SvgNode x={402} y={y} w={252} h={60} title={cap.name} lines={[cap.desc]} fill="#f0fdf4" stroke="#22c55e" titleSize={16} lineSize={11.5} monoTitle />
            <SvgBadge cx={402} cy={y + 30} n={i + 1} fill="#15803d" />
          </g>
        );
      })}
      <SvgLabel x={528} y={24} text={t("IDENTITY ADMIN API (4 KEMAMPUAN)", "IDENTITY ADMIN API (4 CAPABILITIES)")} size={11.5} weight={800} fill="#15803d" letterSpacing={1} />

      {/* Separate CMS allowlist */}
      <rect x={696} y={88} width={240} height={150} rx={16} fill="#f8fafc" stroke="#94a3b8" strokeWidth={1.8} strokeDasharray="7 5" />
      <SvgLabel x={816} y={118} text="CMS" size={13} weight={800} mono fill="#475569" />
      <SvgLabel x={816} y={142} text="ADMIN_EMAIL_ALLOWLIST" size={11.5} weight={700} mono fill="#334155" />
      <SvgLabel x={816} y={168} text={t("hanya CMS (form/admin web)", "CMS only (web forms/admin)")} size={11} weight={600} fill="#64748b" />
      <SvgLabel x={816} y={188} text={t("bukan Identity Admin API", "not the Identity Admin API")} size={11} weight={600} fill="#64748b" />
      <SvgLabel x={816} y={218} text={t("dua daftar, dua tujuan", "two lists, two purposes")} size={11} weight={800} fill="#991b1b" />
      <path d="M 662 150 L 690 178 M 690 150 L 662 178" stroke="#dc2626" strokeWidth={4} strokeLinecap="round" />
      <SvgLabel x={676} y={200} text={t("terpisah", "separate")} size={10.5} weight={800} fill="#b91c1c" />
      <SvgArrow idPrefix="adm" d="M 654 282 Q 760 282 816 250" color="slate" dashed width={1.6} opacity={0.7} />

      <rect x={24} y={326} width={912} height={44} rx={12} fill="#0f172a" />
      <text x={480} y={353} textAnchor="middle" fill="#ffffff" fontSize={13} fontWeight={700}>
        {t(
          "Operator diberi izin eksplisit per kapabilitas; tidak ada akses “admin untuk semua” secara otomatis.",
          "Operators receive explicit per-capability grants; there's no automatic “admin for everything”.",
        )}
      </text>
    </SvgDiagram>
  );
}

/* ── incident-decision-tree ────────────────────────────────────────────── */

export function IncidentDecisionTree({ locale }: { locale: DocsLocale }) {
  const t = (id: string, en: string) => pick(locale, { id, en });
  const probes = [
    {
      url: "auth.tampiloka.site/ready",
      title: t("Identity siap?", "Identity ready?"),
      fail: t("Gagal → periksa Identity & DB auth", "Fail → check Identity & auth DB"),
    },
    {
      url: "app.tampiloka.site",
      title: t("Portal bisa dibuka?", "Portal loads?"),
      fail: t("Gagal → periksa deploy Portal", "Fail → check the Portal deploy"),
    },
    {
      url: "<client>.clients.tampiloka.site/health",
      title: t("Tenant sehat?", "Tenant healthy?"),
      fail: t("Gagal → periksa binding CafeBackend outlet itu", "Fail → check that outlet's CafeBackend binding"),
    },
    {
      url: "GET /api/v1/deployment",
      title: t("Versi & tenant benar?", "Right version & tenant?"),
      fail: t("Tidak cocok → salah tenant/versi, rollback", "Mismatch → wrong tenant/version, roll back"),
    },
  ];
  return (
    <SvgDiagram
      viewBox="0 0 960 520"
      label={t(
        "Pohon keputusan insiden: empat probe berurutan dari Identity hingga deployment, lalu pemulihan Turso PITR ke generasi DB baru dan rollback bila perlu.",
        "Incident decision tree: four sequential probes from Identity to deployment, then Turso PITR recovery to a new DB generation and rollback if needed.",
      )}
      minWidth={680}
    >
      <MarkerDefs idPrefix="inc" />
      {probes.map((probe, i) => {
        const y = 28 + i * 92;
        return (
          <g key={probe.url}>
            <SvgNode
              x={300} y={y} w={320} h={68}
              title={probe.title}
              lines={[probe.url]}
              fill="#ffffff" stroke="#3b82f6"
              titleSize={15} lineSize={11.5} monoLines
            />
            <SvgBadge cx={300} cy={y + 34} n={i + 1} fill="#2563eb" />
            {/* OK down arrow */}
            {i < probes.length - 1 ? (
              <>
                <SvgArrow idPrefix="inc" d={`M 460 ${y + 68} L 460 ${y + 88}`} color="green" width={2.6} />
                <SvgLabel x={474} y={y + 83} text="OK" size={11} weight={800} mono anchor="start" fill="#15803d" />
              </>
            ) : (
              <SvgArrow idPrefix="inc" d={`M 460 ${y + 68} L 460 ${y + 90}`} color="green" width={2.6} />
            )}
            {/* Fail branch */}
            <SvgArrow idPrefix="inc" d={`M 620 ${y + 34} L 686 ${y + 34}`} color="red" width={2.2} />
            <rect x={692} y={y + 8} width={248} height={52} rx={10} fill="#fef2f2" stroke="#fecaca" strokeWidth={1.4} />
            <SvgLabel x={706} y={y + 30} text={probe.fail.split("→")[0]?.trim() + " →"} size={11} weight={800} anchor="start" fill="#b91c1c" />
            <SvgLabel x={706} y={y + 48} text={probe.fail.split("→")[1]?.trim().slice(0, 34) ?? ""} size={10.5} weight={600} anchor="start" fill="#7f1d1d" />
            <SvgLabel x={664} y={y + 24} text={t("gagal", "fail")} size={10} weight={800} fill="#b91c1c" />
          </g>
        );
      })}

      {/* Recovery lane */}
      <rect x={24} y={404} width={912} height={100} rx={16} fill="#fffbeb" stroke="#f59e0b" strokeWidth={1.8} />
      <SvgLabel x={44} y={428} text={t("JALUR PEMULIHAN (HANYA BILA PROBE GAGAL)", "RECOVERY LANE (ONLY WHEN A PROBE FAILS)")} size={11.5} weight={800} anchor="start" fill="#92400e" letterSpacing={1} />
      <SvgNode x={44} y={442} w={258} h={48} title="Turso PITR" lines={[t("pulihkan ke titik aman", "restore to a safe point")]} fill="#ffffff" stroke="#f59e0b" titleSize={14} lineSize={10.5} />
      <SvgArrow idPrefix="inc" d="M 302 466 L 332 466" color="amber" width={2.4} />
      <SvgNode x={338} y={442} w={258} h={48} title="--turso-generation" lines={[t("DB generasi baru", "new DB generation")]} fill="#ffffff" stroke="#f59e0b" titleSize={13} lineSize={10.5} monoTitle />
      <SvgArrow idPrefix="inc" d="M 596 466 L 626 466" color="amber" width={2.4} />
      <SvgNode x={632} y={442} w={284} h={48} title="tampiloka rollback" lines={[t("lalu ulangi probe 1 sampai 4", "then re-run probes 1 to 4")]} fill="#ffffff" stroke="#ef4444" titleSize={13.5} lineSize={10.5} monoTitle />
    </SvgDiagram>
  );
}
