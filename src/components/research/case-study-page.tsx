import { messages } from "@/i18n/messages";
import { localPath, type LocalizedProps } from "@/i18n/locale";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { getData } from "@/i18n/data";
import { withBasePath } from "@/lib/paths";
import type { ResearchCaseStudy } from "@/types/content";

function EvidenceLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return <Link href={href}>{children}</Link>;
}

export function CaseStudyPage({ study, locale }: LocalizedProps & { study: ResearchCaseStudy }) {
  const t = messages[locale].study;
  const otherStudies = getData(locale).researchCases.filter((item) => item.slug !== study.slug);

  return (
    <article className="case-study">
      <header className="case-hero shell">
        <Reveal>
          <Link className="case-back-link" href={localPath(locale, "/research/")}>
            <ArrowLeft aria-hidden="true" /> {t.all}
          </Link>
          <p className="eyebrow">{t.caseLabel} {study.index} · {study.eyebrow}</p>
          <h1>{study.title}</h1>
          <p className="case-hero-summary">{study.summary}</p>
          <div className="case-meta">
            <div>
              <span>{t.period}</span>
              <strong>{study.period}</strong>
            </div>
            <div>
              <span>{t.context}</span>
              <strong>{study.organization}</strong>
            </div>
            <div>
              <span>{t.status}</span>
              <strong>{study.status}</strong>
            </div>
          </div>
        </Reveal>

        <Reveal className={`case-hero-media case-hero-media-${study.slug}`} delay={0.08}>
          <Image
            src={withBasePath(study.image)}
            alt={study.imageAlt}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 82vw"
          />
          <ul aria-label={t.topics}>
            {study.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </Reveal>
      </header>

      <section className="section section-rule shell case-question">
        <Reveal>
          <p className="eyebrow">{t.question}</p>
          <h2>{study.question}</h2>
        </Reveal>
      </section>

      <section className="section case-workflow-section">
        <div className="shell">
          <Reveal>
            <div className="case-section-heading">
              <div>
                <p className="eyebrow">{t.approach}</p>
                <h2>{t.workflow}</h2>
              </div>
              <p>{t.intro}</p>
            </div>
          </Reveal>
          <div className="case-workflow-grid">
            {study.workflow.map((item, index) => (
              <Reveal key={item.step} delay={index * 0.07}>
                <article>
                  <span>{item.step}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-rule shell case-contribution-grid">
        <Reveal>
          <p className="eyebrow">{t.contribution}</p>
          <h2>{t.work}</h2>
          <ul className="case-check-list">
            {study.contributions.map((item) => (
              <li key={item}><Check aria-hidden="true" /> <span>{item}</span></li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="case-significance" delay={0.08}>
          <p className="eyebrow">{t.meaning}</p>
          <p>{study.significance}</p>
        </Reveal>
      </section>

      {study.gallery ? (
        <section className="section case-gallery-section">
          <div className="shell">
            <Reveal>
              <div className="case-section-heading">
                <div>
                  <p className="eyebrow">{t.images}</p>
                  <h2>{t.gallery}</h2>
                </div>
              </div>
            </Reveal>
            <div className="case-gallery">
              {study.gallery.map((item, index) => (
                <Reveal key={item.image} delay={index * 0.07}>
                  <figure>
                    <div>
                      <Image
                        src={withBasePath(item.image)}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 700px) 100vw, 50vw"
                      />
                    </div>
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section case-evidence-section">
        <div className="shell">
          <Reveal>
            <div className="case-section-heading">
              <div>
                <p className="eyebrow">{t.evidence}</p>
                <h2>{t.records}</h2>
              </div>
              <p>{t.recordsIntro}</p>
            </div>
          </Reveal>
          <div className="case-evidence-list">
            {study.evidence.map((item, index) => {
              const content = (
                <>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <p>{item.label}</p>
                    <h3>{item.title}</h3>
                    <small>{item.detail}</small>
                  </div>
                  {item.href ? <ArrowUpRight aria-hidden="true" /> : null}
                </>
              );

              return (
                <Reveal key={`${item.label}-${item.title}`} delay={index * 0.05}>
                  {item.href ? (
                    <EvidenceLink href={localPath(locale, item.href)}>{content}</EvidenceLink>
                  ) : (
                    <div className="case-evidence-item">{content}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-rule shell case-more">
        <Reveal>
          <p className="eyebrow">{t.more}</p>
          <h2>{t.continue}</h2>
        </Reveal>
        <div>
          {otherStudies.map((item) => (
            <Link key={item.slug} href={localPath(locale, `/research/${item.slug}/`)}>
              <span>{item.index}</span>
              <strong>{item.title}</strong>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
