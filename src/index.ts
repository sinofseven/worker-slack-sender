import { WorkerEntrypoint } from "cloudflare:workers";

import { sendAnyChannels } from "@/handlers/send-any-channels";
import { sendDoubleNotifierChannels } from "@/handlers/send-double-notifier-channels";
import { sendMyNotifierChannel } from "@/handlers/send-my-notifier-channel";
import { sendWorkPrivateNotifierChannel } from "@/handlers/send-work-private-notifier-channel";

export default class Worker extends WorkerEntrypoint {
  // Worker用のハンドラーがないとデプロイできないので使わないけど置いておく
  fetch(): Response {
    return new Response(null, { status: 404 });
  }

  async sendDoubleNotifierChannels(body: unknown): Promise<void> {
    return sendDoubleNotifierChannels(body);
  }

  async sendMyNotifierChannel(body: unknown): Promise<void> {
    return sendMyNotifierChannel(body);
  }

  async sendWorkPrivateNotifierChannel(body: unknown): Promise<void> {
    return sendWorkPrivateNotifierChannel(body);
  }

  async sendAnyChannels(secretNames: string | Array<string>, body: unknown): Promise<void> {
    return sendAnyChannels(secretNames, body);
  }
}
