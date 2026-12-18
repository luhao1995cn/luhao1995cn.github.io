import { messages } from "@/i18n/messages";
import { localPath, type LocalizedProps } from "@/i18n/locale";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function NotFound({ locale }: LocalizedProps) {
  const t = messages[locale].error;
  return (
    <section className="not-found shell">
      <div>
        <p className="eyebrow">{t.label}</p>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
        <Link className="button-primary" href={localPath(locale, "/")}>
          <ArrowLeft aria-hidden="true" /> {t.back}
        </Link>
      </div>
      <div className="not-found-plot" aria-hidden="true">
        <svg viewBox="0 0 500 260">
          <path d="M0 40H500M0 130H500M0 220H500M80 0V260M250 0V260M420 0V260" />
          <path className="not-found-line" d="M0 210 C75 205 100 180 145 176 C190 171 205 80 245 68 C290 54 317 88 350 92 C398 98 430 42 500 36" />
        </svg>
      </div>
    </section>
  );
}
