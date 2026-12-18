import { messages } from "@/i18n/messages";
import { getLocale, type Locale, type PageProps } from "@/i18n/locale";
import { getData } from "@/i18n/data";
import { createPageMetadata } from "@/lib/metadata";
import { PageJsonLd } from "@/components/seo/page-json-ld";
import type { ExperienceItem, JournalArticle } from "@/types/content";
import { ExternalLink, Mail, MapPin } from "lucide-react";

function CompactTimeline({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="cv-timeline">
      {items.map((item) => (
        <article key={`${item.period}-${item.title}`}>
          <span>{item.period}</span>
          <div>
            <h3>{item.title}</h3>
            {item.organization ? <h4>{item.organization}</h4> : null}
            <p>{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function Authors({ value }: { value: string }) {
  return value.split(/(Hao Lu)/g).map((part, index) =>
    part === "Hao Lu" ? <strong key={index}>{part}</strong> : part
  );
}

function PublicationList({ articles }: { articles: JournalArticle[] }) {
  return (
    <ol className="cv-publications">
      {articles.map((article) => (
        <li key={article.id}>
          <p><Authors value={article.authors} /></p>
          <h3>{article.title}</h3>
          <p>
            {article.journal ? <em>{article.journal}</em> : null}
            {article.details ? `, ${article.details}` : ""} ({article.year})
            {article.doi ? (
              <> · <a href={article.doi}>DOI</a></>
            ) : null}
          </p>
        </li>
      ))}
    </ol>
  );
}

function pageInfo(locale: Locale) {
  const { metaTitle: title, metaDescription: description } = messages[locale].cv;
  return { locale, title, description, path: "/cv/" };
}

export async function generateMetadata({ params }: PageProps) {
  return createPageMetadata(pageInfo(getLocale((await params).locale)));
}

export default async function CVPage({ params }: PageProps) {
  const locale = getLocale((await params).locale);
  const t = messages[locale].cv;
  const { education, experience, meetingAbstracts, patents, peerReviewedArticles, capabilities, researchKeywords, siteConfig, socialLinks } = getData(locale);

  return (
    <section className="cv-page shell">
      <PageJsonLd {...pageInfo(locale)} />
      <header className="cv-header">
        <div>
          <p className="eyebrow">{t.title}</p>
          <h1>{siteConfig.fullName}</h1>
          <p>{siteConfig.role}</p>
        </div>
        <address>
          <a href={`mailto:${siteConfig.email}`}><Mail aria-hidden="true" /> {siteConfig.email}</a>
          <span><MapPin aria-hidden="true" /> {siteConfig.location}</span>
          {socialLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              <ExternalLink aria-hidden="true" /> {link.label}
            </a>
          ))}
        </address>
      </header>

      <div className="cv-note print-hidden">
        {t.notice}
      </div>

      <div className="cv-layout">
        <aside>
          <section className="cv-section">
            <h2>{t.focus}</h2>
            <ul>{researchKeywords.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="cv-section">
            <h2>{t.methods}</h2>
            {capabilities.map((group) => (
              <div key={group.label} className="cv-method-group">
                <h3>{group.label}</h3>
                <p>{group.items.join(" · ")}</p>
              </div>
            ))}
          </section>
          <section className="cv-section">
            <h2>{t.patents}</h2>
            <p>{t.patentCount.replace("{n}", String(patents.length))}</p>
          </section>
        </aside>

        <div>
          <section className="cv-section">
            <h2>{t.profile}</h2>
            <p className="cv-profile">{siteConfig.shortBio}</p>
          </section>
          <section className="cv-section">
            <h2>{t.experience}</h2>
            <CompactTimeline items={experience} />
          </section>
          <section className="cv-section cv-section-education">
            <h2>{t.education}</h2>
            <CompactTimeline items={education} />
          </section>
          <section className="cv-section cv-section-publications">
            <h2>{t.papers}</h2>
            <PublicationList articles={peerReviewedArticles} />
          </section>
          <section className="cv-section cv-section-abstracts">
            <h2>{t.abstracts}</h2>
            <PublicationList articles={meetingAbstracts} />
          </section>
        </div>
      </div>
    </section>
  );
}
