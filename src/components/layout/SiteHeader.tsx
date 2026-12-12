"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_NAV } from "@/data/siteContent";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brandLockup}>
            <Image
              src="/logo-transparent.png"
              alt=""
              width={80}
              height={90}
              priority
              className={styles.brandEmblem}
            />
            <span className={styles.brandText}>
              <span className={styles.brandName}>TARA ARANYA</span>
              <span className={styles.brandSub}>Jawai · Rajasthan</span>
            </span>
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <ul className={styles.navList}>
              {SITE_NAV.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`${styles.navLink} ${
                        isActive ? styles.navLinkActive : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link href="/#plan-visit" className={styles.joinBtn}>
            Join Us
          </Link>

          <button
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="tara-mobile-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={styles.hamburger} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        id="tara-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.drawerTop}>
          <span className={styles.brandName}>TARA ARANYA</span>
          <button
            type="button"
            className={styles.closeBtn}
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>
        </div>

        <nav className={styles.drawerNav} aria-label="Mobile directory">
          <ul className={styles.drawerList}>
            {SITE_NAV.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    tabIndex={menuOpen ? 0 : -1}
                    aria-current={isActive ? "page" : undefined}
                    className={`${styles.drawerLink} ${
                      isActive ? styles.drawerLinkActive : ""
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.label}</span>
                    {isActive && <span aria-hidden="true">·</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.drawerFoot}>
          <Link
            href="/#plan-visit"
            tabIndex={menuOpen ? 0 : -1}
            className={styles.drawerJoinBtn}
            onClick={() => setMenuOpen(false)}
          >
            Join Us
          </Link>
          <span>Jawai · Rajasthan · A Sanctuary of Silence</span>
        </div>
      </div>
    </>
  );
}
