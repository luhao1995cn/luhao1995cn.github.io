import { messages } from "@/i18n/messages";
import { localPath, type LocalizedProps } from "@/i18n/locale";
import Link from "next/link";

export function SiteMark({ locale }: LocalizedProps) {
  const t = messages[locale].mark;
  return (
    <Link className="site-mark" href={localPath(locale, "/")}>
      <span className="site-mark-symbol" aria-hidden="true">
        <span>H</span>
        <i />
      </span>
      <span className="site-mark-copy">
        <strong>Lu Hao<span className="sr-only"> {t.home}</span></strong>
        <small aria-hidden="true">{t.areas}</small>
      </span>
    </Link>
  );
}
