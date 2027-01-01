import { env } from "cloudflare:workers";

import { loggingHandler } from "@/utils/logger/function-wrapper.ts";
import { sendMessage } from "@/utils/slack";

export const sendAnyChannels = loggingHandler(
  async (secretNames: string | Array<string>, body: unknown) => {
    const allNames: Array<string> = [];
    if (typeof secretNames === "string") {
      allNames.push(secretNames);
    } else {
      allNames.push(...secretNames);
    }

    const allValues = allNames.map((name) => {
      if (isEnvKey(name)) {
        return env[name];
      }
      throw new Error("has invalid secret names");
    });
    const promises = allValues.map((url) => sendMessage(url, body));
    await Promise.all(promises);
  },
  {
    name: "sendAnyChannels",
  },
);

function isEnvKey(name: string): name is keyof typeof env {
  return Object.hasOwn(env, name);
}
