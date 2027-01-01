import { env } from "cloudflare:workers";

import { loggingHandler } from "@/utils/logger/function-wrapper.ts";
import { sendMessage } from "@/utils/slack";

export const sendWorkPrivateNotifierChannel = loggingHandler(
  async (body: unknown): Promise<void> => {
    await sendMessage(env.URL_WORK_PRIVATE_NOTIFIER_CHANNEL, body);
  },
  {
    name: "sendWorkPrivateNotifierChannel",
  },
);
