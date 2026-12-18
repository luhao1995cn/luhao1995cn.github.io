import { messages } from "@/i18n/messages";
import { getLocale, type Locale, type PageProps } from "@/i18n/locale";
import { getData } from "@/i18n/data";
import { createPageMetadata } from "@/lib/metadata";
import { PageJsonLd } from "@/components/seo/page-json-ld";
import { ArrowUpRight, Copy, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";

function pageInfo(locale: Locale) {
  const { metaTitle: title, metaDescription: description } = messages[locale].contact;
  return { locale, title, description, path: "/contact/" };
}

export async function generateMetadata({ params }: PageProps) {
  return createPageMetadata(pageInfo(getLocale((await params).locale)));
}

export default async function ContactPage({ params }: PageProps) {
  const locale = getLocale((await params).locale);
  const t = messages[locale].contact;
  const { siteConfig, socialLinks } = getData(locale);

  return (
    <>
      <PageJsonLd {...pageInfo(locale)} />
      <PageHeader
        eyebrow={t.label}
        title={t.title}
        intro={t.intro}
      />

      <section className="section section-rule shell contact-grid">
        <Reveal className="contact-primary">
          <p className="eyebrow">{t.email}</p>
          <a href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <p>{t.purpose}</p>
        </Reveal>
        <Reveal className="contact-details" delay={0.08}>
          <div className="contact-detail-row">
            <MapPin aria-hidden="true" />
            <div>
              <span>{t.location}</span>
              <p>{siteConfig.location}</p>
            </div>
          </div>
          <div className="contact-detail-row">
            <Copy aria-hidden="true" />
            <div>
              <span>{t.profiles}</span>
              <nav aria-label={t.profileLabel}>
                {socialLinks.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label} <ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section contact-note-section">
        <div className="shell">
          <Reveal>
            <div className="contact-note">
              <span>01</span>
              <p>
                {t.notice}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
