// Runs `next dev` with the local database: starts the database first and
// removes it when the dev server stops (Ctrl+C, a kill signal or a crash).
// Used by `pnpm dev`; extra arguments are passed on to `next dev`.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { runServices } from "./services.mjs";

if (runServices("up") !== 0) {
  process.exit(1);
}

// Starting Next's bin directly, without a shell, lets signals reach it.
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
const next = spawn(
  process.execPath,
  [nextBin, "dev", "--port", "8000", ...process.argv.slice(2)],
  { stdio: "inherit" },
);

// Ctrl+C in a terminal already reaches Next; forwarding covers signals sent
// only to this process. Either way, this process waits for Next to exit.
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => next.kill(signal));
}

next.on("exit", (code) => {
  runServices("down");
  process.exit(code ?? 0);
});
