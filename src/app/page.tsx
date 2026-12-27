import Link from "next/link";
import { BuildStrip } from "@/components/BuildStrip";
import { HeroPipeline } from "@/components/HeroPipeline";
import { HeroTerminal } from "@/components/HeroTerminal";
import { WorkMiniDiagram } from "@/components/WorkMiniDiagram";
import { getBuildInfo } from "@/lib/build-info";
import {
  archiveProjects,
  featuredWork,
  siteConfig,
  skillGroups,
} from "@/lib/site";

export default function HomePage() {
  const buildInfo = getBuildInfo();

  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      {/* Hero: 2 columns on desktop (45% / 55%), top-aligned, tight top gap */}
      <section className="pt-6 pb-8 sm:pt-8 sm:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-[45fr_55fr] gap-8 md:gap-10 items-start">
          {/* Left column: details */}
          <div>
            <h1 className="font-ui font-bold tracking-[-0.03em] leading-[1.02] text-[44px] sm:text-[60px] md:text-[72px] text-text">
              {siteConfig.name}
            </h1>
            <p
              className="font-ui text-lg sm:text-xl font-medium mt-3"
              style={{ color: "var(--color-accent)" }}
            >
              {siteConfig.role}
            </p>
            <p className="font-ui text-sm text-muted mt-1.5">
              {siteConfig.availability} · {siteConfig.location}
            </p>

            <p className="mt-5 max-w-[54ch] text-text">{siteConfig.intro}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3 font-ui text-sm">
              <a
                href={siteConfig.resumePath}
                download="Avinash_Pathak_Resume.pdf"
                className="plain-link inline-flex items-center px-4 py-2.5 font-medium hover:opacity-90"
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
                className="plain-link inline-flex items-center border border-rule px-4 py-2.5 text-text hover:border-accent"
              >
                Email me
              </a>
            </div>
          </div>

          {/* Right column: workshop terminal (~440px tall, top-aligned with name) */}
          <HeroTerminal />
        </div>
      </section>

      {/* Full-width pipeline band below the hero */}
      <HeroPipeline buildInfo={buildInfo} />

      {/* Build strip: hidden completely when build-info.json has no real CI data */}
      <BuildStrip buildInfo={buildInfo} />

      {/* Selected work: full-width rows with hover-animated mini diagrams */}
      <section aria-labelledby="work-heading" className="mt-10 sm:mt-12">
        <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
          <h2
            id="work-heading"
            className="font-ui text-2xl font-semibold text-text"
          >
            Selected work
          </h2>
          <Link href="/work" className="font-ui text-sm">
            All experience
          </Link>
        </div>

        <div className="divide-y divide-rule border-b border-rule">
          {featuredWork.map((item) => (
            <article
              key={item.title}
              className="group py-8 grid grid-cols-1 lg:grid-cols-[120px_minmax(0,1fr)_390px] gap-y-4 lg:gap-x-8 items-center transition-colors"
            >
              <div className="font-ui text-sm text-muted lg:self-start lg:pt-1">
                {item.date}
              </div>

              <div>
                <h3 className="font-ui text-2xl font-semibold text-text leading-snug">
                  <Link href={item.href} className="plain-link">
                    {item.title}
                  </Link>
                </h3>
                <p className="font-ui text-sm text-muted mt-0.5">{item.label}</p>
                <p className="mt-3 text-text max-w-[60ch]">{item.summary}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-ui text-sm">
                  <Link href={item.href}>{item.linkText}</Link>
                  {item.repoUrl && (
                    <a href={item.repoUrl} target="_blank" rel="noreferrer">
                      Source
                    </a>
                  )}
                </div>
              </div>

              <WorkMiniDiagram title={item.title} />
            </article>
          ))}
        </div>
      </section>

      {/* Archive */}
      <section aria-labelledby="archive-heading" className="mt-16">
        <h2
          id="archive-heading"
          className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-2"
        >
          Archive
        </h2>
        <ul className="divide-y divide-rule border-b border-rule">
          {archiveProjects.map((project) => (
            <li
              key={project.name}
              className="py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-8"
            >
              <div className="max-w-[70ch]">
                <span className="font-ui font-medium text-text">
                  {project.name}
                </span>
                <span className="text-muted"> — {project.note}</span>
              </div>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-ui text-sm shrink-0"
                >
                  Source
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-heading" className="mt-16">
        <h2
          id="skills-heading"
          className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-6"
        >
          Skills
        </h2>
        <dl className="space-y-3">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 sm:grid-cols-[120px_minmax(0,1fr)] gap-y-0.5 sm:gap-x-8"
            >
              <dt className="font-ui text-sm font-medium text-muted sm:pt-0.5">
                {group.label}
              </dt>
              <dd className="text-text">{group.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Contact */}
      <section aria-labelledby="contact-heading" className="mt-16">
        <h2
          id="contact-heading"
          className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-6"
        >
          Contact
        </h2>
        <p className="text-text max-w-[65ch]">
          Available for full-time frontend and product engineering roles. Reach
          me by email or view my code and profile below.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-ui text-sm">
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={siteConfig.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={siteConfig.resumePath} download="Avinash_Pathak_Resume.pdf">
            Resume (PDF)
          </a>
        </div>
      </section>
    </div>
  );
}
