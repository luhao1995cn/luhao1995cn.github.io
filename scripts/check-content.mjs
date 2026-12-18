import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const failures = [];

const publicationsSource = await readFile(path.join(root, "src/data/publications.ts"), "utf8");
const articleSource = publicationsSource.split("export const patents")[0];
const insightSource = await readFile(path.join(root, "src/data/insights.ts"), "utf8");
const directory = path.join(root, "content/insights");
const markdownFiles = async (dir) => (await readdir(dir)).filter((name) => name.endsWith(".md")).sort();
const insightFiles = await markdownFiles(directory);

const publicationCount = [...articleSource.matchAll(/\bid:\s*"[^"]+"/g)].length;
const publicationKinds = [...articleSource.matchAll(/\bkind:\s*"(journal-article|meeting-abstract|unverified-record)"/g)];

if (publicationKinds.length !== publicationCount) {
  failures.push(`Publication classification mismatch: ${publicationKinds.length} kinds for ${publicationCount} records`);
}

const doiUrls = [...articleSource.matchAll(/doi:\s*"(https:\/\/doi\.org\/[^"]+)"/g)].map((match) => match[1].toLowerCase());
const duplicateDois = doiUrls.filter((doi, index) => doiUrls.indexOf(doi) !== index);
if (duplicateDois.length) failures.push(`Duplicate publication DOI: ${[...new Set(duplicateDois)].join(", ")}`);

const listedFiles = [...insightSource.matchAll(/\bsourceFile:\s*"([^"]+)"/g)].map((match) => match[1]).sort();
const insightCount = listedFiles.length;
const referenceCount = [...insightSource.matchAll(/\bcitation:\s*"/g)].length;

if (JSON.stringify(listedFiles) !== JSON.stringify(insightFiles)) {
  failures.push(`Insight metadata mismatch: ${insightCount} entries for ${insightFiles.length} Markdown files`);
}

if (referenceCount < insightCount) {
  failures.push(`Every insight needs a reference: ${referenceCount} references for ${insightCount} entries`);
}

// Compare only invariant content. A translated title need not equal the shorter
// card title, and translated prose need not have the same sentence boundaries.
function article(source) {
  const { content, data } = matter(source.replaceAll("\r\n", "\n"));
  const fences = /(```[\s\S]*?```|~~~[\s\S]*?~~~)/g;
  const body = content.replace(fences, "").trim();
  const math = /\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$(?!\s)(?:\\.|[^$\r\n])+(?<!\s)\$/g;
  const links = [...body.matchAll(/(?:src|href)=["']([^"']+)["']|\]\(([^)\s]+)/g)];
  return {
    title: data.title?.trim(),
    body,
    invariants: {
      math: data.math,
      equations: body.match(math) ?? [],
      code: content.match(fences) ?? [],
      links: links.map((match) => match[1] ?? match[2]).sort(),
      headings: body.match(/^#{1,6} |<h[1-6]\b/gm) ?? []
    }
  };
}

const originals = new Map();
for (const name of insightFiles) {
  const entry = article(await readFile(path.join(directory, name), "utf8"));
  if (!entry.title || !entry.body) failures.push(`${name}: missing title or text`);
  originals.set(name, entry);
}

for (const locale of ["zh", "de"]) {
  const translated = await markdownFiles(path.join(directory, locale));
  for (const name of new Set([...translated, ...insightFiles])) {
    const source = originals.get(name);
    const key = `${locale}/${name}`;
    if (!source || !translated.includes(name)) {
      failures.push(`${key}: ${source ? "missing translation" : "no corresponding English article"}`);
      continue;
    }
    const entry = article(await readFile(path.join(directory, key), "utf8"));
    if (!entry.title || !entry.body || entry.title === source.title || entry.body === source.body) {
      failures.push(`${key}: missing or untranslated title or text`);
    }
    if (locale === "zh" && !/\p{Script=Han}/u.test(entry.body)) failures.push(`${key}: no Chinese text`);
    for (const [field, original] of Object.entries(source.invariants)) {
      if (JSON.stringify(entry.invariants[field]) !== JSON.stringify(original)) {
        failures.push(`${key}: ${field} differ from English source`);
      }
    }
  }
}

const publicSourceFiles = await readdir(path.join(root, "src"), { recursive: true, withFileTypes: true });
const auditPhrases = /owner-supplied|source-checked|previous site|source repository|privacy by design/i;

for (const entry of publicSourceFiles) {
  if (!entry.isFile() || !/\.(?:tsx|ts)$/.test(entry.name)) continue;
  const file = path.join(entry.parentPath, entry.name);
  const source = await readFile(file, "utf8");
  if (auditPhrases.test(source)) failures.push(`Public audit language remains in ${path.relative(root, file)}`);
}

if (failures.length) {
  console.error(`Content check failed with ${failures.length} issue(s):`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`Content check passed: ${publicationCount} publication records and ${insightCount} insights in 3 languages.`);
}
