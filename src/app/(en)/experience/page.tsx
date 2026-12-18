import { messages } from "@/i18n/messages";
import { getLocale, type Locale, type PageProps } from "@/i18n/locale";
import { getData } from "@/i18n/data";
import { createPageMetadata } from "@/lib/metadata";
import { PageJsonLd } from "@/components/seo/page-json-ld";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

function pageInfo(locale: Locale) {
  const { metaTitle: title, metaDescription: description } = messages[locale].experience;
  return { locale, title, description, path: "/experience/" };
}

export async function generateMetadata({ params }: PageProps) {
  return createPageMetadata(pageInfo(getLocale((await params).locale)));
}

export default async function ExperiencePage({ params }: PageProps) {
  const locale = getLocale((await params).locale);
  const t = messages[locale].experience;
  const { conferences, education, experience, researchProjects } = getData(locale);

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
            eyebrow={t.career}
            title={t.positions}
            description={t.careerIntro}
          />
        </Reveal>
        <Reveal>
          <ExperienceTimeline items={experience} />
        </Reveal>
      </section>

      <section className="section education-section">
        <div className="shell">
          <Reveal>
            <SectionHeading
            eyebrow={t.education}
            title={t.degrees}
            description={t.educationIntro}
            />
          </Reveal>
          <Reveal>
            <ExperienceTimeline items={education} />
          </Reveal>
        </div>
      </section>

      <section className="section section-rule shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.programmes}
            title={t.projects}
            description={t.projectIntro}
          />
        </Reveal>
        <div className="project-evidence-grid">
          {researchProjects.map((project, index) => (
            <Reveal key={`${project.period}-${project.title}`} delay={Math.min(index * 0.05, 0.2)}>
              <article className="project-evidence-card">
                <div className="project-evidence-meta">
                  <span>{project.period}</span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{project.title}</h3>
                <p className="project-evidence-organization">{project.organization}</p>
                <p>{project.summary}</p>
                <ul>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
                <div className="project-evidence-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section experience-practice">
        <div className="shell experience-practice-grid">
          <Reveal>
            <div>
              <p className="eyebrow">{t.practice}</p>
              <h2>{t.skills}</h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="experience-prose">
              <p>
                {t.fabrication}
              </p>
              <p>
                {t.analysis}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-rule shell">
        <Reveal>
          <SectionHeading
            eyebrow={t.presentations}
            title={t.exchange}
            description={t.exchangeIntro}
          />
        </Reveal>
        <div className="conference-list conference-list-compact">
          {conferences.map((conference) => (
            <div key={`${conference.year}-${conference.title}-${conference.location}`} className="conference-row">
              <span>{conference.year}</span>
              <h3>{conference.title}</h3>
              <p>{conference.location}</p>
              <p>{conference.contributionLabel}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
