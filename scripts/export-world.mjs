// Export the public routes of the current production build as a single review file.
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const output = ".vercel/output";
const ssr = output + "/functions/__server.func/_ssr/";
const entry = readdirSync(ssr).find((file) => /^server-.*\.mjs$/.test(file));
assert(entry, "Build Meridian before exporting the preview");
const server = (await import(pathToFileURL(ssr + entry))).default;
const read = (file) => readFileSync(file, "utf8");
const sitemap = read(output + "/static/sitemap.xml");
const routes = new Set(
  Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), ([, url]) => new URL(url).pathname),
);
const titles = new Map();
const images = {};
function embedImage(src) {
  const type = src.endsWith(".png") ? "png" : "jpeg";
  images[src] ??=
    "data:image/" + type + ";base64," + readFileSync(output + "/static" + src).toString("base64");
  return src;
}
const pages = new Map();
let fonts, css;
for (const path of routes) {
  const response = await server.fetch(new Request("http://127.0.0.1:5187" + path));
  assert.equal(response.status, 200, path);
  const html = await response.text();
  const title = html.match(/<title[^>]*>(.*?)<\/title>/)?.[1];
  assert(title, path);
  titles.set(path, title);
  if (path === "/") {
    fonts = html.match(/<link rel="stylesheet" href="https:\/\/fonts.googleapis.com[^>]+>/)[0];
    const style = html.match(/<link rel="stylesheet" href="(\/assets\/styles-[^"]+\.css)"/)[1];
    css = read(output + "/static" + style);
  }
  const body = html.match(/<body>([\s\S]*?<\/footer>)/)?.[1];
  assert(body?.includes("<h1") && body.includes('id="site-menu"'), path);
  const markup = body
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/ srcset="(\/[^" ,]+)"/gi, (_, src) => ' data-source="' + embedImage(src) + '"')
    .replace(/ srcset="[^"]*"/gi, "")
    .replace(/ src="(\/[^"]+)"/g, (_, src) => ' data-image="' + embedImage(src) + '"')
    .replace(/href="([/#][^"]*)"/g, (_, href) => {
      if (href.startsWith("#")) href = path + href;
      // Render the same intent-specific forms as the full app.
      if (/^\/contact\?service=[a-z-]+$/.test(href)) routes.add(href);
      if (routes.has(href.split("#")[0])) return 'href="#!' + href + '"';
      if (images[href]) return 'data-view="' + href + '"';
      assert.equal(href, "/admin/login", "Missing route " + href);
      return 'data-admin-link href="https://www.meridiandigital.co.za/admin/login"';
    })
    // No API credentials or background submission in the offline review file.
    .replace(
      /<button type="submit"[^>]*>[\s\S]*?<\/button>/g,
      '<button type="submit" class="btn-gold w-full">Open email draft ↗</button><p class="text-sm text-slate-muted">Review and send the request in your email app.</p>',
    );
  pages.set(path, markup);
}

for (const [path, markup] of pages) {
  for (const [, target, id] of markup.matchAll(/href="#!([^"#]+)#([^"]+)"/g)) {
    assert(
      pages.get(target)?.includes('id="' + id + '"'),
      path + " links to missing " + target + "#" + id,
    );
  }
}
const shield = ts.transpileModule(read("src/components/site/shieldScene.ts"), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
}).outputText;
const templates = Array.from(
  pages,
  ([path, body]) =>
    '<template id="page' + path + '" data-title="' + titles.get(path) + '">' + body + "</template>",
).join("");
// When another preview already occupies the World port, the app can run alongside it.
const appPort = process.env.WORLD_APP_PORT || "";
assert(!appPort || /^\d{1,5}$/.test(appPort), "Invalid local preview port");
const html = `<!doctype html><html lang="en-ZA"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${titles.get("/")}</title>${fonts}<style>${css}</style></head><body>${templates}<script type="module">
${shield}
const images = ${JSON.stringify(images)};
const appPort = ${JSON.stringify(appPort)};
${read("scripts/world-navigation.js")}
</script></body></html>`;
mkdirSync(".world.local", { recursive: true });
const file = ".world.local/Meridian-Digital-World.html";
writeFileSync(file + ".tmp", html);
renameSync(file + ".tmp", file);
console.log("Exported", pages.size, "pages to", file);
