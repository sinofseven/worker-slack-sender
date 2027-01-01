import { env } from "cloudflare:workers";

import { loggingHandler } from "@/utils/logger/function-wrapper.ts";
import { sendMessage } from "@/utils/slack";

export const sendMyNotifierChannel = loggingHandler(
  async (body: unknown): Promise<void> => {
    await sendMessage(env.URL_MY_SPACE_NOTIFIER_CHANNEL, body);
  },
  {
    name: "sendMyNotifierChannel",
  },
);
