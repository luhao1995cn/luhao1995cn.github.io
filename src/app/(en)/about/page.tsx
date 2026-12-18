import { messages } from "@/i18n/messages";
import { getLocale, type Locale, type PageProps } from "@/i18n/locale";
import { getData } from "@/i18n/data";
import { createPageMetadata } from "@/lib/metadata";
import { PageJsonLd } from "@/components/seo/page-json-ld";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { withBasePath } from "@/lib/paths";

function pageInfo(locale: Locale) {
  const { metaTitle: title, metaDescription: description } = messages[locale].about;
  return { locale, title, description, path: "/about/" };
}

export async function generateMetadata({ params }: PageProps) {
  return createPageMetadata(pageInfo(getLocale((await params).locale)));
}

export default async function AboutPage({ params }: PageProps) {
  const locale = getLocale((await params).locale);
  const t = messages[locale].about;
  const { capabilities, siteConfig, broaderInterests } = getData(locale);

  return (
    <>
      <PageJsonLd {...pageInfo(locale)} />
      <PageHeader
        eyebrow={t.label}
        title={t.title}
        intro={t.intro}
      />

      <section className="section section-rule shell about-profile">
        <Reveal className="about-portrait">
          <Image
            src={withBasePath(siteConfig.profileImage)}
            alt={siteConfig.profileImageAlt}
            width={768}
            height={980}
            priority
            sizes="(max-width: 800px) 100vw, 38vw"
          />
          <div className="portrait-caption">
            <span>{siteConfig.fullName}</span>
            <span>{siteConfig.location}</span>
          </div>
        </Reveal>
        <Reveal className="about-narrative" delay={0.08}>
          <p className="eyebrow">{t.perspective}</p>
          <h2>{t.process}</h2>
          <p className="about-lead">
            {t.question}
          </p>
          <p>
            {t.materials}
          </p>
          <p>
            {t.recent}
          </p>
          <p>
            {t.background}
          </p>
          <a className="text-link" href="https://doi.org/10.22029/jlupub-20608" target="_blank" rel="noreferrer">
            {t.thesis} <ArrowUpRight aria-hidden="true" />
          </a>
        </Reveal>
      </section>

      <section className="section capability-section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow={t.practice}
              title={t.toolkit}
              description={t.methods}
            />
          </Reveal>
          <div className="capability-grid">
            {capabilities.map((group, index) => (
              <Reveal key={group.label} delay={index * 0.08}>
                <article className="capability-card">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{group.label}</h3>
                  <ul>
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.interests}
            title={t.additional}
            description={t.related}
          />
        </Reveal>
        <div className="interest-list">
          {broaderInterests.map((interest, index) => (
            <Reveal key={interest} delay={index * 0.04}>
              <div className="interest-item">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{interest}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
