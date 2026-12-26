#!/usr/bin/env bash
# Smoke-test the built Docker image by running it locally and checking
# that core routes return HTTP 200 with server-rendered HTML.
set -euo pipefail

IMAGE_TAG="${1:-portfolio:smoke}"
CONTAINER_NAME="portfolio-smoke-$$"
PORT="${PORT:-3000}"
BASE_URL="http://127.0.0.1:${PORT}"

# Always remove the temporary container on exit (pass or fail).
cleanup() {
  docker rm -f "${CONTAINER_NAME}" >/dev/null 2>&1 || true
}
trap cleanup EXIT

echo "Starting container ${CONTAINER_NAME} from ${IMAGE_TAG}..."
docker run -d --name "${CONTAINER_NAME}" -p "${PORT}:3000" "${IMAGE_TAG}" >/dev/null

# Wait up to 30 seconds for the server to accept requests.
READY=0
for _ in $(seq 1 30); do
  if curl -fsS "${BASE_URL}/" >/dev/null 2>&1; then
    READY=1
    break
  fi
  sleep 1
done

if [ "${READY}" -ne 1 ]; then
  echo "ERROR: Container did not become ready within 30s." >&2
  docker logs "${CONTAINER_NAME}" >&2 || true
  exit 1
fi

# Verify core routes return HTTP 200 and include the expected name in SSR HTML.
for route in "/" "/work" "/work/code-guardian" "/work/accreditpro" "/pipeline" "/about"; do
  echo "Checking ${route}..."
  BODY="$(curl -fsS "${BASE_URL}${route}")"
  if ! grep -q "Avinash Pathak" <<< "${BODY}"; then
    echo "ERROR: Route ${route} missing expected server-rendered content." >&2
    exit 1
  fi
done

echo "Smoke test passed for all core routes."
