import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactLink } from "@/lib/site";
import { INVITATION_PLANS } from "@tampiloka/brand-system/creative-pricing";

const plans = INVITATION_PLANS;

export function PricingSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return <section id="paket" className="temura-section temura-container">
    <div className="temura-section-heading">{headingLevel === "h1" ? <h1 className="type-display">Harga</h1> : <h2 className="type-display">Harga</h2>}<p className="type-body temura-muted">Pilih fitur undangan yang sesuai dengan kebutuhan acara.</p></div>
    <div className="temura-pricing-grid">
      {plans.map((plan) => <article key={plan.id} className="temura-price-card">
        <h3 className="type-heading-4">{plan.name[0]}</h3>
        <div className="temura-plan-price"><s className="type-body-sm temura-muted"><span className="sr-only">Harga normal </span>Rp{plan.normalPrice.toLocaleString("id-ID")}</s><p className="type-heading-3"><span className="sr-only">Harga sekarang </span>Rp{plan.price.toLocaleString("id-ID")}</p></div>
        <p className="type-body temura-muted">{plan.description[0]}</p>
        <a className="temura-inline-link type-label" href={contactLink(plan.name[0])}>Tanya paket<ArrowUpRight size={16} /></a>
      </article>)}
    </div>
  </section>;
}

function ProductScreenshot({ kind }: { kind: "studio" | "dashboard" }) {
  const src = `/images/product/${kind}-desktop.png`;
  return <div className={`temura-product-screen temura-product-screen--${kind}`}>
    <Image src={src} width={1440} height={1000} alt={`Demo ${kind === "studio" ? "studio" : "dashboard"} Temura`} sizes="(max-width: 767px) 100vw, 85vw" />
  </div>;
}

export function ProductSections() {
  return <>{(["studio", "dashboard"] as const).map((kind) => <section key={kind} className="temura-section temura-container">
    <div className="temura-section-heading">
      <h2 className="type-display">{kind === "studio" ? "Studio" : "Dashboard"}</h2>
      <div className="temura-product-intro"><p className="type-body temura-muted">{kind === "studio" ? "Atur teks dan elemen dengan menggesernya di kanvas." : "Lihat detail acara, daftar tamu, konfirmasi kehadiran, dan ucapan."}</p><Link href={`/${kind}`} className="temura-inline-link type-label">Coba demo<ArrowUpRight size={18} /></Link></div>
    </div>
    <ProductScreenshot kind={kind} />
    <p className="type-caption temura-muted temura-catalog-note">Demo ini belum terhubung ke pesanan. Perubahan hanya tersimpan di browser ini.</p>
  </section>)}</>;
}

export const portfolio: { name: string; url: string }[] = [];
export function PortfolioSection() {
  if (portfolio.length === 0) return null;
  return <section className="temura-section temura-container"><h2 className="type-display">Portofolio</h2><div className="temura-design-grid">{portfolio.map((item) => <Link key={item.url} href={item.url}>{item.name}</Link>)}</div></section>;
}
