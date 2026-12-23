import { bindings, defineConfig, defineWorker } from "cf/config";

import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export const worker = defineWorker({
  name: "worker-slack-sender",
  compatibilityDate: "2026-12-17",
  entrypoint,
  workersDev: false,
  previewUrls: false,
  observability: {
    enabled: true,
    logs: { enabled: true, invocationLogs: false },
    issues: { enabled: true },
  },
  env: {
    URL_WORK_PRIVATE_NOTIFIER_CHANNEL: bindings.secret(),
    URL_MY_SPACE_NOTIFIER_CHANNEL: bindings.secret(),
  },
});

export default defineConfig({ worker });
