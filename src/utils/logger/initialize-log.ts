import { configure, getConsoleSink, jsonLinesFormatter } from "@logtape/logtape";
import { redactByPattern } from "@logtape/redaction";
import type { RedactionPatterns } from "@logtape/redaction";
import { env } from "cloudflare:workers";

export async function initializeLog(): Promise<void> {
  const patterns: RedactionPatterns = [
    {
      pattern: new RegExp(env.URL_MY_SPACE_NOTIFIER_CHANNEL, "g"),
      replacement: "[REDACT MY SPACE NOTIFIER WEBHOOK URL]",
    },
    {
      pattern: new RegExp(env.URL_WORK_PRIVATE_NOTIFIER_CHANNEL, "g"),
      replacement: "[REDACT WORK PRIVATE NOTIFIER WEBHOOK URL]",
    },
  ];
  await configure({
    sinks: {
      console: getConsoleSink({
        formatter: redactByPattern(jsonLinesFormatter, patterns),
      }),
    },
    loggers: [
      { category: ["logtape", "meta"], sinks: ["console"], lowestLevel: "warning" },
      { category: ["app"], sinks: ["console"], lowestLevel: "debug" },
    ],
  });
}
