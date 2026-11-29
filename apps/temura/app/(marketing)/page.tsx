import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { DesignShowcase } from "@/components/design-showcase";
import { PortfolioSection, PricingSection, ProductSections } from "@/components/marketing-sections";
import { JsonLd } from "@/components/json-ld";
import { INVITATION_PLANS } from "@tampiloka/brand-system/creative-pricing";
import { createPageMetadata, temuraProductSchema, temuraWebPageSchema } from "@/lib/seo";

const pageTitle = "Undangan Pernikahan Digital";
const pageDescription =
  "Pilih desain undangan pernikahan, sesuaikan isi, dan bagikan tautannya kepada tamu. Temura, undangan digital oleh Tampiloka.";

export const metadata = createPageMetadata({
  path: "/",
  title: pageTitle,
  description: pageDescription,
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    temuraWebPageSchema({
      path: "/",
      title: `${pageTitle} | Temura`,
      description: pageDescription,
      imagePath: "/images/wedding-hero.webp",
    }),
    temuraProductSchema(),
  ],
};

export default function LandingPage() {
  return (
    <div className="temura-site">
      <JsonLd data={structuredData} />
      <section className="temura-hero">
        <Image className="temura-hero-background" src="/images/wedding-hero.webp" alt="" fill priority sizes="100vw" />
        <div className="temura-container temura-hero-inner">
          <div className="temura-hero-copy">
            <h1 className="type-display-xl" data-reveal>Undangan<br /><span>pernikahan digital.</span></h1>
            <p className="type-body-lg temura-intro" data-reveal>Pilih desain, lengkapi cerita kalian, lalu bagikan tautannya.</p>
            <div className="temura-actions" data-reveal>
              <a
                href="#desain"
                className={cn(buttonVariants({ variant: "brand", size: "pill" }))}
              >
                Lihat desain
                <ArrowUpRight size={16} />
              </a>
              <Link href="/fitur" className="temura-text-link type-label">
                Lihat fitur
                <ArrowUpRight size={16} />
              </Link>
            </div>
            <p className="type-body temura-hero-note">Mulai Rp{Math.min(...INVITATION_PLANS.map((plan) => plan.price)).toLocaleString("id-ID")}</p>
          </div>
        </div>
      </section>
      <section id="desain" className="temura-section temura-container">
        <div className="temura-section-heading"><h2 className="type-display">Desain</h2><Link className="temura-inline-link type-label" href="/desain">Lihat semua desain<ArrowUpRight size={18} /></Link></div>
        <DesignShowcase />
      </section>
      <PortfolioSection />
      <ProductSections />
      <PricingSection />
    </div>
  );
}
