import { loggingAsyncFunctionWrapper } from "@/utils/logger";

export const sendMessage = loggingAsyncFunctionWrapper(
  async (url: string, body: unknown) => {
    const option: RequestInit<RequestInitCfProperties> = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    };
    const resp = await fetch(url, option);
    if (resp.ok) {
      return;
    }
    throw new Error("failed to send message to slack", {
      cause: {
        text: await resp.text(),
        status: resp.status,
      },
    });
  },
  {
    name: "sendMessage",
  },
);
