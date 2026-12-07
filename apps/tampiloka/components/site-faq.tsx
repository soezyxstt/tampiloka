"use client"

import { Plus } from "lucide-react"
import { useLocale } from "next-intl"
import { usePathname } from "@/i18n/navigation"
import type { Locale } from "@/i18n/routing"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { getFaqItems } from "@/lib/faq"

import { shellCopy } from "@/i18n/shell-copy"

export function SiteFaq() {
  const locale = useLocale() as Locale
  const pathname = usePathname()
  if (pathname === "/docs" || pathname.startsWith("/docs/")) return null
  const copy = shellCopy(locale)
  const items = pathname === "/paket" ? (locale === "en" ? [
    {question:"How are payments scheduled?", answer:"Setup requires a 50% deposit and the balance after acceptance testing. Subscriptions start on activation, with monthly, quarterly, six-month, or annual billing. Information websites use six-month or annual billing; annual plans provide 12 months for the price of 10. Care is billed quarterly."},
    {question:"What does an operational subscription include?", answer:"Hosting, maintenance, fixes for system errors and backups subject to tested recovery. Usage support follows the agreed plan; content and design changes are separate. Care and Care Plus cover content updates for standard websites, with hosting renewal charged separately after the first year."},
    {question:"Are these final prices?", answer:"These are draft estimates. Promotion eligibility, scope, readiness and final price are confirmed during consultation."}
  ] : [
    {question:"Bagaimana jadwal pembayarannya?", answer:"Bayar DP penyiapan 50% dan lunasi setelah uji penerimaan. Langganan mulai saat aktif, dengan pilihan tagihan per bulan, 3 bulan, 6 bulan, atau tahun. Website informasi memakai tagihan 6 bulanan atau tahunan; bayar tahunan mendapat masa aktif 12 bulan dengan biaya 10 bulan. Care memakai tagihan 3 bulanan."},
    {question:"Apa yang termasuk langganan operasional?", answer:"Hosting, pemeliharaan, perbaikan kesalahan sistem dan cadangan sesuai hasil uji pemulihan. Bantuan penggunaan mengikuti paket yang disepakati; perubahan isi dan desain terpisah. Care dan Care Plus mencakup pembaruan konten website standar, dengan biaya perpanjangan hosting terpisah mulai tahun kedua."},
    {question:"Apakah harga ini sudah final?", answer:"Ini estimasi rancangan. Kelayakan promo, cakupan, kesiapan dan harga akhir dikonfirmasi saat konsultasi."}
  ]) : getFaqItems(locale)
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <div className="faq-intro" data-reveal>
        <h2 id="faq-title" className="type-heading-1">{copy.faq.title}</h2>
      </div>
      <Accordion className="faq-list" data-reveal>
        {items.map(({ question, answer }) => (
          <AccordionItem key={question}>
            <AccordionTrigger className="type-heading-5">
              <span>{question}</span>
              <Plus aria-hidden="true" className="faq-icon" />
            </AccordionTrigger>
            <AccordionContent>
              <div className="faq-answer type-body">{answer}</div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
