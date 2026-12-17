import { readFileSync } from "node:fs";
import { demoText, explain, type Lang } from "./core.ts";
import { chartSVG } from "./grafico.ts";
import { makeServer, PORT } from "./servidor.ts";

const args = process.argv.slice(2);
const cmd = args[0] ?? "demo";
function langOf(): Lang {
  const i = args.indexOf("--lang");
  const v = i >= 0 ? args[i + 1] : "en";
  return v === "pt" || v === "es" ? v : "en";
}

if (cmd === "--version" || cmd === "version") {
  console.log("ara1161 1.0.0");
} else if (cmd === "demo") {
  process.stdout.write(demoText(langOf()));
} else if (cmd === "explain") {
  const arg = args[1];
  if (!arg) { console.error("usage: ara1161 explain exemplo/termo.json | <term>"); process.exit(2); }
  try {
    if (arg.endsWith(".json")) {
      const parsed = JSON.parse(readFileSync(arg, "utf8")) as { term?: string; lang?: string };
      const lang = parsed.lang === "pt" || parsed.lang === "es" ? parsed.lang : langOf();
      console.log(JSON.stringify(explain(String(parsed.term ?? ""), lang)));
    } else {
      console.log(JSON.stringify(explain(arg, langOf())));
    }
  } catch (e) {
    console.error("error: " + String((e as Error).message ?? e));
    process.exit(1);
  }
} else if (cmd === "grafico") {
  process.stdout.write(chartSVG());
} else if (cmd === "serve") {
  makeServer().listen(PORT, "127.0.0.1", () => {
    console.log("ARA 1161 at http://127.0.0.1:" + PORT);
  });
} else {
  console.error("usage: ara1161 [demo|explain <file|term>|grafico|serve|--version] [--lang en|pt|es]");
  process.exit(2);
}
