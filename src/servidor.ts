import { createServer } from "node:http";
import { demo, explain, type Lang } from "./core.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 11610;

function langOf(v: string | null): Lang {
  return v === "pt" || v === "es" ? v : "en";
}

export function makeServer() {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const send = (status: number, type: string, body: string) => {
      res.writeHead(status, { "Content-Type": type });
      res.end(body);
    };
    if (req.method === "GET" && url.pathname === "/") {
      send(200, "text/html; charset=utf-8", PAGE);
    } else if (req.method === "GET" && url.pathname === "/api/health") {
      send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1161", porta: PORT }));
    } else if (req.method === "GET" && url.pathname === "/api/demo") {
      send(200, "application/json", JSON.stringify(demo(langOf(url.searchParams.get("lang")))));
    } else if (req.method === "POST" && url.pathname === "/api/explain") {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          const parsed = JSON.parse(body) as { term?: string; lang?: string };
          const out = explain(String(parsed.term ?? ""), langOf(parsed.lang ?? null));
          send(200, "application/json", JSON.stringify(out));
        } catch (e) {
          send(400, "application/json", JSON.stringify({ error: String((e as Error).message ?? e) }));
        }
      });
    } else {
      send(404, "application/json", JSON.stringify({ error: "not found" }));
    }
  });
}
