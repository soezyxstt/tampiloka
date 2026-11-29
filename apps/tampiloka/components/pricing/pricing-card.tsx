import { Check } from "lucide-react";
import { PricingLink } from "@/components/pricing/pricing-link";
import { PricingContactLink } from "@/components/pricing/pricing-contact-link";
import { formatBusinessDays, formatCurrency, WEBSITE_PLANS } from "@/lib/pricing";
import { CONTACT } from "@/lib/contact-links";
import { planLabel, pricingCopy } from "@/i18n/pricing-copy";
import type { Locale } from "@/i18n/routing";

export function PricingCard({ plan, locale }: { plan: (typeof WEBSITE_PLANS)[number]; locale: Locale }) {
  const copy = pricingCopy(locale);
  const planName = planLabel(locale, plan.id);
  const content = copy.plan[plan.id];
  const inherited = content.inherited || undefined;
  return <article className={`service-card standard-pricing-card${plan.id === "menu" ? " service-card--featured" : ""}`} aria-labelledby={`standard-plan-${plan.id}`}>
    <h3 id={`standard-plan-${plan.id}`} className="type-heading-4">{planName}</h3>
    <div className="service-prices mt-5">
      <span className="price-label type-caption">{locale === "id" ? "Pembuatan sekali bayar" : "One-time build fee"}</span>
      <s className="type-body-sm"><span className="sr-only">{locale === "id" ? "Tarif normal " : "Regular price "}</span>{formatCurrency(plan.normalPrice, locale)}</s>
      <strong className="type-heading-3">{formatCurrency(plan.price, locale)}</strong>
      <p className="type-body-sm">{locale === "id" ? "Hemat" : "Save"} {formatCurrency(plan.normalPrice - plan.price, locale)}</p>
    </div>
    <PricingLink className="service-button" variant={plan.id === "menu" ? "brand" : "outline"} href={`#estimasi-website-${plan.id}`}>{copy.estimate.packageButton(planName)}</PricingLink>
    <ul className="card-benefits type-body-sm">
      {(inherited ? [inherited, ...content.features(plan)] : content.features(plan)).map((feature) => <li key={feature} className="flex items-start gap-2"><Check aria-hidden="true" size={16} className="mt-1 shrink-0" />{feature}</li>)}
    </ul>
    <p className="type-body-sm mt-5">{plan.revisions} {locale === "id" ? "putaran revisi" : "revision rounds"} · {formatBusinessDays(plan.durationDays, locale)}</p>
  </article>;
}

export function CustomPricingCard({ locale }: { locale: Locale }) {
  const copy = pricingCopy(locale);
  return <article className="service-card standard-pricing-card" aria-labelledby="standard-plan-custom">
    <h3 id="standard-plan-custom" className="type-heading-4">Custom</h3>
    <div className="service-prices mt-5"><strong className="type-heading-3">{copy.custom.suitable}</strong></div>
    <PricingContactLink className="service-button" href={`${CONTACT.whatsapp}?text=${encodeURIComponent(copy.estimate.customGreeting)}`} label={copy.custom.contact} targetBlank />
    <ul className="card-benefits type-body-sm">{copy.custom.features.map((feature) => <li key={feature} className="flex items-start gap-2"><Check aria-hidden="true" size={16} className="mt-1 shrink-0" />{feature}</li>)}</ul>
    <p className="type-body-sm mt-5">{copy.custom.meta}</p>
  </article>;
}
