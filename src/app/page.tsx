import Link from "next/link";
import { HeroTerminal } from "@/components/HeroTerminal";
import { WorkMiniDiagram } from "@/components/WorkMiniDiagram";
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
  const compactProjects = projects.filter((p) => !p.featured);

  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      {/* 1. Hero with terminal */}
      <section className="pt-6 pb-10 sm:pt-8 sm:pb-12 border-b border-rule">
        <div className="grid grid-cols-1 md:grid-cols-[45fr_55fr] gap-8 md:gap-10 items-start">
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

            <p className="mt-4 max-w-[54ch] text-text">{siteConfig.intro}</p>

            <div className="mt-5 flex flex-wrap items-center gap-3 font-ui text-sm">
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

          <HeroTerminal />
        </div>
      </section>

      {/* 2. Selected work */}
      <section aria-labelledby="work-heading" className="mt-12 sm:mt-14">
        <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
          <h2
            id="work-heading"
            className="font-ui text-2xl font-semibold text-text"
          >
            Selected work
          </h2>
          <Link href="/work" className="font-ui text-sm">
            All work
          </Link>
        </div>

        <div className="divide-y divide-rule border-b border-rule">
          {featuredProjects.map((item) => {
            const targetHref = item.mdxSlug
              ? `/work/${item.mdxSlug}`
              : (item.href ?? "/work");
            return (
              <article
                key={item.slug}
                className="group py-8 grid grid-cols-1 lg:grid-cols-[120px_minmax(0,1fr)_390px] gap-y-4 lg:gap-x-8 items-center transition-colors"
              >
                <div className="font-ui text-sm text-muted lg:self-start lg:pt-1">
                  {item.date}
                </div>

                <div>
                  <h3 className="font-ui text-2xl font-semibold text-text leading-snug">
                    <Link href={targetHref} className="plain-link">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="font-ui text-sm text-muted mt-0.5">
                    {item.label}
                  </p>
                  <p className="mt-3 text-text max-w-[60ch]">{item.summary}</p>
                  {item.problem && (
                    <p className="mt-2 text-sm text-muted max-w-[60ch]">
                      <span className="font-ui font-medium text-text">
                        Problem:{" "}
                      </span>
                      {item.problem}
                    </p>
                  )}
                  {item.myPart && (
                    <p className="mt-1 text-sm text-muted max-w-[60ch]">
                      <span className="font-ui font-medium text-text">
                        My part:{" "}
                      </span>
                      {item.myPart}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-ui text-sm">
                    <Link href={targetHref}>
                      {item.linkText ?? "Read more"}
                    </Link>
                    {item.liveUrl && (
                      <a href={item.liveUrl} target="_blank" rel="noreferrer">
                        Live demo
                      </a>
                    )}
                    {item.repoUrl && (
                      <a href={item.repoUrl} target="_blank" rel="noreferrer">
                        Source
                      </a>
                    )}
                  </div>
                </div>

                <WorkMiniDiagram title={item.title} />
              </article>
            );
          })}
        </div>

        {/* Compact archive list (no duplicate Shopixo) */}
        <ul className="divide-y divide-rule border-b border-rule mt-2">
          {compactProjects.map((project) => (
            <li
              key={project.slug}
              className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-8"
            >
              <div className="max-w-[72ch]">
                <span className="font-ui font-medium text-text">
                  {project.title}
                </span>
                <span className="text-muted"> — {project.summary}</span>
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

      {/* 3. Tech stack */}
      <section aria-labelledby="stack-heading" className="mt-16">
        <h2
          id="stack-heading"
          className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-6"
        >
          Tech stack
        </h2>
        <dl className="space-y-3">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] gap-y-0.5 sm:gap-x-8"
            >
              <dt className="font-ui text-sm font-medium text-muted sm:pt-0.5">
                {group.label}
              </dt>
              <dd className="text-text">{group.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 4. Research and awards */}
      <section aria-labelledby="research-awards-heading" className="mt-16">
        <h2
          id="research-awards-heading"
          className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-6"
        >
          Research and awards
        </h2>
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] gap-y-1 sm:gap-x-8">
            <div className="font-ui text-sm text-muted sm:pt-0.5">
              {paper.date}
            </div>
            <div>
              <p className="font-ui font-semibold text-text leading-snug">
                <a href={paper.url} target="_blank" rel="noreferrer">
                  &ldquo;{paper.title}&rdquo;
                </a>
              </p>
              <p className="text-muted mt-0.5">Co-author · {paper.venue}</p>
            </div>
          </div>

          {awards.map((award) => (
            <div
              key={award.title}
              className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] gap-y-1 sm:gap-x-8"
            >
              <div className="font-ui text-sm text-muted sm:pt-0.5">
                {award.date}
              </div>
              <div>
                <p className="font-ui font-semibold text-text">{award.title}</p>
                {"detail" in award && award.detail && (
                  <p className="text-muted mt-0.5">{award.detail}</p>
                )}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] gap-y-1 sm:gap-x-8">
            <div className="font-ui text-sm text-muted sm:pt-0.5">
              {education.period}
            </div>
            <div>
              <p className="font-ui font-semibold text-text">
                {education.degree}
              </p>
              <p className="text-muted mt-0.5">
                {education.school} · {education.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Short experience */}
      <section aria-labelledby="experience-heading" className="mt-16">
        <div className="flex items-baseline justify-between gap-4 border-b border-rule pb-3 mb-6">
          <h2
            id="experience-heading"
            className="font-ui text-2xl font-semibold text-text"
          >
            Experience
          </h2>
          <Link href="/work" className="font-ui text-sm">
            Full details
          </Link>
        </div>
        <div className="space-y-5">
          {experience.map((entry) => (
            <div
              key={`${entry.company}-${entry.date}`}
              className="grid grid-cols-1 sm:grid-cols-[190px_minmax(0,1fr)] gap-y-0.5 sm:gap-x-8"
            >
              <div className="font-ui text-sm text-muted sm:pt-0.5">
                {entry.date}
              </div>
              <div>
                <p className="font-ui font-semibold text-text">
                  {entry.role}, {entry.company}
                </p>
                <p className="text-muted mt-0.5 max-w-[65ch]">{entry.summary}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Contact */}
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
