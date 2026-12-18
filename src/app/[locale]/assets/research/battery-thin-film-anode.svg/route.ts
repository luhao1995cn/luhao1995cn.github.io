import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getLocale, locales } from "@/i18n/locale";
import type { Pair } from "@/i18n/data/shared";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.filter(locale => locale !== "en").map(locale => ({ locale }));
}

// Keep a single vector drawing. Only replace its text nodes at export time.
const labels: Record<string, Pair> = {
  "Thin-film solid-state battery schematic": ["薄膜固态电池示意图", "Aufbau einer Dünnschicht-Festkörperbatterie"],
  "An original schematic showing a silicon nitride anode, solid electrolyte and cathode as controlled thin-film layers.": [
    "薄膜固态电池的层状结构，依次为氮化硅负极、固态电解质和正极。",
    "Schichtfolge einer Dünnschicht-Festkörperbatterie mit Siliziumnitridanode, Festelektrolyt und Kathode."
  ],
  "SiNₓ ANODE": ["SiNₓ 负极", "SiNₓ-ANODE"],
  "SOLID ELECTROLYTE": ["固态电解质", "FESTELEKTROLYT"],
  "CATHODE": ["正极", "KATHODE"],
  "CURRENT COLLECTOR": ["集流体", "STROMABLEITER"],
  "CONTROLLED LAYERS · INTERFACES · CYCLING STABILITY": [
    "薄膜制备与调控 · 界面 · 循环稳定性", "DEFINIERTE SCHICHTEN · GRENZFLÄCHEN · ZYKLENSTABILITÄT"
  ]
};

export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const locale = getLocale((await params).locale);
  const source = await readFile(join(process.cwd(), "public/assets/research/battery-thin-film-anode.svg"), "utf8");
  const svg = source.replace(/>([^<>]+)<\/(text|title|desc)>/g, (_, key, tag) => {
    if (!Object.hasOwn(labels, key)) throw new Error(`Missing battery diagram label: ${key}`);
    return `>${labels[key][locale === "zh" ? 0 : 1]}</${tag}>`;
  });
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}
