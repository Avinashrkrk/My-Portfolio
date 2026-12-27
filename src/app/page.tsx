import Link from "next/link";
import { HeroTerminal } from "@/components/HeroTerminal";
import { ProjectPreviewFrame } from "@/components/ProjectPreviewFrame";
import {
  experience,
  projects,
  researchAndAwards,
  siteConfig,
  skillGroups,
} from "@/lib/site";

export default function HomePage() {
  const { education, paper, awards } = researchAndAwards;
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <div>
      {/* 1. HOME — Option B Full-Width Swiss Masthead + Compact Horizontal Console Strip */}
      <section
        id="home"
        className="border-b border-rule"
        style={{ backgroundColor: "var(--color-bg)" }}
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8 pt-7 pb-8 sm:pt-10 sm:pb-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-rule pb-6">
            <div>
              <h1 className="font-ui font-bold tracking-[-0.03em] leading-[1.02] text-[40px] sm:text-[56px] md:text-[68px] text-text">
                {siteConfig.name}
              </h1>
              <p
                className="font-ui text-lg sm:text-xl font-semibold mt-2"
                style={{ color: "var(--color-accent)" }}
              >
                {siteConfig.role}
              </p>
            </div>
            <div className="md:text-right space-y-1 max-w-[44ch]">
              <p className="text-text text-[16px] leading-snug">
                {siteConfig.intro}
              </p>
              <p className="font-ui text-sm text-muted">
                {siteConfig.availability} · {siteConfig.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 font-ui text-sm">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={siteConfig.resumePath}
                download="Avinash_Pathak_Resume.pdf"
                className="plain-link inline-flex items-center px-4 py-2 font-medium hover:opacity-90"
                style={{
                  backgroundColor: "var(--color-accent)",
                  color: "var(--color-accent-fg)",
                  border: "1px solid var(--color-accent)",
                }}
              >
                Download resume
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="plain-link inline-flex items-center border border-rule bg-surface px-3.5 py-2 text-text hover:border-accent"
              >
                Email
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="plain-link inline-flex items-center border border-rule bg-surface px-3.5 py-2 text-text hover:border-accent"
              >
                GitHub
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="plain-link inline-flex items-center border border-rule bg-surface px-3.5 py-2 text-text hover:border-accent"
              >
                LinkedIn
              </a>
            </div>
            <span className="font-ui text-xs text-muted hidden sm:inline">
              Case studies open from project cards below
            </span>
          </div>

          <HeroTerminal />
        </div>
      </section>

      {/* 2. PROJECTS — Contrasted band with large visual cards */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="border-b border-rule"
        style={{ backgroundColor: "var(--color-band)" }}
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8 py-14 sm:py-16">
          <div className="flex items-baseline justify-between gap-4 mb-8">
            <h2
              id="projects-heading"
              className="font-ui text-3xl font-bold tracking-tight text-text"
            >
              Projects
            </h2>
            <span className="font-ui text-sm text-muted">
              Selected work &amp; case studies
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, idx) => (
              <article
                key={project.slug}
                className={`group border border-rule bg-surface p-5 sm:p-6 flex flex-col justify-between gap-5 ${
                  idx === 2 ? "md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr] md:gap-8 md:items-center" : ""
                }`}
              >
                {project.previewKind && (
                  <ProjectPreviewFrame kind={project.previewKind} />
                )}

                <div className="flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-ui text-xl font-semibold text-text">
                      {project.mdxSlug ? (
                        <Link
                          href={`/work/${project.mdxSlug}`}
                          className="plain-link"
                        >
                          {project.title}
                        </Link>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <span className="font-ui text-xs text-muted whitespace-nowrap">
                      {project.date} · {project.label}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[15px] leading-relaxed text-text">
                    {project.description}
                  </p>

                  <p className="mt-3 font-mono text-xs text-muted">
                    {project.stack}
                  </p>

                  <div className="mt-4 pt-3 border-t border-rule flex flex-wrap items-center gap-x-5 gap-y-2 font-ui text-sm">
                    {project.mdxSlug && (
                      <Link href={`/work/${project.mdxSlug}`}>
                        Read case study
                      </Link>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live demo
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Other projects compact list */}
          <div className="mt-10 border border-rule bg-surface px-5 sm:px-6 divide-y divide-rule">
            {otherProjects.map((project) => (
              <div
                key={project.slug}
                className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-8"
              >
                <div className="min-w-0">
                  <span className="font-ui font-semibold text-text">
                    {project.title}
                  </span>
                  <span className="text-muted text-[15px]">
                    {" "}
                    — {project.description}
                  </span>
                  <p className="font-mono text-xs text-muted mt-0.5">
                    {project.stack}
                  </p>
                </div>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-ui text-sm shrink-0"
                  >
                    Code
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SKILLS */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="border-b border-rule"
        style={{ backgroundColor: "var(--color-bg)" }}
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8 py-14 sm:py-16">
          <h2
            id="skills-heading"
            className="font-ui text-3xl font-bold tracking-tight text-text mb-8"
          >
            Skills
          </h2>
          <dl className="divide-y divide-rule border-y border-rule">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="py-5 grid grid-cols-1 sm:grid-cols-[200px_minmax(0,1fr)] gap-y-1 sm:gap-x-8"
              >
                <dt className="font-ui text-sm font-semibold text-text sm:pt-0.5">
                  {group.label}
                </dt>
                <dd className="text-text text-[16px] leading-relaxed">
                  {group.items}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. EXPERIENCE */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-b border-rule"
        style={{ backgroundColor: "var(--color-band)" }}
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8 py-14 sm:py-16">
          <h2
            id="experience-heading"
            className="font-ui text-3xl font-bold tracking-tight text-text mb-8"
          >
            Experience
          </h2>
          <div className="space-y-6">
            {experience.map((entry) => (
              <article
                key={`${entry.company}-${entry.date}`}
                className="border border-rule bg-surface p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-[170px_minmax(0,1fr)] gap-y-2 sm:gap-x-8"
              >
                <div className="font-ui text-sm text-muted sm:pt-1">
                  <p>{entry.date}</p>
                  <p className="mt-0.5">{entry.location}</p>
                </div>
                <div>
                  <h3 className="font-ui text-xl font-semibold text-text leading-snug">
                    {entry.role}, {entry.company}
                  </h3>
                  <p className="mt-2 text-text max-w-[65ch] text-[16px]">
                    {entry.summary}
                  </p>
                  {entry.bullets && (
                    <ul className="mt-3 space-y-1.5 list-disc pl-5 text-text text-[15px] max-w-[68ch]">
                      {entry.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {entry.caseStudySlug && (
                    <p className="mt-4 font-ui text-sm">
                      <Link href={`/work/${entry.caseStudySlug}`}>
                        Read the AccreditPro case study
                      </Link>
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESEARCH AND AWARDS */}
      <section
        id="research-awards"
        aria-labelledby="research-heading"
        className="border-b border-rule"
        style={{ backgroundColor: "var(--color-bg)" }}
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8 py-14 sm:py-16">
          <h2
            id="research-heading"
            className="font-ui text-3xl font-bold tracking-tight text-text mb-8"
          >
            Research and awards
          </h2>
          <div className="divide-y divide-rule border-y border-rule">
            <div className="py-5 grid grid-cols-1 sm:grid-cols-[170px_minmax(0,1fr)] gap-y-1 sm:gap-x-8">
              <div className="font-ui text-sm text-muted sm:pt-0.5">
                {paper.date}
              </div>
              <div>
                <p className="font-ui font-semibold text-text leading-snug">
                  <a href={paper.url} target="_blank" rel="noreferrer">
                    &ldquo;{paper.title}&rdquo;
                  </a>
                </p>
                <p className="text-muted text-[15px] mt-0.5">
                  Co-author · {paper.venue}
                </p>
              </div>
            </div>

            {awards.map((award) => (
              <div
                key={award.title}
                className="py-5 grid grid-cols-1 sm:grid-cols-[170px_minmax(0,1fr)] gap-y-1 sm:gap-x-8"
              >
                <div className="font-ui text-sm text-muted sm:pt-0.5">
                  {award.date}
                </div>
                <div>
                  <p className="font-ui font-semibold text-text">
                    {award.title}
                  </p>
                  <p className="text-muted text-[15px] mt-0.5">
                    {award.detail}
                  </p>
                </div>
              </div>
            ))}

            <div className="py-5 grid grid-cols-1 sm:grid-cols-[170px_minmax(0,1fr)] gap-y-1 sm:gap-x-8">
              <div className="font-ui text-sm text-muted sm:pt-0.5">
                {education.period}
              </div>
              <div>
                <p className="font-ui font-semibold text-text">
                  {education.degree}
                </p>
                <p className="text-muted text-[15px] mt-0.5">
                  {education.school} · {education.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        style={{ backgroundColor: "var(--color-band)" }}
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8 py-14 sm:py-16">
          <h2
            id="contact-heading"
            className="font-ui text-3xl font-bold tracking-tight text-text mb-4"
          >
            Contact
          </h2>
          <p className="text-text max-w-[65ch]">
            {siteConfig.availability}. Reach me by email or check my code and
            profile below.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 font-ui text-sm">
            <a
              href={`mailto:${siteConfig.email}`}
              className="plain-link inline-flex items-center px-4 py-2.5 font-medium hover:opacity-90"
              style={{
                backgroundColor: "var(--color-accent)",
                color: "var(--color-accent-fg)",
                border: "1px solid var(--color-accent)",
              }}
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="plain-link inline-flex items-center border border-rule bg-surface px-4 py-2.5 text-text hover:border-accent"
            >
              GitHub
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="plain-link inline-flex items-center border border-rule bg-surface px-4 py-2.5 text-text hover:border-accent"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.resumePath}
              download="Avinash_Pathak_Resume.pdf"
              className="plain-link inline-flex items-center border border-rule bg-surface px-4 py-2.5 text-text hover:border-accent"
            >
              Resume (PDF)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
