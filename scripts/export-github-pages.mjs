#!/usr/bin/env node

import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputRoot = path.resolve(process.argv[2] || path.join(projectRoot, "github-pages"));
const workerPath = path.join(projectRoot, "dist/server/index.js");
const clientPath = path.join(projectRoot, "dist/client");
const entriesPath = path.join(projectRoot, "data/wordpress-content.json");
const reviewMode = process.argv.includes("--review-drafts");
const release = JSON.parse(await readFile(path.join(projectRoot, "data/writing-release.json"), "utf8"));
if (release.approved_paths.some(route => !release.draft_paths.includes(route))) throw new Error("Unknown approved Writing route");
if (reviewMode && !outputRoot.startsWith(path.join(projectRoot, "drafts") + path.sep)) {
  throw new Error("Review exports must remain inside the private drafts directory");
}
const allowedExportDestination = outputRoot === path.join(projectRoot, "github-pages")
  || (outputRoot.startsWith(path.join(projectRoot, "drafts") + path.sep)
    && ["preview", "preview-revised", "production-check"].includes(path.basename(outputRoot)));
if (!allowedExportDestination) {
  throw new Error("Unsafe export destination: use github-pages or a named preview/production-check directory under drafts");
}

const fixedRoutes = [
  "/",
  "/research/",
  "/group/",
  "/papers/",
  "/publications/",
  "/talks/",
  "/news/",
  "/battle-of-the-big-bang/",
  "/updates/",
  "/cv/",
  "/archive/",
  ...(reviewMode ? release.draft_paths : release.approved_paths),
  "/2026/09/22/where-could-inflation-begin/",
  "/2026/09/21/remembering-rafael-sorkin-fqxi/",
  "/2026/08/01/do-physicists-have-faith/",
  "/2026/07/21/do-quantum-black-holes-have-just-enough-hair/",
  "/2026/07/14/cleaning-the-cmb-backlight/",
  "/welcome/original-home/",
];

function staticHtml(html) {
  return html
    .replace(/<link\b[^>]*\brel=["']modulepreload["'][^>]*>\s*/gi, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>\s*/gi, "")
    .replace(/\sdata-rsc-css-href=["'][^"']*["']/gi, "")
    .replace(/\sdata-precedence=["'][^"']*["']/gi, "");
}

const siteOrigin = "https://nafshordi.com";
const goatCounterTag = '<script data-goatcounter="https://nafshordi.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>';
const defaultShareImage = { url: `${siteOrigin}/images/niayesh-afshordi-hero.png`, width: 1088, height: 512, alt: "Niayesh Afshordi" };

function escapeAttribute(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function decodeEntities(value) {
  return value.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

// Canonical URL and social-preview tags for every exported page; pages that
// already define Open Graph or Twitter tags keep their own values.
function plainText(fragment) {
  return decodeEntities(fragment.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

const defaultTitle = "Niayesh Afshordi | Astrophysics, Cosmology, and Gravity";
const defaultDescription = "Research, people, papers, talks, and writing by astrophysicist Niayesh Afshordi.";

function withShareTags(html, route) {
  const canonical = `${siteOrigin}${encodeURI(decodeURI(route))}`;
  let title = decodeEntities((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "Niayesh Afshordi");
  let description = decodeEntities((html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || "");
  // Pages without their own metadata get a title from their heading and a
  // description from the line under it, instead of the site-wide defaults.
  if (route !== "/" && title === defaultTitle) {
    const heading = plainText((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || "");
    if (heading) {
      title = `${heading} | Niayesh Afshordi`;
      html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttribute(title)}</title>`);
    }
    const lede = plainText((html.match(/<\/h1><p>([\s\S]*?)<\/p>/i) || [])[1] || "");
    if (description === defaultDescription && lede && !/^\d{4}-\d{2}-\d{2}$/.test(lede)) {
      description = lede;
      html = html.replace(/<meta name="description" content="[^"]*"\/>/i, `<meta name="description" content="${escapeAttribute(description)}"/>`);
    }
  }
  const tags = [];
  if (!/<link rel="canonical"/i.test(html)) tags.push(`<link rel="canonical" href="${escapeAttribute(canonical)}"/>`);
  if (!/<meta property="og:title"/i.test(html)) {
    tags.push(
      `<meta property="og:title" content="${escapeAttribute(title)}"/>`,
      `<meta property="og:description" content="${escapeAttribute(description)}"/>`,
      `<meta property="og:url" content="${escapeAttribute(canonical)}"/>`,
      '<meta property="og:site_name" content="Niayesh Afshordi"/>',
      '<meta property="og:type" content="website"/>',
      `<meta property="og:image" content="${defaultShareImage.url}"/>`,
      `<meta property="og:image:width" content="${defaultShareImage.width}"/>`,
      `<meta property="og:image:height" content="${defaultShareImage.height}"/>`,
      `<meta property="og:image:alt" content="${defaultShareImage.alt}"/>`,
    );
  }
  if (!/<meta name="twitter:card"/i.test(html)) {
    tags.push(
      '<meta name="twitter:card" content="summary_large_image"/>',
      `<meta name="twitter:title" content="${escapeAttribute(title)}"/>`,
      `<meta name="twitter:description" content="${escapeAttribute(description)}"/>`,
      `<meta name="twitter:image" content="${defaultShareImage.url}"/>`,
    );
  }
  return html.replace(/<\/head>/i, `${tags.join("")}</head>`);
}

function withAnalytics(html) {
  if (html.includes(goatCounterTag)) return html;
  return html.replace(/<\/body>/i, `${goatCounterTag}</body>`);
}

function outputFileForRoute(route) {
  const pathname = new URL(route, "https://nafshordi.github.io").pathname;
  const decoded = pathname
    .split("/")
    .map((part) => decodeURIComponent(part))
    .join("/");
  const relative = decoded === "/" ? "" : decoded.replace(/^\/+|\/+$/g, "");
  if (relative.split("/").includes("..")) {
    throw new Error(`Unsafe route: ${route}`);
  }
  return path.join(outputRoot, relative, "index.html");
}

const entries = JSON.parse(await readFile(entriesPath, "utf8"));
const routes = [...new Set([...fixedRoutes, ...entries.map((entry) => entry.path)])];

const workerUrl = pathToFileURL(workerPath);
workerUrl.searchParams.set("github-pages-export", `${Date.now()}`);
const { default: worker } = await import(workerUrl.href);
const env = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};
const ctx = {
  waitUntil() {},
  passThroughOnException() {},
};

// Check mode and direct-route protection BEFORE replacing any export directory.
const home = await worker.fetch(new Request("https://nafshordi.github.io/"), env, ctx);
const homeHtml = await home.text();
const expectedMode = reviewMode ? "review" : "production";
if (home.status !== 200 || !homeHtml.includes(`name="nafshordi-build-mode" content="${expectedMode}"`)) {
  throw new Error(`Build/export mode mismatch: expected ${expectedMode}; rebuild with the corresponding flag`);
}
if (!reviewMode) {
  for (const route of release.draft_paths.filter(route => !release.approved_paths.includes(route))) {
    const response = await worker.fetch(new Request(new URL(route.replace(/\/$/, ""), "https://nafshordi.github.io")), env, ctx);
    if (response.status !== 404) throw new Error(`Unapproved route is accessible: ${route} (${response.status})`);
    if (homeHtml.includes(route)) throw new Error(`Homepage exposes unapproved route: ${route}`);
  }
}

await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });
await cp(clientPath, outputRoot, {
  recursive: true,
  filter(source) {
    const relative = path.relative(clientPath, source);
    if (!relative) return true;
    if (relative === "_headers" || relative === ".assetsignore") return false;
    if (relative === ".vite" || relative.startsWith(`.vite${path.sep}`)) return false;
    if (relative.endsWith(".js")) return false;
    return true;
  },
});

for (const route of routes) {
  const requestRoute = route === "/" ? route : route.replace(/\/+$/, "");
  const response = await worker.fetch(
    new Request(new URL(requestRoute, "https://nafshordi.github.io"), {
      headers: { accept: "text/html" },
    }),
    env,
    ctx,
  );
  if (response.status !== 200) {
    throw new Error(`Export failed for ${route}: HTTP ${response.status}`);
  }
  const html = withAnalytics(withShareTags(staticHtml(await response.text()), route));
  if (!reviewMode && release.draft_paths.some(draft => !release.approved_paths.includes(draft) && html.includes(draft))) {
    throw new Error(`Exported listing/link exposes an unapproved Writing route: ${route}`);
  }
  const filePath = outputFileForRoute(route);
  await mkdir(path.dirname(filePath), { recursive: true });
  await writeFile(filePath, html, "utf8");
}

const stylesheet = (await readdir(path.join(outputRoot, "assets"))).find((name) =>
  /^index-.+\.css$/.test(name),
);
if (!stylesheet) throw new Error("Exported stylesheet was not found");

const notFound = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found | Niayesh Afshordi</title><link rel="stylesheet" href="/assets/${stylesheet}"></head>
<body><main class="content-page"><h1>Page not found</h1><p>The requested page is not in the archive.</p><p><a class="button" href="/">Return home</a></p></main></body></html>`;
await writeFile(path.join(outputRoot, "404.html"), withAnalytics(notFound), "utf8");
await writeFile(path.join(outputRoot, ".nojekyll"), "", "utf8");
await writeFile(path.join(outputRoot, "CNAME"), "nafshordi.com\n", "utf8");

console.log(JSON.stringify({ output: outputRoot, mode: expectedMode, routes: routes.length, unapprovedRoutesProtected: !reviewMode }, null, 2));
