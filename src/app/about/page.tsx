import type { Metadata } from "next";
import Link from "next/link";
import { researchAndAwards, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, published research paper, and awards for Avinash Pathak.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { education, paper, awards } = researchAndAwards;

  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8 pt-12 sm:pt-16">
      <div className="max-w-[680px]">
        <h1 className="font-ui text-[36px] sm:text-[48px] font-bold tracking-[-0.025em] leading-[1.08] text-text">
          About
        </h1>

        <div className="mt-6 space-y-4 text-text max-w-[65ch]">
          <p>
            I&apos;m Avinash Pathak, a frontend developer based in Kolkata,
            India. I focus on React, Next.js, and TypeScript applications, and I
            also handle the Docker setups, shell scripts, and GitHub Actions
            workflows that verify and ship them.
          </p>
          <p>
            Until November 2026 I worked as a Frontend Developer Intern at
            TrainingMug, where I built core modules for AccreditPro and the
            TrainingMug platform before the company shut down. I&apos;m open to
            full-time roles.
          </p>
        </div>

        <section aria-labelledby="education-heading" className="mt-14">
          <h2
            id="education-heading"
            className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-6"
          >
            Education
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] gap-y-1 sm:gap-x-8">
            <div className="font-ui text-sm text-muted sm:pt-0.5">
              {education.period}
            </div>
            <div>
              <p className="font-ui font-semibold text-text">
                {education.degree}
              </p>
              <p className="text-muted">
                {education.school} · {education.detail}
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="research-heading" className="mt-14">
          <h2
            id="research-heading"
            className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-6"
          >
            Research
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] gap-y-1 sm:gap-x-8">
            <div className="font-ui text-sm text-muted sm:pt-0.5">
              {paper.date}
            </div>
            <div>
              <p className="font-ui font-semibold text-text leading-snug">
                <a href={paper.url} target="_blank" rel="noreferrer">
                  &ldquo;{paper.title}&rdquo;
                </a>
              </p>
              <p className="text-muted mt-1">Co-author · {paper.venue}</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="awards-heading" className="mt-14">
          <h2
            id="awards-heading"
            className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-6"
          >
            Awards
          </h2>
          <div className="space-y-5">
            {awards.map((award) => (
              <div
                key={award.title}
                className="grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] gap-y-1 sm:gap-x-8"
              >
                <div className="font-ui text-sm text-muted sm:pt-0.5">
                  {award.date}
                </div>
                <div>
                  <p className="font-ui font-semibold text-text">
                    {award.title}
                  </p>
                  {"detail" in award && award.detail && (
                    <p className="text-muted mt-0.5">{award.detail}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 border-t border-rule pt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-ui text-sm">
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.resumePath} download="Avinash_Pathak_Resume.pdf">
            Download resume
          </a>
          <Link href="/pipeline">View delivery pipeline</Link>
        </section>
      </div>
    </div>
  );
}
