"use client";

import { SelectField } from "@/components/ui/form-controls";
import { availableBillingCycles, type BillingCycle } from "@/lib/service-pricing.mjs";

export function billingLabel(cycle: BillingCycle, locale: string) {
  const labels = {
    monthly: ["Per bulan", "Monthly"],
    quarterly: ["Per 3 bulan", "Every 3 months"],
    semiannual: ["Per 6 bulan", "Every 6 months"],
    annual: ["Per tahun, hemat 2 bulan", "Yearly, save 2 months"],
  };
  return labels[cycle][locale === "en" ? 1 : 0];
}

export function billingPeriod(cycle: BillingCycle, locale: string) {
  const labels = {
    monthly: ["bulan", "month"],
    quarterly: ["3 bulan", "3 months"],
    semiannual: ["6 bulan", "6 months"],
    annual: ["tahun", "year"],
  };
  return labels[cycle][locale === "en" ? 1 : 0];
}

export function BillingControl({ id, locale, familyIds, value, onChange }: {
  id: string;
  locale: string;
  familyIds: string | string[];
  value: BillingCycle;
  onChange: (value: BillingCycle) => void;
}) {
  return <SelectField
    id={id}
    label={locale === "en" ? "Subscription billing" : "Periode langganan"}
    value={value}
    onChange={next => onChange(next as BillingCycle)}
    options={availableBillingCycles(familyIds).map(cycle => ({ value: cycle, label: billingLabel(cycle, locale) }))}
  />;
}
