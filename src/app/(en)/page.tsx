import { messages } from "@/i18n/messages";
import { getLocale, localPath, type Locale, type PageProps } from "@/i18n/locale";
import { getData } from "@/i18n/data";
import { createPageMetadata } from "@/lib/metadata";
import { PageJsonLd } from "@/components/seo/page-json-ld";
import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { ResearchSignal } from "@/components/home/research-signal";
import { PublicationEntry } from "@/components/publications/publication-entry";
import { ResearchCard } from "@/components/research/research-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { PersonJsonLd } from "@/components/seo/person-json-ld";

const featuredThemeIds = new Set(["strain-engineering", "smart-windows", "laser-writing"]);

function pageInfo(locale: Locale) {
  const { title, description } = getData(locale).siteConfig;
  return { locale, title, description, path: "/", image: "/og-image-v2.png" };
}

export async function generateMetadata({ params }: PageProps) {
  return createPageMetadata(pageInfo(getLocale((await params).locale)));
}

export default async function HomePage({ params }: PageProps) {
  const locale = getLocale((await params).locale);
  const t = messages[locale].home;
  const { experience, featuredArticles, currentFocus, researchThemes, researchWorkflow, siteConfig } = getData(locale);
  const featuredThemes = researchThemes.filter((theme) => featuredThemeIds.has(theme.id));
  const secondaryThemes = researchThemes.filter((theme) => !featuredThemeIds.has(theme.id));
  const currentRole = experience[0];

  return (
    <>
      <PageJsonLd {...pageInfo(locale)} />
      <PersonJsonLd locale={locale} />
      <section className="hero shell">
        <div className="hero-copy">
          <div>
            <p className="eyebrow">{t.tagline}</p>
            <h1>
              {t.headline}
              <span>{t.secondLine}</span>
            </h1>
            <p className="hero-intro">{siteConfig.shortBio}</p>
            <div className="button-row">
              <Link className="button-primary" href={localPath(locale, "/research/")}>
                {t.explore} <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="button-secondary" href={localPath(locale, "/publications/")}>
                {t.read}
              </Link>
            </div>
          </div>
          <div className="hero-keywords">
            <span className="hero-keyword-label">{t.workflow}</span>
            <ul>
              {researchWorkflow.map((stage) => <li key={stage}>{stage}</li>)}
            </ul>
          </div>
        </div>
        <div className="hero-visual-wrap">
          <ResearchSignal locale={locale} />
        </div>
      </section>

      <section className="section section-rule shell" id="research">
        <Reveal>
          <SectionHeading
            eyebrow={t.featured}
            title={t.projects}
            description={t.projectIntro}
          />
        </Reveal>
        <div className="featured-research-grid">
          {featuredThemes.map((theme, index) => (
            <Reveal key={theme.id} delay={index * 0.06}>
              <ResearchCard locale={locale} theme={theme} />
            </Reveal>
          ))}
        </div>
        <Reveal className="secondary-research-block">
          <div className="secondary-research-heading">
            <div>
              <p className="eyebrow">{t.more}</p>
              <h2>{t.directions}</h2>
            </div>
            <p>{t.additionalIntro}</p>
          </div>
          <div className="secondary-research-grid">
            {secondaryThemes.map((theme) => (
              <Link key={theme.id} href={localPath(locale, theme.href)}>
                <span>{theme.index}</span>
                <div>
                  <h3>{theme.title}</h3>
                  <p>{theme.description}</p>
                  <ul aria-label={t.topicLabel.replace("{title}", theme.title)}>
                    {theme.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section publication-section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow={t.selected}
              title={t.articles}
              description={t.articleIntro}
            />
          </Reveal>
          <div className="publication-list">
            {featuredArticles.map((article, index) => (
              <Reveal key={article.id} delay={index * 0.05}>
                <PublicationEntry article={article} ordinal={index + 1} />
              </Reveal>
            ))}
          </div>
          <div className="section-link-row">
            <Link className="text-link" href={localPath(locale, "/publications/")}>
              {t.all} <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-rule home-current-section">
        <div className="shell home-current-grid">
          <Reveal className="home-current-role">
            <p className="eyebrow">{t.current}</p>
            <span>{currentRole.period}</span>
            <h2>{currentRole.title}</h2>
            <h3>{currentRole.organization}</h3>
            <p>{currentRole.description}</p>
            <Link className="text-link" href={localPath(locale, "/experience/")}>
              {t.history} <ArrowRight aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal className="home-current-focus" delay={0.08}>
            <p className="eyebrow">{t.focus}</p>
            <h2>{t.questions}</h2>
            <div>
              {currentFocus.map((item, index) => (
                <article key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <small>{item.label}</small>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section shell">
        <Reveal>
          <div className="contact-banner">
            <div>
              <p className="eyebrow">{t.contact}</p>
              <h2>{t.invitation}</h2>
            </div>
            <div className="contact-banner-action">
              <a className="button-primary" href={`mailto:${siteConfig.email}`}>
                <Mail aria-hidden="true" /> {t.email}
              </a>
              <span>{siteConfig.location}</span>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
