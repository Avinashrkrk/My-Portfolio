import rawBuildInfo from "@/data/build-info.json";

export interface LighthouseScores {
  performance?: number | null;
  accessibility?: number | null;
  bestPractices?: number | null;
  seo?: number | null;
}

export interface NetworkTiming {
  host?: string | null;
  dnsLookupMs?: number | null;
  tcpConnectMs?: number | null;
  tlsHandshakeMs?: number | null;
  ttfbMs?: number | null;
  totalMs?: number | null;
  resolvedIp?: string | null;
  cnameChain?: string[] | null;
  measuredAt?: string | null;
}

export interface BuildInfo {
  commitSha?: string | null;
  commitShort?: string | null;
  commitUrl?: string | null;
  workflowRunUrl?: string | null;
  deployedAt?: string | null;
  checksPassed?: number | null;
  checksTotal?: number | null;
  stages?: {
    commit?: boolean | null;
    lint?: boolean | null;
    typecheck?: boolean | null;
    dockerBuild?: boolean | null;
    smokeTest?: boolean | null;
    deploy?: boolean | null;
  } | null;
  lighthouse?: LighthouseScores | null;
  networking?: NetworkTiming | null;
}

export function getBuildInfo(): BuildInfo {
  return rawBuildInfo as BuildInfo;
}
