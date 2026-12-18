"use client";

import { usePathname } from "next/navigation";
import { locales, language, localPath, type Locale } from "@/i18n/locale";
import { withBasePath } from "@/lib/paths";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname().replace(/^\/_not-found\/?$/, "/404/");

  return (
    <div className="language-switcher" role="group" aria-label={label}>
      {locales.map(target => (
        <a
          key={target}
          href={withBasePath(localPath(target, pathname))}
          hrefLang={language[target].tag}
          lang={language[target].tag}
          aria-label={language[target].name}
          aria-current={target === locale ? "true" : undefined}
          onClick={event => {
            // Resolve the fragment at activation time, even after an in-page link.
            const link = event.currentTarget;
            link.search = window.location.search;
            link.hash = window.location.hash;
            try {
              localStorage.setItem("luhao.locale", target);
            } catch {
              // Storage can be disabled. The link still works.
            }
          }}
        >
          {language[target].label}
        </a>
      ))}
    </div>
  );
}
