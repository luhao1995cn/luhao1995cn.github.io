import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const output = path.resolve("out");
const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://luhao1995cn.github.io").origin;
const base = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";
const locales = [
  { prefix: "", tag: "en", og: "en_US" },
  { prefix: "/zh", tag: "zh-CN", og: "zh_CN" },
  { prefix: "/de", tag: "de", og: "de_DE" }
];
const failures = [];
const entries = await readdir(output, { recursive: true, withFileTypes: true });
const files = new Set(entries.filter(entry => entry.isFile()).map(entry =>
  path.relative(output, path.join(entry.parentPath, entry.name)).split(path.sep).join("/")
));
const htmlFiles = [...files].filter(file => file.endsWith(".html"));

async function slugs(source) {
  const data = await readFile(`src/data/${source}.ts`, "utf8");
  const values = [...data.matchAll(/\bslug:\s*"([^"]+)"/g)].map(match => match[1]);
  if (!values.length || new Set(values).size !== values.length) failures.push(`Missing or duplicate slugs in ${source}`);
  return values;
}

const studies = await slugs("research-cases");
const notes = await slugs("insights");
const publications = await readFile("src/data/publications.ts", "utf8");
const patentNumbers = [...publications.matchAll(/\bpublicationNumber:\s*"([^"]+)"/g)].map(match => match[1]);
if (!patentNumbers.length || new Set(patentNumbers).size !== patentNumbers.length) {
  failures.push("Missing or duplicate patent publication numbers");
}
for (const number of patentNumbers) {
  if (!/^CN\d{9}[AU]$/.test(number)) failures.push(`Invalid patent publication number: ${number}`);
}
const routes = [
  "/", "/about/", "/research/", "/publications/", "/experience/", "/insights/", "/cv/", "/contact/",
  ...studies.map(slug => `/research/${slug}/`),
  ...notes.map(slug => `/insights/${slug}/`)
];
const siteUrl = (locale, route) => `${origin}${base}${locale.prefix}${route}`;
const expected = new Set(["sitemap.xml", "robots.txt", "404.html"]);
const canonicalUrls = new Set();
for (const locale of locales) {
  for (const route of routes) canonicalUrls.add(siteUrl(locale, route));
  for (const route of [...routes, ...notes.map(slug => `/posts/${slug}/`)]) {
    expected.add(`${locale.prefix}${route}index.html`.slice(1));
  }
  for (const section of ["research", "publications", "contact"]) {
    const duplicate = `${locale.prefix}/tabs/${section}/index.html`.slice(1);
    if (files.has(duplicate)) failures.push(`Duplicate route still exported: ${duplicate}`);
  }
}
for (const file of expected) if (!files.has(file)) failures.push(`Missing ${file}`);

if (files.has("sitemap.xml")) {
  const xml = await readFile(path.join(output, "sitemap.xml"), "utf8");
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].trim());
  const unique = new Set(listed);
  if (unique.size !== listed.length) failures.push("Duplicate sitemap URLs");
  for (const url of canonicalUrls) if (!unique.has(url)) failures.push(`Missing sitemap URL: ${url}`);
  for (const url of unique) if (!canonicalUrls.has(url)) failures.push(`Noncanonical sitemap URL: ${url}`);
}

// The exported markup uses quoted attributes. Avoid depending on their order
// or React's choice of hrefLang vs hreflang.
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)]
    .map(([, name, value]) => [name.toLowerCase(), value.replaceAll("&amp;", "&")]));
}

function localeOf(pathname) {
  return locales.find(({ prefix }) => prefix && pathname.startsWith(`${prefix}/`)) ?? locales[0];
}

function checkMetadata(html, file, locale, route) {
  const fail = message => failures.push(`${file}: ${message}`);
  // Historical /posts/ pages render the same article but index /insights/.
  const canonicalRoute = route.replace(/^\/posts\//, "/insights/");
  const canonical = siteUrl(locale, canonicalRoute);
  const links = (html.match(/<link\b[^>]*>/gi) ?? []).map(attributes);
  const meta = (html.match(/<meta\b[^>]*>/gi) ?? []).map(attributes);
  const properties = new Map(meta.map(item => [item.property ?? item.name, item.content]));
  if (attributes(html.match(/<html\b[^>]*>/i)?.[0] ?? "").lang !== locale.tag) fail(`expected lang=${locale.tag}`);
  if (!/<title>[^<]+<\/title>/i.test(html)) fail("missing page title");
  for (const key of ["description", "og:title", "og:description", "og:url", "og:image"]) {
    if (!properties.get(key)?.trim()) fail(`missing ${key}`);
  }
  if (properties.get("og:locale") !== locale.og) fail(`expected og:locale=${locale.og}`);
  if (properties.get("og:url") !== canonical) fail(`expected og:url=${canonical}`);
  const canonicals = links.filter(link => link.rel === "canonical");
  if (canonicals.length !== 1 || canonicals[0].href !== canonical || !canonical.startsWith("https://")) {
    fail(`expected one absolute canonical URL ${canonical}`);
  }
  for (const target of [...locales, { ...locales[0], tag: "x-default" }]) {
    const alternates = links.filter(link => link.rel === "alternate" && link.hreflang === target.tag);
    if (alternates.length !== 1 || alternates[0].href !== siteUrl(target, canonicalRoute)) {
      fail(`missing or incorrect hreflang=${target.tag}`);
    }
  }
  let localized = false;
  for (const [, json] of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(json);
      if (data.inLanguage === locale.tag && data.url === canonical) localized = true;
    } catch {
      fail("invalid JSON-LD");
    }
  }
  if (!localized) fail("missing JSON-LD with matching inLanguage and canonical URL");
  return properties.get("og:image");
}

const fragments = new Map();
let checked = 0;
for (const file of htmlFiles) {
  const html = await readFile(path.join(output, file), "utf8");
  const pathname = `/${file}`.replace(/index\.html$/, "");
  const locale = localeOf(pathname);
  const route = pathname.slice(locale.prefix.length);
  const errorPage = /^\/(404|_not-found)(?:\.html|\/|$)/.test(route);
  const pageUrl = siteUrl(locale, route);
  if (html.includes("/assets/assets/") || html.includes("/assets/img/")) {
    failures.push(`${file} still contains a legacy asset path`);
  }

  function checkReference(reference, navigation = false) {
    if (!reference) return;
    const target = new URL(reference, pageUrl);
    if (target.origin !== origin) return;
    checked++;
    const local = decodeURIComponent(target.pathname);
    if (!local.startsWith(`${base}/`)) {
      failures.push(`${file}: link outside deployment path ${reference}`);
      return;
    }
    const relative = local.slice(base.length + 1);
    const candidates = relative.endsWith("/") || !relative
      ? [`${relative}index.html`]
      : [relative, `${relative}.html`, `${relative}/index.html`];
    const resolved = candidates.find(candidate => files.has(candidate));
    if (resolved?.endsWith(".html") && target.hash) {
      fragments.set(resolved + target.hash, { file, resolved, id: decodeURIComponent(target.hash.slice(1)) });
    }
    if (!resolved) failures.push(`${file} -> ${reference}`);
    else if (navigation && !errorPage && resolved.endsWith(".html") && localeOf(`/${resolved}`) !== locale) {
      failures.push(`${file}: navigation changed language at ${reference}`);
    }
  }

  if (!errorPage) checkReference(checkMetadata(html, file, locale, route));
  if (route === "/publications/") {
    const cards = [...html.matchAll(/<article\b[^>]*class="patent-card"[^>]*>([\s\S]*?)<\/article>/g)];
    if (cards.length !== patentNumbers.length) failures.push(`${file}: unexpected patent count`);
    patentNumbers.forEach((number, index) => {
      const card = cards[index]?.[1] ?? "";
      const link = card.match(/(<a\b[^>]*>)([\s\S]*?)<\/a>/);
      const label = link?.[2].replace(/<[^>]*>/g, "").trim();
      if (label !== number || attributes(link[1]).href !== `https://patents.google.com/patent/${number}/zh`) {
        failures.push(`${file}: missing or incorrect patent citation for ${number}`);
      }
    });
  }
  const languageLinks = new Set();
  for (const [tag] of html.matchAll(/<[a-z][^>]*\s(?:href|src)="[^"]*"[^>]*>/gi)) {
    const { href, src, hreflang } = attributes(tag);
    const anchor = /^<a\s/i.test(tag);
    if (anchor && hreflang) {
      const target = locales.find(item => item.tag === hreflang);
      const resolved = new URL(href, pageUrl);
      if (target && resolved.origin === origin && resolved.pathname.replace(/\/?$/, "/") === base + target.prefix + route) {
        languageLinks.add(hreflang);
      }
    }
    checkReference(href, anchor && !hreflang);
    checkReference(src);
  }
  if (!errorPage && languageLinks.size !== locales.length) failures.push(`${file}: incomplete same-page language switcher`);
}

for (const { file, resolved, id } of fragments.values()) {
  const target = await readFile(path.join(output, resolved), "utf8");
  if (!target.includes(`id="${id}"`)) failures.push(`${file}: missing fragment #${id} in ${resolved}`);
}

if (failures.length) {
  console.error(`Export check failed with ${failures.length} issue(s):`);
  for (const failure of failures.slice(0, 40)) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(`Export check passed: ${htmlFiles.length} HTML files, ${canonicalUrls.size} canonical URLs and ${checked} internal references.`);
}
