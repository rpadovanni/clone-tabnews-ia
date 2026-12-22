import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

import { BASE_URL, PORT } from "./base-url.js";
let server;

if (existsSync(".env.development")) {
  process.loadEnvFile(".env.development");
}

export async function setup() {
  server = spawn("npx", ["next", "start", "-p", String(PORT)], {
    stdio: "inherit",
  });

  for (let i = 0; i < 60; i++) {
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error("Servidor não subiu a tempo");
}

export async function teardown() {
  if (!server) return;
  const closed = new Promise((resolve) => server.once("close", resolve));
  server.kill("SIGTERM");
  await closed;
}
