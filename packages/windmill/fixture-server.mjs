import { createServer } from "node:http";
import { resolveHeaderSchema } from "./dist/catalog.js";

const port = Number(process.env.FIXTURE_PORT || 49214);

const server = createServer((request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host || "127.0.0.1"}`);

  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "content-type, accept");

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  if (request.method === "GET" && url.pathname === "/schema") {
    const schema = resolveHeaderSchema(
      url.searchParams.get("site") || undefined,
      url.searchParams.get("host") || undefined,
    );
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(schema));
    return;
  }

  response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("Not found");
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Schema fixture listening on http://127.0.0.1:${port}/schema`);
});
