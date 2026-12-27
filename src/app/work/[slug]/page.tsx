import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { DynamicSystemDiagram } from "@/components/DynamicDiagram";
import { getCaseStudyBySlug, getCaseStudySlugs } from "@/lib/case-studies";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  return {
    title: study.title,
    description: study.subtitle,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const components = {
    h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
      <h2
        className="font-ui text-2xl font-semibold text-text mt-12 mb-4 border-b border-rule pb-2"
        {...props}
      />
    ),
    p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
      <p className="text-text max-w-[65ch] mb-4" {...props} />
    ),
    ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
      <ul
        className="list-disc pl-5 space-y-2 text-text max-w-[65ch] mb-4"
        {...props}
      />
    ),
    em: (props: React.HTMLAttributes<HTMLElement>) => (
      <em className="text-muted italic" {...props} />
    ),
    code: (props: React.HTMLAttributes<HTMLElement>) => (
      <code
        className="font-mono text-[0.875em] bg-surface border border-rule px-1.5 py-0.5 text-text"
        {...props}
      />
    ),
    SystemDiagram: () => (
      <>
        <ArchitectureDiagram variant={study.diagramType} />
        <DynamicSystemDiagram variant={study.diagramType} />
      </>
    ),
  };

  return (
    <article className="mx-auto max-w-[1120px] px-5 sm:px-8 pt-12 sm:pt-16">
      <div className="max-w-[680px]">
        <p className="font-ui text-sm text-muted mb-6">
          <Link href="/#projects">Back to projects</Link>
        </p>

        <header>
          <p className="font-ui text-sm text-muted">{study.date}</p>
          <h1 className="font-ui text-[36px] sm:text-[48px] font-bold tracking-[-0.025em] leading-[1.08] text-text mt-2">
            {study.title}
          </h1>
          <p className="text-text mt-4 max-w-[65ch]">{study.subtitle}</p>
          <dl className="mt-6 pt-4 border-t border-rule grid grid-cols-1 sm:grid-cols-2 gap-4 font-ui text-sm">
            <div>
              <dt className="text-muted">Context</dt>
              <dd className="text-text mt-0.5">{study.context}</dd>
            </div>
            <div>
              <dt className="text-muted">Stack</dt>
              <dd className="text-text mt-0.5">{study.stack}</dd>
            </div>
          </dl>
        </header>

        <div className="mt-8">
          <MDXRemote source={study.content} components={components} />
        </div>
      </div>
    </article>
  );
}
