// Internal link check: every href="/..." in dist must resolve to a built file.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const DIST = process.argv[2] || "dist/site";
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });
}
// Answered by the Worker (worker/), not built files.
const WORKER_PATHS = ["/.well-known", "/mcp", "/auth.md", "/oauth", "/agent", "/api/v1/health"];
function resolves(href) {
  const path = href.split("#")[0].split("?")[0];
  if (WORKER_PATHS.some((w) => path === w || path.startsWith(`${w}/`))) return true;
  if (!path || path === "/") return existsSync(join(DIST, "index.html"));
  const p = join(DIST, path);
  if (existsSync(p) && statSync(p).isFile()) return true;
  return existsSync(join(p, "index.html"));
}

const broken = new Map();
let count = 0;
for (const file of walk(DIST)) {
  const html = readFileSync(file, "utf8");
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    count++;
    if (!resolves(m[1])) broken.set(m[1], (broken.get(m[1]) ?? new Set()).add(file.replace(/\\/g, "/")));
  }
}
console.log(`Internal links checked: ${count}. Broken targets: ${broken.size}.`);
for (const [href, files] of broken) console.error(`  ${href}  <- ${[...files].slice(0, 3).join(", ")}${files.size > 3 ? ` (+${files.size - 3})` : ""}`);

// Redirect rules (public/_redirects, copied into dist): a source that still builds a page means the page
// was merged away in the rules but not in the code (the redirect would shadow it), and a target that
// doesn't resolve sends visitors to a 404.
const redirectProblems = [];
const rulesFile = join(DIST, "_redirects");
if (existsSync(rulesFile)) {
  const sections = readdirSync(DIST).filter((d) => statSync(join(DIST, d)).isDirectory());
  for (const line of readFileSync(rulesFile, "utf8").split(/\r?\n/)) {
    if (!line.trim() || line.startsWith("#")) continue;
    const [from, to] = line.trim().split(/\s+/);
    if (!from?.startsWith("/") || !to?.startsWith("/")) continue;
    const sources = from.includes(":state") ? sections.map((s) => from.replace(":state", s)) : [from];
    for (const src of sources) if (!src.includes("*") && resolves(src) && !WORKER_PATHS.some((w) => src.startsWith(w))) redirectProblems.push(`${src} still builds a page but is redirected to ${to}`);
    if (!to.includes(":") && !to.includes("*") && !resolves(to)) redirectProblems.push(`${from} redirects to ${to}, which doesn't exist`);
  }
}
console.log(`Redirect rules checked. Problems: ${redirectProblems.length}.`);
for (const m of redirectProblems.slice(0, 20)) console.error(`  ${m}`);
if (broken.size || redirectProblems.length) process.exit(1);
