import { spawnSync } from "node:child_process";

// Helpers for the Docker services in infra/compose.yaml, used by `pnpm dev`
// and the tests. Commands run through a shell so Windows finds docker when it
// is a .cmd shim.

// Runs `pnpm services:<command>` (up, stop or down) and returns its exit code.
export function runServices(command) {
  const result = spawnSync(`pnpm services:${command}`, {
    stdio: "inherit",
    shell: true,
  });
  return result.status ?? 1;
}

// Tells whether the database container is already running.
export function isDatabaseRunning() {
  const result = spawnSync(
    "docker compose -f infra/compose.yaml ps -q database",
    { shell: true, encoding: "utf8" },
  );
  return result.stdout.trim() !== "";
}
