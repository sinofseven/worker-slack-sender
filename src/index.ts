import { WorkerEntrypoint } from "cloudflare:workers";

export default class Worker extends WorkerEntrypoint {
  // Worker用のハンドラーがないとデプロイできないので使わないけど置いておく
  fetch(): Response {
    return new Response(null, { status: 404 });
  }
}
