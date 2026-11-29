import type { Locale } from "@/i18n/routing";
import { addonCopy, careLabel, domainLabel, launchDiscountLabel, pricingCopy } from "@/i18n/pricing-copy";
import { ADDONS, ADDON_GROUPS, CARE_PLANS, CARE_REQUEST_MENU_LIMIT, DOMAIN_OPTIONS, HOSTING_ANNUAL, ON_DEMAND_REQUEST_NORMAL_PRICE, ON_DEMAND_REQUEST_PRICE, WEBSITE_PLANS, formatCurrency, pricingFaqs } from "@/lib/pricing";
import { EstimateCalculator } from "./estimate-calculator";
import { CustomPricingCard, PricingCard } from "./pricing-card";

export function StandardWebsitePricing({ locale }: { locale: Locale }) {
  const copy = pricingCopy(locale);
  const t = (id: string, en: string) => locale === "id" ? id : en;
  const money = (value: number) => formatCurrency(value, locale);

  return <div className="standard-website-pricing">
    <section aria-labelledby="standard-website-title" className="service-family">
      <header className="service-family-head" data-reveal>
        <h2 id="standard-website-title" className="type-heading-3">{t("Website sekali bayar", "One-time website packages")}</h2>
        <p className="type-body mt-4">{copy.included}</p>
        <p className="type-body-sm mt-3">{copy.standardTerms}</p>
      </header>
      <div className="service-grid">{WEBSITE_PLANS.map((plan) => <PricingCard key={plan.id} plan={plan} locale={locale} />)}<CustomPricingCard locale={locale} /></div>
    </section>

    <section className="comparison-section" aria-labelledby="standard-domain-title">
      <h3 id="standard-domain-title" className="type-heading-3" data-reveal>{copy.domainTitle}</h3>
      <div className="comparison-scroll" tabIndex={0} role="region" aria-label={t("Biaya domain dan hosting website standar", "Standard website domain and hosting costs")}>
        <table className="comparison-table">
          <thead><tr><th scope="col">{t("Layanan", "Service")}</th><th scope="col">{t("Biaya", "Price")}</th><th scope="col">{t("Ketentuan", "Terms")}</th></tr></thead>
          <tbody>
            {DOMAIN_OPTIONS.map((domain) => <tr key={domain.id}>
              <th scope="row">{domainLabel(locale, domain.id)}{domain.id !== "own" && <small className="block type-caption">{domain.example}</small>}</th>
              <td className="whitespace-nowrap">{domain.price ? `${money(domain.price)}${copy.estimate.timeSuffix}` : copy.free}</td>
              <td>{domain.id === "subdomain" ? t("Selama website aktif", "While the website is active") : domain.id === "own" ? t("Koneksi awal standar. Perpanjangan dibayar ke penyedia domain.", "Standard initial connection. Renewals are paid to your domain provider.") : t("Tarif normal, tanpa diskon. Atas nama usaha Anda.", "Regular rate, without a discount. Registered in your business's name.")}</td>
            </tr>)}
            <tr><th scope="row">Hosting + SSL</th><td>{copy.includedShort}</td><td>{t("Gratis 12 bulan pertama", "Free for the first 12 months")}</td></tr>
            <tr><th scope="row">{t("Hosting + SSL mulai tahun kedua", "Hosting + SSL from the second year")}</th><td className="whitespace-nowrap">{money(HOSTING_ANNUAL)}{copy.estimate.timeSuffix}</td><td>{t("Pemantauan dasar, cadangan rutin, dan perbaikan gangguan sistem Tampiloka.", "Basic monitoring, regular backups, and fixes for issues in Tampiloka's system.")}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="scope-note type-body-sm">{copy.domainNote} {copy.hostingTerms}</p>
    </section>

    <section className="comparison-section" aria-labelledby="standard-care-title">
      <h3 id="standard-care-title" className="type-heading-3" data-reveal>{copy.careTitle}</h3>
      <div className="comparison-scroll" tabIndex={0} role="region" aria-label={t("Harga perawatan konten website standar", "Standard website content care pricing")}>
        <table className="comparison-table">
          <thead><tr><th scope="col">{t("Layanan", "Service")}</th><th scope="col">{t("Tarif normal", "Regular price")}</th><th scope="col">{launchDiscountLabel(locale)}</th><th scope="col">{t("Tagihan dan cakupan", "Billing and scope")}</th></tr></thead>
          <tbody>
            <tr><th scope="row">{careLabel(locale, "none")}</th><td className="whitespace-nowrap"><s>{money(ON_DEMAND_REQUEST_NORMAL_PRICE)}</s></td><td className="whitespace-nowrap">{money(ON_DEMAND_REQUEST_PRICE)}</td><td>{t("Satu permintaan kecil, tanpa langganan.", "One small request, without a subscription.")}</td></tr>
            {CARE_PLANS.filter((care) => care.id !== "none").map((care) => <tr key={care.id}>
              <th scope="row">{careLabel(locale, care.id)}</th>
              <td className="whitespace-nowrap"><s>{money(care.normalPrice)}</s>/{copy.month}</td>
              <td className="whitespace-nowrap">{money(care.price)}/{copy.month}</td>
              <td><strong>{money(care.quarterlyPrice)} / 3 {t("bulan", "months")}</strong><br />{t(`${care.requestsPerMonth} permintaan/bulan, target ${care.durationDays} hari kerja.`, `${care.requestsPerMonth} ${care.requestsPerMonth === 1 ? "request" : "requests"}/month, target ${care.durationDays} business days.`)}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
      <p className="scope-note type-body-sm">{copy.careTerms(CARE_REQUEST_MENU_LIMIT)}</p>
    </section>

    <section className="comparison-section service-fields" aria-labelledby="standard-addons-title">
      <h3 id="standard-addons-title" className="type-heading-3" data-reveal>{t("Fitur tambahan sekali bayar", "One-time extra features")}</h3>
      {ADDON_GROUPS.map((group) => <details key={group}>
        <summary className="type-label">{copy.estimate.groups[group]}</summary>
        <div className="comparison-scroll" tabIndex={0} role="region" aria-label={`${copy.estimate.groups[group]}: ${t("daftar harga", "price list")}`}>
          <table className="comparison-table">
            <thead><tr><th scope="col">{t("Fitur", "Feature")}</th><th scope="col">{t("Tarif normal", "Regular price")}</th><th scope="col">{launchDiscountLabel(locale)}</th></tr></thead>
            <tbody>{ADDONS.filter((addon) => addon.group === group).map((addon) => {
              const content = addonCopy(locale, addon.id, "unitQuantity" in addon ? addon.unitQuantity : 1);
              return <tr key={addon.id}><th scope="row">{content.name}<small className="block type-caption">{content.unit}</small></th><td><s>{money(addon.normalPrice)}</s></td><td>{money(addon.price)}</td></tr>;
            })}</tbody>
          </table>
        </div>
      </details>)}
    </section>

    <EstimateCalculator />

    <section className="comparison-section service-fields" aria-labelledby="standard-faq-title">
      <h3 id="standard-faq-title" className="type-heading-3" data-reveal>{t("Ketentuan website standar", "Standard website terms")}</h3>
      {pricingFaqs(locale).map((faq) => <details key={faq.question}><summary className="type-label">{faq.question}</summary><p className="type-body">{faq.answer}</p></details>)}
    </section>
  </div>;
}
