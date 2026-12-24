import { loggingHandler } from "@/utils/logger/function-wrapper.ts";

export const sendMyNotifierChannel = loggingHandler(async (body: unknown): Promise<void> => {}, {
  name: "sendMyNotifierChannel",
});
