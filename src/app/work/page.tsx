import type { Metadata } from "next";
import Link from "next/link";
import { experience } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Reverse-chronological experience covering TrainingMug (AccreditPro), Shopixo, and earlier internships.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8 pt-12 sm:pt-16">
      <div className="max-w-[680px]">
        <h1 className="font-ui text-[36px] sm:text-[48px] font-bold tracking-[-0.025em] leading-[1.08] text-text">
          Work
        </h1>
        <p className="mt-4 text-text max-w-[65ch]">
          Roles in reverse chronological order. My most recent company,
          TrainingMug, shut down on 13 November 2026.
        </p>

        <div className="mt-12 space-y-12">
          {experience.map((entry) => (
            <article
              key={`${entry.company}-${entry.date}`}
              id={entry.company.toLowerCase().replace(/\s+/g, "-")}
              className="grid grid-cols-1 sm:grid-cols-[150px_minmax(0,1fr)] gap-y-1.5 sm:gap-x-8 border-t border-rule pt-8"
            >
              <div className="font-ui text-sm text-muted sm:pt-1">
                {entry.date}
              </div>
              <div>
                <h2 className="font-ui text-xl font-semibold text-text leading-snug">
                  {entry.role}, {entry.company}
                </h2>
                <p className="font-ui text-sm text-muted mt-0.5">
                  {entry.location}
                </p>
                <p className="mt-3 text-text max-w-[65ch]">{entry.summary}</p>
                {entry.bullets && (
                  <ul className="mt-4 space-y-2 list-disc pl-5 text-text max-w-[65ch]">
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

        <section className="mt-14 border-t border-rule pt-8">
          <h2 className="font-ui text-xl font-semibold text-text">
            Independent case study
          </h2>
          <p className="mt-2 text-text max-w-[65ch]">
            Code Guardian is my lead personal project: an AI pull-request review
            tool using Next.js 15, Inngest, Drizzle ORM, Gemini, and GitHub
            Apps.
          </p>
          <p className="mt-3 font-ui text-sm">
            <Link href="/work/code-guardian">
              Read the Code Guardian case study
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
}
