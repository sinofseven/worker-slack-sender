import workersLint from "@cloudflare/oxlint-config/vite-plus";
import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite-plus";
import type { ViteUserConfig } from "vite-plus";

import oxfmt from "./.oxfmtrc.json" with { type: "json" };
import oxlint from "./.oxlintrc.json" with { type: "json" };

export default defineConfig({
  plugins: [cloudflare()],
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  fmt: oxfmt as ViteUserConfig["fmt"],
  lint: {
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    ...(oxlint as ViteUserConfig["lint"]),
    extends: [workersLint],
  },
  resolve: {
    tsconfigPaths: true,
  },
});
