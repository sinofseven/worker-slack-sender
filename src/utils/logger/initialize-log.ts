import { configure, getConsoleSink, jsonLinesFormatter } from "@logtape/logtape";
import { redactByPattern } from "@logtape/redaction";
import type { RedactionPatterns } from "@logtape/redaction";

export async function initializeLog(): Promise<void> {
  const patterns: RedactionPatterns = [];
  await configure({
    sinks: {
      console: getConsoleSink({
        formatter: redactByPattern(jsonLinesFormatter, patterns),
      }),
    },
    loggers: [],
  });
}
