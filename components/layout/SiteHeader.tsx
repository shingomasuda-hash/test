"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { nav } from "@/content/site-copy";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";

    const firstLink = panelRef.current?.querySelector<HTMLElement>("a, button");
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      window.scrollTo(0, scrollY);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <header
      className={[
        styles.header,
        scrolled ? styles.scrolled : "",
        menuOpen ? styles.menuOpen : "",
      ].join(" ")}
    >
      <div className={`container-wide ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          AnyWare
          <span className={styles.logoSub}>株式会社AnyWare</span>
        </Link>

        <nav className={styles.nav} aria-label="グローバルナビゲーション">
          {nav.primary.map((item) => (
            <Link key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
          <Link href={nav.cta.href} className={styles.cta}>
            {nav.cta.label}
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className={styles.menuToggle}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-nav-panel"
        ref={panelRef}
        className={[styles.mobilePanel, menuOpen ? styles.open : ""].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="モバイルメニュー"
        hidden={!menuOpen}
      >
        <nav className={styles.mobileNav} aria-label="モバイルナビゲーション">
          {nav.primary.map((item) => (
            <Link key={item.href} href={item.href} className={styles.mobileNavLink} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.mobileFooter}>
          <Link href={nav.cta.href} className={styles.cta} onClick={closeMenu}>
            {nav.cta.label}
          </Link>
        </div>
      </div>
    </header>
  );
}
