import { loggingHandler } from "@/utils/logger/function-wrapper.ts";

export const sendWorkPrivateNotifierChannel = loggingHandler(
  async (body: unknown): Promise<void> => {},
  {
    name: "sendWorkPrivateNotifierChannel",
  },
);
