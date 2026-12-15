import { defineConfig } from "@playwright/test";
import path from "node:path";
import { randomUUID } from "node:crypto";

const baseURL = "http://127.0.0.1:3197";

export default defineConfig({
  testDir: "./tests",
  timeout: 90000,
  use: { baseURL },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3197",
    url: baseURL,
    env: { RESORT_STORE: path.resolve(".resort", "tests", randomUUID()) },
  },
});
