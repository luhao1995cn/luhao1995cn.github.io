import { messages } from "@/i18n/messages";
import { getLocale, type Locale, type PageProps } from "@/i18n/locale";
import { getData } from "@/i18n/data";
import { createPageMetadata } from "@/lib/metadata";
import { PageJsonLd } from "@/components/seo/page-json-ld";
import { ExternalLink } from "lucide-react";
import { PublicationEntry } from "@/components/publications/publication-entry";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PublicationsJsonLd } from "@/components/seo/publications-json-ld";

function pageInfo(locale: Locale) {
  const { metaTitle: title, metaDescription: description } = messages[locale].publications;
  return { locale, title, description, path: "/publications/" };
}

export async function generateMetadata({ params }: PageProps) {
  return createPageMetadata(pageInfo(getLocale((await params).locale)));
}

export default async function PublicationsPage({ params }: PageProps) {
  const locale = getLocale((await params).locale);
  const t = messages[locale].publications;
  const { conferences, doctoralTheses, meetingAbstracts, patents, peerReviewedArticles, unverifiedPublicationRecords } = getData(locale);

  return (
    <>
      <PageJsonLd {...pageInfo(locale)} />
      <PublicationsJsonLd locale={locale} />
      <PageHeader
        eyebrow={t.label}
        title={t.title}
        intro={t.intro}
      />

      <section id="doctoral-thesis" className="section section-rule shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.doctoral}
            title={t.thesis}
            description={t.thesisIntro}
          />
        </Reveal>
        <div className="publication-list">
          {doctoralTheses.map((thesis) => (
            <PublicationEntry key={thesis.id} article={thesis} />
          ))}
        </div>
      </section>

      <section className="section section-rule shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.paperCount.replace("{n}", String(peerReviewedArticles.length))}
            title={t.papers}
            description={t.paperIntro}
          />
        </Reveal>
        <div className="publication-list">
          {peerReviewedArticles.map((article, index) => (
            <Reveal key={article.id} delay={Math.min(index * 0.035, 0.2)}>
              <PublicationEntry article={article} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-rule shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.abstractCount.replace("{n}", String(meetingAbstracts.length))}
            title={t.abstracts}
            description={t.abstractIntro}
          />
        </Reveal>
        <div className="publication-list">
          {meetingAbstracts.map((article, index) => (
            <Reveal key={article.id} delay={Math.min(index * 0.035, 0.2)}>
              <PublicationEntry article={article} />
            </Reveal>
          ))}
        </div>
      </section>

      {unverifiedPublicationRecords.length ? (
        <section className="section section-rule shell">
          <Reveal>
            <SectionHeading
              eyebrow={t.pending}
              title={t.additional}
              description={t.pendingIntro}
            />
          </Reveal>
          <div className="publication-list">
            {unverifiedPublicationRecords.map((article) => (
              <PublicationEntry key={article.id} article={article} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="section patent-section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow={t.patentCount.replace("{n}", String(patents.length))}
              title={t.patents}
              description={t.patentIntro}
            />
          </Reveal>
          <div className="patent-grid">
            {patents.map((patent, index) => (
              <Reveal key={patent.id} delay={index * 0.05}>
                <article id={patent.id} className="patent-card">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p className="patent-id">
                    {patent.publicationNumber.endsWith("U") ? t.utilityModel : t.patentApplication}{" "}
                    <a
                      href={`https://patents.google.com/patent/${patent.publicationNumber}/zh`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {patent.publicationNumber} <ExternalLink size={10} aria-hidden="true" />
                    </a>
                  </p>
                  <h3>{patent.title}</h3>
                  <p>{patent.authors}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.exchange}
            title={t.conferences}
            description={t.conferenceIntro}
          />
        </Reveal>
        <div className="conference-list">
          {conferences.map((conference) => (
            <div key={`${conference.year}-${conference.title}-${conference.location}`} className="conference-row">
              <span>{conference.year}</span>
              <h3>{conference.title}</h3>
              <p>{conference.location}</p>
              <p>{conference.contributionLabel}</p>
              <ExternalLink aria-hidden="true" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
