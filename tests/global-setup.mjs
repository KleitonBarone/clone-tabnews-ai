import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const port = 8001;
const baseUrl = `http://localhost:${port}`;
const startupTimeoutMs = 30_000;
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Starts the production build with `next start` before the tests and stops it afterwards.
// The tests read the server address with `inject("baseUrl")`.
export default async function setup({ provide }) {
  const server = spawn(process.execPath, [nextBin, "start", "--port", port], {
    stdio: ["ignore", "inherit", "inherit"],
  });
  const exited = new Promise((resolve) => server.once("exit", resolve));

  async function stopServer() {
    if (server.exitCode === null) server.kill();
    await exited;
  }

  try {
    await waitForServer(server);
  } catch (error) {
    await stopServer();
    throw error;
  }

  provide("baseUrl", baseUrl);
  return stopServer;
}

async function waitForServer(server) {
  const deadline = Date.now() + startupTimeoutMs;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`next start exited with code ${server.exitCode}`);
    }

    try {
      await fetch(baseUrl);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`next start did not respond within ${startupTimeoutMs} ms`);
}
