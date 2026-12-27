#!/usr/bin/env bash
# Measure DNS resolution and HTTP timing (DNS -> TCP -> TLS -> TTFB -> total)
# for the deployed site using dig and curl, outputting JSON for build-info.sh.
set -euo pipefail

HOST="${1:-avinashpathak.vercel.app}"
OUT_FILE="${2:-networking.json}"
MEASURED_AT="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"

RESOLVED_IP=""
if command -v dig >/dev/null 2>&1; then
  RESOLVED_IP="$(dig +short "${HOST}" A | tail -n 1 || true)"
fi

# curl reports timings in seconds; convert to milliseconds with awk.
TIMING="$(curl -o /dev/null -sS -w "%{time_namelookup} %{time_connect} %{time_appconnect} %{time_starttransfer} %{time_total}" "https://${HOST}/")"
read -r T_DNS T_TCP T_TLS T_TTFB T_TOTAL <<< "${TIMING}"

DNS_MS="$(awk "BEGIN { printf \"%.1f\", ${T_DNS} * 1000 }")"
TCP_MS="$(awk "BEGIN { printf \"%.1f\", (${T_TCP} - ${T_DNS}) * 1000 }")"
TLS_MS="$(awk "BEGIN { printf \"%.1f\", (${T_TLS} - ${T_TCP}) * 1000 }")"
TTFB_MS="$(awk "BEGIN { printf \"%.1f\", ${T_TTFB} * 1000 }")"
TOTAL_MS="$(awk "BEGIN { printf \"%.1f\", ${T_TOTAL} * 1000 }")"

jq -n \
  --arg host "${HOST}" \
  --arg measuredAt "${MEASURED_AT}" \
  --arg resolvedIp "${RESOLVED_IP}" \
  --argjson dnsLookupMs "${DNS_MS}" \
  --argjson tcpConnectMs "${TCP_MS}" \
  --argjson tlsHandshakeMs "${TLS_MS}" \
  --argjson ttfbMs "${TTFB_MS}" \
  --argjson totalMs "${TOTAL_MS}" \
  '{
    host: $host,
    dnsLookupMs: $dnsLookupMs,
    tcpConnectMs: $tcpConnectMs,
    tlsHandshakeMs: $tlsHandshakeMs,
    ttfbMs: $ttfbMs,
    totalMs: $totalMs,
    resolvedIp: (if $resolvedIp == "" then null else $resolvedIp end),
    measuredAt: $measuredAt
  }' > "${OUT_FILE}"

echo "Wrote networking timing to ${OUT_FILE}"
