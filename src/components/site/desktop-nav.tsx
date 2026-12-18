"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavigationProps } from "./site-header";

function isCurrentPath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export function DesktopNav({ navigation, labels }: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav className="desktop-nav" aria-label={labels.primary}>
      {navigation.map((item) => {
        const current = isCurrentPath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={item.href.endsWith("/contact/") ? "nav-contact" : ""}
            aria-current={current ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
