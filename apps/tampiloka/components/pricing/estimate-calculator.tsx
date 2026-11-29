"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Minus, Plus } from "lucide-react";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import { BrandChoiceInput, BrandInput, BrandTextarea, SelectField } from "@/components/ui/form-controls";
import { PricingContactLink } from "@/components/pricing/pricing-contact-link";
import { CONTACT } from "@/lib/contact-links";
import { ADDONS, ADDON_GROUPS, CARE_PLANS, DOMAIN_OPTIONS, ON_DEMAND_REQUEST_PRICE, WEBSITE_PLANS, addonAvailability, calculateEstimate, estimateText, formatCurrency, isAddonAvailable, readEstimateUrl, writeEstimateUrl, type AddonQuantities, type CareId, type DomainId, type PlanId } from "@/lib/pricing";
import { addonCopy, careLabel, domainLabel, estimateTerms, launchDiscountLabel, planLabel, pricingCopy } from "@/i18n/pricing-copy";
import type { Locale } from "@/i18n/routing";

function AddonControl({ addon, locale, quantity, disabledReason, onChange }: { addon: (typeof ADDONS)[number]; locale: Locale; quantity: number; disabledReason?: string; onChange: (value: number) => void }) {
  const inputId = `standard-addon-${addon.id}`;
  const translated = addonCopy(locale, addon.id, "unitQuantity" in addon ? addon.unitQuantity : 1);
  return <div className="estimate-addon grid gap-3 border-b border-border pb-4">
    <label htmlFor={inputId} className="type-body">
      <strong className="type-label">{translated.name}</strong>
      <small className="type-body-sm">{disabledReason || <><s>{formatCurrency(addon.normalPrice, locale)}</s> {formatCurrency(addon.price, locale)} · {translated.unit}</>}</small>
    </label>
    {addon.max === 1
      ? <BrandChoiceInput id={inputId} type="checkbox" checked={quantity === 1} disabled={Boolean(disabledReason)} onChange={(event) => onChange(event.target.checked ? 1 : 0)} />
      : <div className="flex items-center gap-2">
        <Button type="button" variant="ghost" size="icon-lg" aria-label={pricingCopy(locale).estimate.reduce(translated.name)} disabled={Boolean(disabledReason) || quantity === 0} onClick={() => onChange(quantity - 1)}><Minus size={16} aria-hidden="true" /></Button>
        <BrandInput id={inputId} className="w-20" type="number" min={0} max={addon.max} step={1} value={quantity} disabled={Boolean(disabledReason)} onChange={(event) => onChange(Math.min(addon.max, Math.max(0, Math.floor(Number(event.target.value) || 0))))} />
        <Button type="button" variant="ghost" size="icon-lg" aria-label={pricingCopy(locale).estimate.increase(translated.name)} disabled={Boolean(disabledReason) || quantity === addon.max} onClick={() => onChange(quantity + 1)}><Plus size={16} aria-hidden="true" /></Button>
      </div>}
  </div>;
}

export function EstimateCalculator() {
  const locale = useLocale() as Locale;
  const copy = pricingCopy(locale).estimate;
  const [planId, setPlanId] = useState<PlanId>("menu");
  const [domainId, setDomainId] = useState<DomainId>("com");
  const [careId, setCareId] = useState<CareId>("none");
  const [quantities, setQuantities] = useState<AddonQuantities>({});
  const [hydrated, setHydrated] = useState(false);
  const [copiedText, setCopiedText] = useState("");
  const [copyFallback, setCopyFallback] = useState(false);
  const restoringUrl = useRef(true);
  const estimate = useMemo(() => calculateEstimate(planId, domainId, careId, quantities), [planId, domainId, careId, quantities]);
  const text = useMemo(() => estimateText(estimate, locale), [estimate, locale]);

  const syncFromUrl = useCallback(() => {
    restoringUrl.current = true;
    const current = readEstimateUrl(new URL(window.location.href));
    setPlanId(current.planId);
    setDomainId(current.domainId);
    setCareId(current.careId);
    setQuantities(current.quantities);
    setCopiedText("");
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      syncFromUrl();
      setHydrated(true);
    });
    window.addEventListener("popstate", syncFromUrl);
    window.addEventListener("hashchange", syncFromUrl);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("popstate", syncFromUrl);
      window.removeEventListener("hashchange", syncFromUrl);
    };
  }, [syncFromUrl]);

  useEffect(() => {
    if (!hydrated) return;
    // A collapsed, mounted calculator must not add its defaults to other estimates.
    if (restoringUrl.current) {
      restoringUrl.current = false;
      return;
    }
    const url = writeEstimateUrl(new URL(window.location.href), { planId, domainId, careId, quantities });
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }, [hydrated, planId, domainId, careId, quantities]);

  const selectPlan = useCallback((id: PlanId) => {
    setPlanId(id);
    setQuantities((current) => Object.fromEntries(Object.entries(current).filter(([key]) => isAddonAvailable(key as (typeof ADDONS)[number]["id"], id))));
  }, []);

  async function copyEstimate() {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(text);
      setCopyFallback(false);
    } catch {
      setCopyFallback(true);
    }
  }

  function reset() {
    setPlanId("menu"); setDomainId("com"); setCareId("none"); setQuantities({}); setCopiedText(""); setCopyFallback(false);
  }

  return <section id="estimasi-website" className="service-estimate estimate-calculator" aria-labelledby="standard-estimate-title">
    <div>
      {WEBSITE_PLANS.map((plan) => <span key={plan.id} id={`estimasi-website-${plan.id}`} aria-hidden="true" />)}
      <h3 id="standard-estimate-title" className="type-heading-3">{locale === "id" ? "Hitung biaya website standar" : "Estimate a standard website"}</h3>
      <form className="service-fields" onSubmit={(event) => event.preventDefault()} aria-label={copy.formLabel}>
        <div><Button type="button" variant="ghost" size="sm" onClick={reset}>{copy.reset}</Button></div>
        <fieldset className="grid gap-3"><legend className="type-label mb-3">{copy.planLabel}</legend>
          {WEBSITE_PLANS.map((plan) => <label key={plan.id} className="service-check"><BrandChoiceInput type="radio" name="standard-website-plan" value={plan.id} checked={planId === plan.id} onChange={() => selectPlan(plan.id)} />{planLabel(locale, plan.id)}</label>)}
        </fieldset>
        <SelectField id="standard-estimate-domain" label={copy.address} value={domainId} onChange={(value) => setDomainId(value as DomainId)} options={DOMAIN_OPTIONS.map((domain) => ({ value: domain.id, label: `${domainLabel(locale, domain.id)} · ${domain.price ? `${formatCurrency(domain.price, locale)}${copy.timeSuffix}` : copy.free}` }))} />
        <SelectField id="standard-estimate-care" label={copy.care} value={careId} onChange={(value) => setCareId(value as CareId)} options={CARE_PLANS.map((care) => ({ value: care.id, label: care.id === "none" ? copy.noSubscription : `${careLabel(locale, care.id)} · ${formatCurrency(care.quarterlyPrice, locale)} / 3 ${locale === "id" ? "bulan" : "months"}` }))} />
        {domainId === "own" && <p className="type-body-sm">{copy.ownDomainRenewal}</p>}
        <p className="type-body-sm">{careId === "none" ? copy.noCare(formatCurrency(ON_DEMAND_REQUEST_PRICE, locale)) : `${careLabel(locale, careId)}: ${formatCurrency(estimate.care.price, locale)}/${copy.month}, ${formatCurrency(estimate.quarterlyCare, locale)} ${copy.paidEvery}`}</p>
        <div className="grid gap-3"><h4 className="type-heading-5">{copy.addons}</h4>
          {ADDON_GROUPS.map((group) => <details key={group}><summary className="type-label">{copy.groups[group]}</summary><div className="grid gap-5 py-4">{ADDONS.filter((addon) => addon.group === group).map((addon) => <AddonControl key={addon.id} addon={addon} locale={locale} quantity={addonAvailability(addon.id, planId, locale) ? 0 : quantities[addon.id] || 0} disabledReason={addonAvailability(addon.id, planId, locale)} onChange={(value) => setQuantities((current) => ({ ...current, [addon.id]: value }))} />)}</div></details>)}
        </div>
      </form>
    </div>
    <aside className="service-summary" aria-labelledby="standard-estimate-summary-title">
      <div aria-live="polite" aria-atomic="true"><h3 id="standard-estimate-summary-title" className="type-heading-4">{copy.firstYear}</h3><output className="type-heading-2" aria-label={locale === "id" ? "Total tahun pertama website standar" : "Standard website first-year total"}>{formatCurrency(estimate.firstYear, locale)}</output></div>
      <dl className="type-body-sm">
        <div><dt>{copy.website(planLabel(locale, estimate.plan.id))} ({locale === "id" ? "tarif normal" : "regular price"})</dt><dd>{formatCurrency(estimate.plan.normalPrice, locale)}</dd></div>
        <div><dt>{launchDiscountLabel(locale)}</dt><dd>−{formatCurrency(estimate.savings, locale)}</dd></div>
        <div><dt>{domainLabel(locale, estimate.domain.id)}</dt><dd>{estimate.domain.price ? formatCurrency(estimate.domain.price, locale) : copy.free}</dd></div>
        <div><dt>{copy.hosting}</dt><dd>{copy.included}</dd></div>
        {estimate.annualCare > 0 && <div><dt>{careLabel(locale, estimate.care.id)} · 12 {locale === "id" ? "bulan" : "months"}</dt><dd>{formatCurrency(estimate.annualCare, locale)}</dd></div>}
        {estimate.addons.map((addon) => <div key={addon.id}><dt>{addonCopy(locale, addon.id, "unitQuantity" in addon ? addon.unitQuantity : 1).name}{addon.quantity > 1 ? ` × ${addon.quantity}` : ""}</dt><dd>{formatCurrency(addon.total, locale)}</dd></div>)}
      </dl>
      <div className="grid gap-2 py-4" aria-live="polite" aria-atomic="true"><h4 className="type-heading-5">{copy.secondYear}</h4><output className="type-heading-4" aria-label={locale === "id" ? "Total tahun kedua website standar" : "Standard website second-year total"}>{formatCurrency(estimate.secondYear, locale)}<span className="type-caption">{copy.timeSuffix}</span></output></div>
      <PricingContactLink className="service-button" href={`${CONTACT.whatsapp}?text=${encodeURIComponent(`${locale === "id" ? "Halo Tampiloka, saya ingin membahas pembuatan website dengan estimasi berikut." : "Hello Tampiloka, I would like to discuss a website build with this estimate."}\n\n${text}`)}`} label={copy.cta} targetBlank />
      <Button type="button" variant="ghost" size="lg" className="mt-3 w-full" onClick={copyEstimate}>{copiedText === text ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}{copiedText === text ? copy.copied : copy.copy}</Button>
      <span className="sr-only" role="status">{copiedText === text ? copy.copiedStatus : ""}</span>
      {copyFallback && <div className="grid gap-2 py-3"><label htmlFor="standard-estimate-copy-text" className="type-caption">{copy.fallbackLabel}</label><BrandTextarea id="standard-estimate-copy-text" readOnly value={text} className="type-body-sm" onFocus={(event) => event.target.select()} /></div>}
      <details><summary className="type-body">{copy.termsTitle}</summary><p className="type-body-sm">{estimateTerms(locale)}</p></details>
    </aside>
  </section>;
}
