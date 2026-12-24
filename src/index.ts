import { WorkerEntrypoint } from "cloudflare:workers";

import { sendDouble } from "@/handlers/send-double";
import { sendMyNotifierChannel } from "@/handlers/send-my-notifier-channel";
import { sendWorkPrivateNotifierChannel } from "@/handlers/send-work-private-notifier-channel";

export default class Worker extends WorkerEntrypoint {
  // Worker用のハンドラーがないとデプロイできないので使わないけど置いておく
  fetch(): Response {
    return new Response(null, { status: 404 });
  }

  async sendDouble(body: unknown): Promise<void> {
    return sendDouble(body);
  }

  async sendMyNotifierChannel(body: unknown): Promise<void> {
    return sendMyNotifierChannel(body);
  }

  async sendWorkPrivateNotifierChannel(body: unknown): Promise<void> {
    return sendWorkPrivateNotifierChannel(body);
  }
}
