import Fastify from "fastify";
import { registerPlugins } from "./plugins";

export async function buildApp() {
  const app = Fastify({
    logger: true,
  });

  await registerPlugins(app);

  app.get("/", async () => {
    return { message: "Fastify server is running" };
  });

  return app;
}
