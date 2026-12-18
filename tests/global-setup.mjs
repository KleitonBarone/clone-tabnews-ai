import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { query } from "../infra/database.js";
import { isDatabaseRunning, runServices } from "../infra/scripts/services.mjs";

const port = 8001;
const baseUrl = `http://localhost:${port}`;
const startupTimeoutMs = 30_000;
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Starts the database and the production build (`next start`) before the
// tests and stops both afterwards. A database that was already running, for
// example by `pnpm dev`, is left running. The tests read the server address
// with `inject("baseUrl")`.
export default async function setup({ provide }) {
  // `next start` does not load .env.development, so the server inherits it
  // from this process.
  process.loadEnvFile(".env.development");

  const databaseWasRunning = isDatabaseRunning();
  if (runServices("up") !== 0) {
    throw new Error("pnpm services:up failed");
  }

  function stopDatabase() {
    if (!databaseWasRunning) runServices("down");
  }

  try {
    await waitUntil("the database", () => query("SELECT 1;"));
  } catch (error) {
    stopDatabase();
    throw error;
  }

  const server = spawn(process.execPath, [nextBin, "start", "--port", port], {
    stdio: ["ignore", "inherit", "inherit"],
  });
  const exited = new Promise((resolve) => server.once("exit", resolve));

  async function stopServerAndDatabase() {
    if (server.exitCode === null) server.kill();
    await exited;
    stopDatabase();
  }

  try {
    await waitUntil("next start", () => {
      if (server.exitCode !== null) {
        throw new StopWaiting(`next start exited with code ${server.exitCode}`);
      }
      return fetch(baseUrl);
    });
  } catch (error) {
    await stopServerAndDatabase();
    throw error;
  }

  provide("baseUrl", baseUrl);
  return stopServerAndDatabase;
}

// Thrown by a `waitUntil` check to fail at once instead of retrying.
class StopWaiting extends Error {}

// Retries `check` until it resolves or the startup timeout runs out.
async function waitUntil(name, check) {
  const deadline = Date.now() + startupTimeoutMs;

  while (Date.now() < deadline) {
    try {
      await check();
      return;
    } catch (error) {
      if (error instanceof StopWaiting) throw error;
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`${name} did not respond within ${startupTimeoutMs} ms`);
}
