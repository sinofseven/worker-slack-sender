import { loggingHandler } from "@/utils/logger/function-wrapper.ts";

export const sendDouble = loggingHandler(async (body: unknown): Promise<void> => {}, {
  name: "sendDouble",
});
