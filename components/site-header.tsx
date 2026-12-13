"use client";

import Image from "next/image";
import { useState } from "react";
import { localeCookie, type Locale } from "@/content/locale-cookie";

type HeaderProps = {
  locale: Locale;
  homeHref: string;
  languageHref: string;
  links: readonly (readonly [string, string])[];
};

export function SiteHeader({ locale, homeHref, languageHref, links }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const otherLocale = locale === "en" ? "zh" : "en";
  const labels = locale === "zh"
    ? { nav: "主导航", switcher: "语言切换", open: "打开菜单", close: "关闭菜单" }
    : { nav: "Primary navigation", switcher: "Language switcher", open: "Open menu", close: "Close menu" };

  return (
    <header className="site-header">
      <div className="shell nav-row">
        <a className="brand" href={homeHref}>
          <Image src="/brand/wenlab-icon-small.svg" alt="" width={28} height={28} />
          <span>Wen Zhou</span>
        </a>
        <nav aria-label={labels.nav}>
          {links.map(([label, href]) => <a className={href === "#home" ? "active" : undefined} href={href} key={href}>{label}</a>)}
        </nav>
        <div className="header-right">
          <div className="locale-switch" aria-label={labels.switcher}>
            {(["zh", "en"] as const).map((language) => {
              const label = language === "zh" ? "中" : "EN";
              return language === locale
                ? <span key={language} className="selected" aria-current="true">{label}</span>
                : <a key={language} href={languageHref} hrefLang={otherLocale} onClick={(event) => {
                  document.cookie = `${localeCookie}=${otherLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
                  event.currentTarget.hash = window.location.hash;
                }}>{label}</a>;
            })}
          </div>
          <button type="button" className={`menu-toggle${menuOpen ? " open" : ""}`}
            aria-label={menuOpen ? labels.close : labels.open}
            aria-controls="mobile-menu" aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}>
            <span /><span />
          </button>
        </div>
      </div>
      <div id="mobile-menu" className={`mobile-nav${menuOpen ? " open" : ""}`} hidden={!menuOpen}>
        <nav aria-label={labels.nav}>
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
