import { en } from "./en";
import { zh } from "./zh";
import { de } from "./de";
import type { Locale } from "./locale";

export const messages = { en, zh, de } satisfies Record<Locale, typeof en>;
export type NavigationLabels = typeof en.nav;
