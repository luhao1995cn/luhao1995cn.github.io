import { DesktopNav } from "@/components/site/desktop-nav";
import { MobileNav } from "@/components/site/mobile-nav";
import { SiteMark } from "@/components/site/site-mark";
import { LanguageSwitcher } from "@/components/site/language-switcher";
import { getSite } from "@/i18n/data/site";
import { localPath, type LocalizedProps } from "@/i18n/locale";
import { messages, type NavigationLabels } from "@/i18n/messages";
import type { LinkItem } from "@/types/content";

export type NavigationProps = LocalizedProps & {
  navigation: LinkItem[];
  labels: NavigationLabels;
};

export function SiteHeader({ locale }: LocalizedProps) {
  const { navigation } = getSite(locale);
  const labels = messages[locale].nav;
  const props = {
    locale, labels,
    navigation: navigation.map(item => ({ ...item, href: localPath(locale, item.href) }))
  };

  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <SiteMark locale={locale} />
        <DesktopNav {...props} />
        <LanguageSwitcher locale={locale} label={labels.language} />
        <MobileNav {...props} />
      </div>
    </header>
  );
}
