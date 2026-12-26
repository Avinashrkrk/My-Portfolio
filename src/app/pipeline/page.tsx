import type { Metadata } from "next";
import { DynamicPipelineDiagram } from "@/components/DynamicDiagram";
import { getBuildInfo } from "@/lib/build-info";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pipeline",
  description:
    "How this portfolio is linted, type-checked, verified in Docker, smoke-tested, measured for DNS-to-TTFB timing, and deployed via GitHub Actions to Vercel.",
  alternates: { canonical: "/pipeline" },
};

export default function PipelinePage() {
  const buildInfo = getBuildInfo();
  const net = buildInfo.networking;
  const lh = buildInfo.lighthouse;

  const passedMap = buildInfo.stages
    ? {
        commit: buildInfo.stages.commit,
        lint: buildInfo.stages.lint,
        typecheck: buildInfo.stages.typecheck,
        docker: buildInfo.stages.dockerBuild,
        smoke: buildInfo.stages.smokeTest,
        deploy: buildInfo.stages.deploy,
      }
    : undefined;

  const hasTiming =
    net &&
    (typeof net.dnsLookupMs === "number" ||
      typeof net.tcpConnectMs === "number" ||
      typeof net.tlsHandshakeMs === "number" ||
      typeof net.ttfbMs === "number");

  const hasLighthouse =
    lh &&
    typeof lh.performance === "number" &&
    typeof lh.accessibility === "number" &&
    typeof lh.bestPractices === "number" &&
    typeof lh.seo === "number";

  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8 pt-12 sm:pt-16">
      <div className="max-w-[680px]">
        <h1 className="font-ui text-[36px] sm:text-[48px] font-bold tracking-[-0.025em] leading-[1.08] text-text">
          Delivery pipeline
        </h1>
        <p className="mt-4 text-text max-w-[65ch]">
          Every change goes through GitHub Actions before it is published.
          Vercel&apos;s automatic Git integration is disabled in{" "}
          <code className="font-mono text-[0.875em] border border-rule bg-surface px-1.5 py-0.5">
            vercel.json
          </code>
          : Vercel serves the site, and Docker is used in CI to verify the
          production build inside a non-root container before deployment.
        </p>

        <section aria-labelledby="stages-heading" className="mt-10">
          <h2
            id="stages-heading"
            className="font-ui text-2xl font-semibold text-text mb-4"
          >
            Stages
          </h2>
          <p className="font-ui text-sm text-muted mb-4">
            Select a stage (or use arrow keys) to inspect the actual config that
            runs it and why it exists.
          </p>
          <DynamicPipelineDiagram passedMap={passedMap} />
        </section>

        {hasLighthouse && (
          <section aria-labelledby="lh-heading" className="mt-14">
            <h2
              id="lh-heading"
              className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-6"
            >
              Lighthouse CI results
            </h2>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-ui text-sm">
              <div className="border border-rule bg-surface p-4">
                <dt className="text-muted">Performance</dt>
                <dd className="font-mono text-2xl text-text mt-1">
                  {lh.performance}
                </dd>
              </div>
              <div className="border border-rule bg-surface p-4">
                <dt className="text-muted">Accessibility</dt>
                <dd className="font-mono text-2xl text-text mt-1">
                  {lh.accessibility}
                </dd>
              </div>
              <div className="border border-rule bg-surface p-4">
                <dt className="text-muted">Best practices</dt>
                <dd className="font-mono text-2xl text-text mt-1">
                  {lh.bestPractices}
                </dd>
              </div>
              <div className="border border-rule bg-surface p-4">
                <dt className="text-muted">SEO</dt>
                <dd className="font-mono text-2xl text-text mt-1">{lh.seo}</dd>
              </div>
            </dl>
          </section>
        )}

        <section aria-labelledby="networking-heading" className="mt-14">
          <h2
            id="networking-heading"
            className="font-ui text-2xl font-semibold text-text border-b border-rule pb-3 mb-6"
          >
            Networking note: DNS to first byte
          </h2>
          <p className="text-text max-w-[65ch]">
            When a browser requests{" "}
            <code className="font-mono text-[0.875em] border border-rule bg-surface px-1.5 py-0.5">
              avinashpathak.vercel.app
            </code>
            , it resolves the domain via DNS, opens a TCP connection, completes
            the TLS handshake, sends the HTTP request, and waits for the first
            byte (TTFB) from the nearest Vercel edge node. In CI,{" "}
            <code className="font-mono text-[0.875em] border border-rule bg-surface px-1.5 py-0.5">
              scripts/measure-network.sh
            </code>{" "}
            records these timings with <code className="font-mono text-[0.875em]">dig</code> and{" "}
            <code className="font-mono text-[0.875em]">curl -w</code>.
          </p>

          {hasTiming ? (
            <dl className="mt-6 border border-rule bg-surface divide-y divide-rule font-ui text-sm">
              {typeof net.dnsLookupMs === "number" && (
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-muted">DNS lookup</dt>
                  <dd className="font-mono text-text">
                    {net.dnsLookupMs.toFixed(1)} ms
                  </dd>
                </div>
              )}
              {typeof net.tcpConnectMs === "number" && (
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-muted">TCP connect</dt>
                  <dd className="font-mono text-text">
                    {net.tcpConnectMs.toFixed(1)} ms
                  </dd>
                </div>
              )}
              {typeof net.tlsHandshakeMs === "number" && (
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-muted">TLS handshake</dt>
                  <dd className="font-mono text-text">
                    {net.tlsHandshakeMs.toFixed(1)} ms
                  </dd>
                </div>
              )}
              {typeof net.ttfbMs === "number" && (
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-muted">Time to first byte (TTFB)</dt>
                  <dd className="font-mono text-text">
                    {net.ttfbMs.toFixed(1)} ms
                  </dd>
                </div>
              )}
              {typeof net.totalMs === "number" && (
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-muted">Total response time</dt>
                  <dd className="font-mono text-text">
                    {net.totalMs.toFixed(1)} ms
                  </dd>
                </div>
              )}
              {net.resolvedIp && (
                <div className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-muted">Resolved IP (from CI runner)</dt>
                  <dd className="font-mono text-text">{net.resolvedIp}</dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="mt-6 border border-rule bg-surface px-4 py-3 font-ui text-sm text-muted">
              No measured DNS/curl timing is present in{" "}
              <code className="font-mono text-[13px]">build-info.json</code>{" "}
              yet. Values are only shown after the GitHub Actions job measures
              the live site.
            </p>
          )}
        </section>

        <section className="mt-14 border-t border-rule pt-8">
          <h2 className="font-ui text-xl font-semibold text-text">
            Files that run this
          </h2>
          <ul className="mt-4 space-y-2 font-mono text-[13px] text-text list-disc pl-5">
            <li>.github/workflows/ci.yml</li>
            <li>Dockerfile</li>
            <li>scripts/smoke-test.sh</li>
            <li>scripts/build-info.sh</li>
            <li>scripts/measure-network.sh</li>
            <li>vercel.json</li>
          </ul>
          <p className="mt-4 font-ui text-sm">
            <a href={siteConfig.repoUrl} target="_blank" rel="noreferrer">
              View repository on GitHub
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
