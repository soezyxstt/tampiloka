import { JsonLd } from "@/components/json-ld";
import type { LegalDocumentCopy } from "@/i18n/legal-copy";
import { Link } from "@/i18n/navigation";
import type { InternalPathname, Locale } from "@/i18n/routing";
import { CONTACT } from "@/lib/contact-links";
import { webPageSchema } from "@/lib/seo";

type LegalDocumentProps = {
  locale: Locale;
  path: "/privacy" | "/terms";
  copy: LegalDocumentCopy;
  relatedHref: InternalPathname;
  relatedLabel: string;
};

export function LegalDocument({ locale, path, copy, relatedHref, relatedLabel }: LegalDocumentProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      webPageSchema({
        path,
        locale,
        title: `${copy.metadata.title} | Tampiloka`,
        description: copy.metadata.description,
      }),
    ],
  };

  return (
    <div className="inner-page inner-page--legal">
      <JsonLd data={structuredData} />
      <section className="legal-page__intro" aria-labelledby="legal-title">
        <h1 id="legal-title" className="type-display-xl">{copy.title}</h1>
        <p className="type-body-lg">{copy.intro}</p>
        <p className="legal-page__updated type-body">
          {copy.lastUpdatedLabel}: {copy.lastUpdated}
        </p>
      </section>

      <div className="legal-page__body">
        {copy.sections.map((section, index) => {
          const headingId = `legal-section-${index + 1}`;
          return (
            <section key={section.title} className="legal-page__section" aria-labelledby={headingId}>
              <h2 id={headingId} className="type-heading-2">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-body-lg">{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul className="legal-page__list type-body-lg">
                  {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              ) : null}
            </section>
          );
        })}

        <section className="legal-page__section legal-page__contact" aria-labelledby="legal-contact">
          <h2 id="legal-contact" className="type-heading-2">{copy.contactTitle}</h2>
          <p className="type-body-lg">
            {copy.contactLead}{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </p>
          <p className="type-body-lg legal-page__related">
            <Link href={relatedHref}>{relatedLabel}</Link>
          </p>
        </section>
      </div>
    </div>
  );
}
