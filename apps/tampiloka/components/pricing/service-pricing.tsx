"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { SelectField } from "@/components/ui/form-controls";
import { families, normalizeBillingCycle, serviceBilling, type BillingCycle } from "@/lib/service-pricing.mjs";
import { familyUrl, selectedFamily } from "@/lib/service-selection.mjs";
import { decodeEstimate, encodeEstimate } from "@/lib/estimate-url.mjs";
import { CONTACT } from "@/lib/contact-links";
import { TEMURA_URL } from "@/lib/temura-url";
import { INVITATION_PLANS, VISUAL_IDENTITY_PLANS } from "@/lib/creative-pricing";
import type { Locale } from "@/i18n/routing";
import { AdvancedEstimate } from "./advanced-estimate";
import { StandardWebsitePricing } from "./standard-website-pricing";
import { BillingControl, billingPeriod } from "./billing-control";
import { PricingLink } from "./pricing-link";
import { PricingContactLink } from "./pricing-contact-link";

const billingCycles: BillingCycle[] = ["monthly", "quarterly", "semiannual", "annual"];

export function ServicePricing({ locale, initialFamily }: { locale: Locale; initialFamily: string }) {
  const [openSections, setOpenSections] = useState<string[]>([]);
  const searchParams = useSearchParams();
  const familyValues = searchParams.getAll("family");
  const familyId = familyValues.length ? selectedFamily(familyValues.length === 1 ? familyValues[0] : familyValues) : initialFamily;
  const savedEstimate = decodeEstimate(searchParams.get("estimate"));
  const requestedBilling = searchParams.getAll("billing").length === 1 && billingCycles.includes(searchParams.get("billing") as BillingCycle)
    ? searchParams.get("billing") as BillingCycle
    : savedEstimate?.billingCycle;
  const topBillingFamilyIds = openSections.includes("estimate") && savedEstimate ? [familyId, ...Object.keys(savedEstimate.levels)] : [familyId];
  const billingCycle = normalizeBillingCycle(requestedBilling, topBillingFamilyIds);
  const en = locale === "en", lang = en ? 1 : 0;
  const t = (id: string, english: string) => en ? english : id;
  const money = (amount: number) => `Rp${new Intl.NumberFormat("id-ID").format(amount)}`;
  const contact = (message: string) => `${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
  const family = families.find(item => item.id === familyId);

  useEffect(() => {
    const openSaved = () => {
      const url = new URL(window.location.href);
      const sections: string[] = [];
      const legacyPlan = url.hash.match(/^#estimasi-(essential|menu|signature)$/)?.[1];
      if (legacyPlan) {
        url.hash = `estimasi-website-${legacyPlan}`;
        window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
      }
      if (decodeEstimate(url.searchParams.get("estimate")) || url.hash === "#estimasi") sections.push("estimate");
      if (url.hash.startsWith("#estimasi-website") || url.hash === "#website-sekali-bayar" || url.searchParams.has("plan")) sections.push("standard");
      if (sections.length) setOpenSections(current => [...new Set([...current, ...sections])]);
    };
    openSaved();
    window.addEventListener("popstate", openSaved);
    window.addEventListener("hashchange", openSaved);
    return () => {
      window.removeEventListener("popstate", openSaved);
      window.removeEventListener("hashchange", openSaved);
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash || !["estimasi", "website-sekali-bayar"].includes(hash) && !hash.startsWith("estimasi-website")) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash);
      if (!target) return;
      const panel = target.closest('[data-slot="accordion-content"]');
      void Promise.allSettled(panel?.getAnimations().map(animation => animation.finished) ?? []).then(() => {
        if (window.location.hash.slice(1) !== hash || !target.isConnected) return;
        target.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [openSections]);

  const changeBilling = (next: BillingCycle) => {
    const url = new URL(window.location.href);
    const estimate = openSections.includes("estimate") ? decodeEstimate(url.searchParams.get("estimate")) : null;
    const cycle = estimate ? normalizeBillingCycle(next, Object.keys(estimate.levels)) : next;
    url.searchParams.set("billing", cycle);
    if (estimate) {
      const encoded = encodeEstimate({ ...estimate, billingCycle: cycle });
      if (encoded) url.searchParams.set("estimate", encoded);
    }
    window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
  };

  return <div className="service-pricing">
    <header className="service-hero">
      <h1 className="type-display">{t("Paket untuk usaha Anda.", "Packages for your business.")}</h1>
      <p className="type-body-lg">{t("Pilih website sekali bayar atau layanan berlangganan sesuai kebutuhan usaha.", "Choose a one-time website build or a subscription to suit your business.")}</p>
    </header>

    <nav className="service-nav type-label" aria-label={t("Pilihan layanan", "Service options")}>
      <a href="#layanan-berlangganan">{t("Layanan berlangganan", "Subscriptions")}</a>
      <a href="#website-sekali-bayar" onClick={() => setOpenSections(current => [...new Set([...current, "standard"])])}>{t("Website sekali bayar", "One-time website build")}</a>
      <a href="#identitas-visual">{t("Identitas visual", "Visual identity")}</a>
      <a href="#undangan-temura">{t("Undangan Temura", "Temura invitations")}</a>
    </nav>

    <div id="layanan-berlangganan" className="service-selectors">
      <div className="family-picker" ref={node => { if (node) node.dataset.hydrated = "true"; }}>
        <SelectField id="pricing-family" label={t("Pilih jenis layanan", "Choose a service")} value={familyId} onChange={value => {
          const url = new URL(familyUrl(window.location.href, value), window.location.origin);
          // The viewed family may restrict its displayed invoice without changing a saved estimate.
          window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
        }} options={[...families.map(item => ({ value: item.id, label: item.name[lang] })), { value: "operations", label: t("Operasional multilokasi", "Multi-location operations") }]} />
      </div>
      {family && <BillingControl id="pricing-billing" locale={locale} familyIds={topBillingFamilyIds} value={billingCycle} onChange={changeBilling} />}
    </div>

    {family ? <section className="service-family" aria-labelledby="family-title">
      <div className="service-family-head"><h2 id="family-title" className="type-heading-2">{family.name[lang]}</h2></div>
      <p className="subscription-note type-body">
        {family.id === "website"
          ? t("Penyiapan dibayar sekali. Pilih tagihan per 6 bulan atau tahunan; biaya bulanan hanya sebagai acuan.", "Setup is paid once. Choose billing every 6 months or yearly; the monthly rate is a reference only.")
          : t("Penyiapan dibayar sekali. Langganan mulai saat layanan aktif, sesuai periode yang dipilih.", "Setup is paid once. Subscription starts when the service goes live, using your chosen billing period.")}
        {" "}{t("Bayar tahunan: bayar 10 bulan untuk 12 bulan layanan.", "Yearly billing: pay for 10 months and receive 12 months of service.")}
      </p>
      <div className={`service-grid${family.plans.length === 2 ? " service-grid--two" : ""}`}>
        {family.plans.map((plan, index) => {
          const quote = serviceBilling(family.id, index, billingCycle);
          const period = billingPeriod(quote.billingCycle, locale);
          const daily = Math.round(quote.annualRecurring / 360 / 100) * 100;
          const message = [
            `${t("Halo, saya ingin membahas paket", "Hello, I would like to discuss the")} ${plan[lang]} (${family.name[lang]}).`,
            `${t("Penyiapan sekali", "One-time setup")}: ${money(quote.setup)}.`,
            `${t("Langganan", "Subscription")}: ${money(quote.invoiceAmount)} / ${period}.`,
          ].join("\n");
          return <article className={`service-card${index === 1 ? " service-card--featured" : ""}`} key={`${family.id}-${index}`}>
            <h3 className="type-heading-4">{plan[lang]}</h3>
            <p className="service-description type-body-sm">{plan[en ? 3 : 2]}</p>
            <div className="service-prices">
              <span className="price-label type-caption">{t("Penyiapan sekali", "One-time setup")}</span>
              <s className="type-body-sm"><span className="sr-only">{t("Harga normal ", "Normal price ")}</span>{money(quote.normalSetup)}</s>
              <strong className="type-heading-3" data-price="setup">{money(quote.setup)}</strong>
              <div className="service-recurring">
                <span className="price-label type-caption">{t("Langganan", "Subscription")}</span>
                {quote.normalInvoiceAmount !== null && <s className="type-body-sm"><span className="sr-only">{t("Harga normal ", "Normal price ")}</span>{money(quote.normalInvoiceAmount)} / {period}</s>}
                <span className="type-label-lg" data-price="recurring">{money(quote.invoiceAmount)} / {period}</span>
                <span className="type-body-sm">{t("Acuan bulanan", "Monthly reference")}: {money(quote.monthly)}</span>
                <span className="type-caption">{t("Sekitar", "About")} {money(daily)}/{t("hari", "day")}</span>
                {billingCycle === "annual" && <span className="type-body-sm">{t("Hemat", "Save")} {money(quote.annualSavings)} {t("dari 12 kali tarif acuan", "vs. 12 months at the reference rate")}</span>}
              </div>
            </div>
            <PricingContactLink className="service-button" href={contact(message)} label={t("Pilih paket", "Choose package")} targetBlank />
            <ul className="card-benefits type-body-sm">{family.rows.filter(row => row[1][index] === 1).slice(-3).map(row => <li key={row[0][0]}><span aria-hidden="true">✓</span> {row[0][lang]}</li>)}</ul>
          </article>;
        })}
      </div>
      <div className="comparison-section">
        <h3 className="type-heading-3">{t("Bandingkan fitur", "Compare features")}</h3>
        <p className="scroll-hint type-body-sm">{t("Geser tabel untuk melihat semua paket.", "Scroll to see all packages.")}</p>
        <div className="comparison-scroll" tabIndex={0} role="region" aria-label={t("Tabel perbandingan paket", "Package comparison table")}>
          <table className="comparison-table">
            <thead><tr><th scope="col">{t("Fitur", "Feature")}</th>{family.plans.map((plan, index) => <th scope="col" key={index}>{plan[lang]}</th>)}</tr></thead>
            <tbody>{family.rows.map(row => <tr key={row[0][0]}><th scope="row">{row[0][lang]}</th>{row[1].map((value, index) => <td key={index}>{value === 1 ? <span aria-label={t("Termasuk", "Included")}>✓</span> : value === 0 ? <span aria-label={t("Tidak termasuk", "Not included")}>×</span> : value}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p className="scope-note type-body-sm">{family.scope[lang]} {family.id === "cafe" && t("Pembayaran dicatat di luar aplikasi untuk Pesanan staf dan Pesan dari meja.", "Payments are recorded outside the app for Staff orders and Order from table.")}</p>
      </div>
    </section> : <section className="service-family">
      <h2 className="type-heading-2">{t("Operasional multilokasi", "Multi-location operations")}</h2>
      <p>{t("Sistem stok dan kasir untuk beberapa lokasi sedang direncanakan. Cakupan dan biaya dibahas sesuai kebutuhan.", "Multi-location stock and cashier tools are planned. Discuss scope and pricing with us.")}</p>
      <div className="service-grid service-grid--three">
        {[t("Stok", "Stock"), t("Stok & kasir", "Stock & cashier"), t("Operasional lengkap", "Complete operations")].map((name, index) => <article className={`service-card${index === 1 ? " service-card--featured" : ""}`} key={name}>
          <h3 className="type-heading-4">{name}</h3><p className="service-description type-body-sm">{t("Cakupan sesuai kebutuhan lokasi Anda.", "Scope based on the needs of your locations.")}</p>
          <div className="service-prices"><strong className="type-heading-4">{t("Sesuai penawaran", "Request a quote")}</strong></div>
          <PricingContactLink className="service-button" href={contact(`${t("Halo, saya ingin membahas", "Hello, I would like to discuss")} ${name}.`)} label={t("Hubungi kami", "Contact us")} targetBlank />
        </article>)}
      </div>
    </section>}

    <Accordion multiple className="calculator-toggle" value={openSections} onValueChange={value => setOpenSections(value as string[])}>
      <AccordionItem value="estimate">
        <AccordionTrigger className="type-heading-5"><span>{t("Hitung biaya dan kombinasi layanan", "Calculate costs and service combinations")}</span><Plus aria-hidden="true" className="faq-icon" /></AccordionTrigger>
        <AccordionContent><AdvancedEstimate locale={locale} initialFamily={family?.id ?? "cafe"} billingCycle={requestedBilling ?? "quarterly"} onBillingChange={changeBilling} /></AccordionContent>
      </AccordionItem>
      <AccordionItem value="standard" id="website-sekali-bayar">
        <AccordionTrigger className="type-heading-5"><span>{t("Paket website sekali bayar", "One-time website packages")}</span><Plus aria-hidden="true" className="faq-icon" /></AccordionTrigger>
        <AccordionContent><StandardWebsitePricing locale={locale} /></AccordionContent>
      </AccordionItem>
    </Accordion>

    <section className="service-terms">
      <p className="type-body-sm">{t("Harga promo berlaku untuk tiga pelanggan berbayar pertama per jenis layanan yang siap diluncurkan. Penyiapan memerlukan DP 50% dan pelunasan setelah uji penerimaan. Langganan mencakup hosting serta pemeliharaan dan dibayar di muka sesuai periode pilihan. Website informasi memakai tagihan minimal 6 bulan. Domain, perangkat, internet, biaya transaksi, pajak dan pekerjaan khusus terpisah. Perkiraan tahun kedua memakai tarif saat ini. Ketersediaan serta cakupan mengikuti hasil konsultasi.", "Promotional prices apply to the first three paying customers per service type ready to launch. Setup requires a 50% deposit and the balance after acceptance testing. Subscriptions include hosting and maintenance and are paid in advance for the chosen period. Information websites require at least 6-month billing. Domain, hardware, internet, transaction fees, taxes and custom work are separate. Second-year estimates use current rates. Availability and scope are confirmed during consultation.")}</p>
    </section>

    <section className="creative-pricing" id="identitas-visual" aria-labelledby="visual-title" data-reveal>
      <h2 id="visual-title" className="type-heading-2">{t("Identitas visual", "Visual identity")}</h2>
      <div className="creative-price-list">{VISUAL_IDENTITY_PLANS.map(plan => <article className="creative-price-row" key={plan.id}>
        <div><h3 className="type-heading-5">{plan.name[lang]}</h3><p className="type-body">{plan.description[lang]}</p></div>
        <div className="creative-amount"><s className="type-body-sm">{t("Mulai", "From")} {money(plan.normalPrice)}</s><strong className="type-heading-4">{t("Mulai", "From")} {money(plan.price)}</strong><span className="type-body-sm">{t("Sekali bayar", "One-time payment")}</span></div>
      </article>)}</div>
      <PricingContactLink href={contact(t("Halo, saya ingin membahas identitas visual untuk usaha saya.", "Hello, I would like to discuss a visual identity for my business."))} label={t("Bahas identitas visual", "Discuss visual identity")} targetBlank />
    </section>

    <section className="creative-pricing" id="undangan-temura" aria-labelledby="temura-title" data-reveal>
      <h2 id="temura-title" className="type-heading-2">{t("Undangan digital Temura", "Temura digital invitations")}</h2>
      <div className="creative-price-list">{INVITATION_PLANS.map(plan => <article className="creative-price-row" key={plan.id}>
        <div><h3 className="type-heading-5">{plan.name[lang]}</h3><p className="type-body">{plan.description[lang]}</p></div>
        <div className="creative-amount"><s className="type-body-sm">{money(plan.normalPrice)}</s><strong className="type-heading-4">{money(plan.price)}</strong><span className="type-body-sm">{t("Sekali bayar", "One-time payment")}</span></div>
      </article>)}</div>
      <PricingLink variant="outline" href={`${TEMURA_URL}/harga`}>{t("Lihat paket Temura", "View Temura packages")}</PricingLink>
    </section>
  </div>;
}
