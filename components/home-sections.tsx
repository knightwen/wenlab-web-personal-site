import type { HomeCopy, Locale, Project, SectionId } from "@/content/types";
import { ProjectCard } from "./project-card";

export function Hero({ t, sections }: { t: HomeCopy; sections: SectionId[] }) {
  return (
    <section className="hero shell" aria-labelledby="hero-heading">
        <div className="hero-glow" aria-hidden="true" />
        <p className="kicker"><span />{t.eyebrow}</p>
        <h1 id="hero-heading">{t.headline}</h1>
        <p className="hero-intro">{t.intro}</p>
        <div className="hero-actions">
          {sections.includes("work") && <a className="button button-primary" href="#work">{t.viewWork}<span>↘</span></a>}
          {sections.includes("about") && <a className="button button-secondary" href="#about">{t.readStory}<span>→</span></a>}
        </div>
        <div className="credential" aria-label="Credentials">
          {t.credential.map((item, index) => (
            <span key={item} className={index === 0 ? "credential-name" : index === 2 ? "credential-honor" : ""}>
              {item}
            </span>
          ))}
        </div>
        <div className="pillar-row">
          {t.pillars.map(([number, title, sub], index) => (
            <div className={`pillar pillar-${index + 1}`} key={number}>
              <span className="pillar-number">{number}</span>
              <span><strong>{title}</strong><small>{sub}</small></span>
            </div>
          ))}
        </div>
      </section>
  );
}

export function Work({ t, projects, locale, profile }: { t: HomeCopy; projects: Project[]; locale: Locale; profile: string | undefined }) {
  return (
    <section className="section shell" id="work" aria-labelledby="work-heading">
        <div className="section-heading">
          <div><p className="eyebrow mech-text">{t.workEyebrow}</p><h2 id="work-heading">{t.workTitle}</h2></div>
          <p>{t.workIntro}</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} locale={locale} profile={profile} />
          ))}
        </div>
      </section>
  );
}

export function Explore({ t }: { t: HomeCopy }) {
  return (
    <section className="section shell explore-section" id="exploration" aria-labelledby="explore-heading">
        <div className="explore-card">
          <div className="signal" aria-hidden="true"><span/><span/><span/></div>
          <div className="explore-copy">
            <p className="eyebrow ai-text">{t.exploreEyebrow}</p>
            <h2 id="explore-heading">{t.exploreTitle}</h2>
            <p>{t.exploreText}</p>
          </div>
          <div className="experiment-label"><span/>EXPERIMENTAL</div>
        </div>
      </section>
  );
}

export function About({ t, locale }: { t: HomeCopy; locale: Locale }) {
  return (
    <section className="section shell" id="about" aria-labelledby="about-heading">
        <div className="about-grid">
          <div className="about-copy">
            <p className="eyebrow code-text">{t.aboutEyebrow}</p>
            <h2 id="about-heading">{t.aboutTitle}</h2>
            {t.aboutBody.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div>
          <h3 className="cv-heading">{locale === "zh" ? "工程与研究经历" : "Engineering & research"}</h3>
          <ol className="journey-list">
            {t.journey.map(([label, title, description], index) => (
              <li key={title}>
                <span className="journey-number">0{index + 1}</span>
                <div><small>{label}</small><h3>{title}</h3><p>{description}</p></div>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>
  );
}

export function Resume({ t, locale }: { t: HomeCopy; locale: Locale }) {
  return (
    <section className="section shell" id="resume" aria-labelledby="resume-heading">
        <h2 className="cv-heading">{locale === "zh" ? "教育背景" : "Education"}</h2>
        <ol className="education-list">
          {t.education.map(([dates, degree, detail]) => (
            <li key={degree}><small>{dates}</small><div><h3>{degree}</h3><p>{detail}</p></div></li>
          ))}
        </ol>
        <div className="resume-panel">
          <div className="resume-top">
            <div><p className="eyebrow mech-text">{t.resumeEyebrow}</p><h2 id="resume-heading">{t.resumeTitle}</h2></div>
            <span className="resume-code">CV / 2026</span>
          </div>
          <div className="skill-grid">
            {t.skillGroups.map(([group, skills], index) => (
              <div className={`skill-group skill-${index + 1}`} key={group as string}>
                <h3>{group}</h3>
                <ul>{(skills as readonly string[]).map(skill => <li key={skill}>{skill}</li>)}</ul>
              </div>
            ))}
          </div>
          <p className="resume-note">{t.resumeNote}</p>
          {t.resumeUrl && <a className="button button-secondary" href={t.resumeUrl}>{locale === "zh" ? "查看简历 PDF" : "View résumé PDF"}</a>}
        </div>
      </section>
  );
}

export function Contact({ t }: { t: HomeCopy }) {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
        <div className="shell contact-inner">
          <p className="eyebrow ai-text">{t.contactEyebrow}</p>
          <h2 id="contact-heading">{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          {t.contactUrl ? <a className="button button-primary" href={t.contactUrl}>{t.contactButton}</a>
            : <button className="button button-primary" type="button" disabled>{t.contactButton}</button>}
        </div>
      </section>
  );
}
