import { messages } from "@/i18n/messages";
import { getLocale, type Locale, type PageProps } from "@/i18n/locale";
import { getData } from "@/i18n/data";
import { createPageMetadata } from "@/lib/metadata";
import { PageJsonLd } from "@/components/seo/page-json-ld";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ResearchCard } from "@/components/research/research-card";
import { SectionHeading } from "@/components/ui/section-heading";

function pageInfo(locale: Locale) {
  const { metaTitle: title, metaDescription: description } = messages[locale].research;
  return { locale, title, description, path: "/research/" };
}

export async function generateMetadata({ params }: PageProps) {
  return createPageMetadata(pageInfo(getLocale((await params).locale)));
}

export default async function ResearchPage({ params }: PageProps) {
  const locale = getLocale((await params).locale);
  const t = messages[locale].research;
  const { broaderInterests, researchApproach, researchThemes, capabilities } = getData(locale);

  return (
    <>
      <PageJsonLd {...pageInfo(locale)} />
      <PageHeader
        eyebrow={t.label}
        title={t.title}
        intro={t.intro}
      />

      <section className="section section-rule shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.approach}
            title={t.steps}
            description={t.approachIntro}
          />
        </Reveal>
        <div className="approach-grid">
          {researchApproach.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.08}>
              <article className="approach-card">
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section research-page-themes">
        <div className="shell">
          <Reveal>
            <SectionHeading
            eyebrow={t.domains}
            title={t.systems}
            description={t.domainIntro}
            />
          </Reveal>
          <div className="research-grid">
            {researchThemes.map((theme, index) => (
              <Reveal key={theme.id} delay={index * 0.05}>
                <ResearchCard locale={locale} theme={theme} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.methods}
            title={t.capabilities}
            description={t.methodIntro}
          />
        </Reveal>
        <div className="methods-table">
          {capabilities.map((group) => (
            <div key={group.label} className="methods-row">
              <h3>{group.label}</h3>
              <div>{group.items.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          ))}
        </div>
        <div className="research-interest-note">
          <p className="eyebrow">{t.interests}</p>
          <p>{broaderInterests.join(" · ")}</p>
        </div>
      </section>
    </>
  );
}
