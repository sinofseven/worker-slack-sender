import { env } from "cloudflare:workers";

import { loggingHandler } from "@/utils/logger/function-wrapper.ts";
import { sendMessage } from "@/utils/slack";

export const sendDoubleNotifierChannels = loggingHandler(
  async (body: unknown): Promise<void> => {
    await Promise.all([
      sendMessage(env.URL_MY_SPACE_NOTIFIER_CHANNEL, body),
      sendMessage(env.URL_WORK_PRIVATE_NOTIFIER_CHANNEL, body),
    ]);
  },
  {
    name: "sendDoubleNotifierChannels",
  },
);
