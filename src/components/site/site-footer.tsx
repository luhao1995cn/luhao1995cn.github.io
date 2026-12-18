import { messages } from "@/i18n/messages";
import { localPath, type LocalizedProps } from "@/i18n/locale";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { getSite } from "@/i18n/data/site";

export function SiteFooter({ locale }: LocalizedProps) {
  const t = messages[locale].footer;
  const { siteConfig, socialLinks } = getSite(locale);
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="eyebrow">{t.contact}</p>
          <h2>{t.message}</h2>
        </div>
        <div className="footer-contact">
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <div className="footer-socials">
            {socialLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} Lu Hao</p>
        <p>{t.tagline}</p>
        <Link href={localPath(locale, "/contact/")}>{t.link}</Link>
      </div>
    </footer>
  );
}
