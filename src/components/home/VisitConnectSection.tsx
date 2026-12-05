"use client";

import Image from "next/image";
import Link from "next/link";
import {
  VISIT_CONNECT_CONTENT,
  type VisitOptionItem,
  type ContactActionItem,
} from "@/data/siteContent";
import { useMobileAutoScroll } from "@/hooks/useMobileAutoScroll";
import styles from "./VisitConnectSection.module.css";

function VisitOptionIcon({ kind }: { kind: VisitOptionItem["id"] }) {
  switch (kind) {
    case "camp":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M4 18V9C4 7.8 4.8 7 6 7H22C23.2 7 24 7.8 24 9V18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M4 13.5H24" stroke="currentColor" strokeWidth="1.2" />
          <path d="M7.5 13.5V11C7.5 10.2 8.2 9.5 9 9.5H12.5C13.3 9.5 14 10.2 14 11V13.5" stroke="currentColor" strokeWidth="1.1" />
          <path d="M14.5 13.5V11C14.5 10.2 15.2 9.5 16 9.5H19.5C20.3 9.5 21 10.2 21 11V13.5" stroke="currentColor" strokeWidth="1.1" />
          <path d="M4 18V20.5M24 18V20.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "retreat":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14 20V8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M14 12.5C14 8.4 17.2 5.4 21.5 5C21.2 9.2 18.2 12.5 14 12.5Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M14 15C14 11.4 10.8 8.6 6.8 8.2C7 12 10.2 15 14 15Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
        </svg>
      );
    case "volunteer":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="14" cy="7.5" r="2.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M9.5 19.5C9.5 16.6 11.5 14.5 14 14.5C16.5 14.5 18.5 16.6 18.5 19.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="7.5" cy="9.5" r="1.8" stroke="currentColor" strokeWidth="1.1" />
          <path d="M4.5 19.5C4.5 17.4 5.9 15.8 7.8 15.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="20.5" cy="9.5" r="1.8" stroke="currentColor" strokeWidth="1.1" />
          <path d="M23.5 19.5C23.5 17.4 22.1 15.8 20.2 15.8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case "visit":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M4.5 7.5L10.5 5.5L17.5 7.5L23.5 5.5V17.5L17.5 19.5L10.5 17.5L4.5 19.5V7.5Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M10.5 5.5V17.5M17.5 7.5V19.5" stroke="currentColor" strokeWidth="1.05" strokeOpacity="0.65" />
          <circle cx="14" cy="11.5" r="1.6" stroke="currentColor" strokeWidth="1.15" />
        </svg>
      );
  }
}

function ContactIcon({ kind }: { kind: ContactActionItem["id"] }) {
  switch (kind) {
    case "write":
      return (
        <svg viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="2" y="2.5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.25" />
          <path d="M3 4L11 10.2L19 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "call":
      return (
        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M4.5 3.5H7.8L9.2 7L7.2 8.4C8.1 10.2 9.8 11.9 11.6 12.8L13 10.8L16.5 12.2V15.5C16.5 16.3 15.8 17 15 17C8.9 17 3 11.1 3 5C3 4.2 3.7 3.5 4.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M10 3C6.1 3 3 6.1 3 10C3 11.4 3.4 12.7 4.1 13.8L3.2 16.8L6.3 15.9C7.4 16.6 8.7 17 10 17C13.9 17 17 13.9 17 10C17 6.1 13.9 3 10 3Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M7.8 7.8C8.1 9.6 10.4 11.9 12.2 12.2"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function LotusOutlineIcon() {
  return (
    <svg viewBox="0 0 32 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 3.5C18.5 7.8 18.5 12.8 16 16.5C13.5 12.8 13.5 7.8 16 3.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M16 16.5C11.8 14.6 9.2 11 9.6 7C12.8 8.8 14.8 12 16 16.5Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M16 16.5C20.2 14.6 22.8 11 22.4 7C19.2 8.8 17.2 12 16 16.5Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M16 17C10.5 16.6 6.2 14.4 4.5 11C8.2 10.8 12.2 12.8 16 17Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M16 17C21.5 16.6 25.8 14.4 27.5 11C23.8 10.8 19.8 12.8 16 17Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path d="M8.5 19.5C13 20.4 19 20.4 23.5 19.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function VisitConnectSection() {
  const optionsRef = useMobileAutoScroll<HTMLDivElement>(640, 3800);

  return (
    <section
      id="visit-connect"
      className={styles.section}
      aria-labelledby="visit-connect-heading"
    >
      <div className={styles.inner}>
        {/* Hero Split */}
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>{VISIT_CONNECT_CONTENT.eyebrow}</p>
              <span className={styles.eyebrowRule} aria-hidden="true" />
            </div>

            <h2 id="visit-connect-heading" className={styles.heading}>
              {VISIT_CONNECT_CONTENT.heading}
            </h2>

            <p className={styles.subtitle}>{VISIT_CONNECT_CONTENT.subtitle}</p>

            <p className={styles.description}>
              {VISIT_CONNECT_CONTENT.description}
            </p>

            <div className={styles.actions}>
              <Link href={VISIT_CONNECT_CONTENT.cta.href} className={styles.cta}>
                <span>{VISIT_CONNECT_CONTENT.cta.label}</span>
                <span className={styles.ctaArrow} aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.campFrame}>
              <Image
                src={VISIT_CONNECT_CONTENT.heroImage.src}
                alt={VISIT_CONNECT_CONTENT.heroImage.alt}
                fill
                sizes="(max-width: 1023px) 94vw, 56vw"
                className={styles.campImage}
              />
            </div>
          </div>
        </div>

        {/* Four Visit Option Liquid Glass Panels */}
        <div ref={optionsRef} className={styles.optionsGrid}>
          {VISIT_CONNECT_CONTENT.options.map((item) => (
            <Link key={item.id} href={item.href} className={styles.optionCard}>
              <span className={styles.optionIcon}>
                <VisitOptionIcon kind={item.id} />
              </span>

              <h3 className={styles.optionTitle}>{item.title}</h3>
              <p className={styles.optionDesc}>{item.description}</p>

              <span className={styles.optionArrow} aria-hidden="true">
                →
              </span>

              {/* Subtle Jawai contour line along lower edge */}
              <svg
                className={styles.optionContour}
                viewBox="0 0 240 28"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 24 C45 14, 95 22, 145 13 C185 6, 215 16, 240 20"
                  stroke="#B39F6C"
                  strokeOpacity="0.38"
                  strokeWidth="1"
                />
                <path
                  d="M0 27 C60 20, 120 26, 180 18 C208 15, 226 21, 240 24"
                  stroke="#B39F6C"
                  strokeOpacity="0.24"
                  strokeWidth="0.9"
                />
              </svg>
            </Link>
          ))}
        </div>

        {/* Contact Invitation Panel */}
        <div className={styles.contactPanel}>
          <div className={styles.contactLeft}>
            <span className={styles.contactLotus} aria-hidden="true">
              <LotusOutlineIcon />
            </span>
            <span className={styles.contactDivider} aria-hidden="true" />
            <div className={styles.contactText}>
              <h3 className={styles.contactHeading}>
                {VISIT_CONNECT_CONTENT.contactPanel.heading}
              </h3>
              <p className={styles.contactDesc}>
                {VISIT_CONNECT_CONTENT.contactPanel.description}
              </p>
            </div>
          </div>

          <div className={styles.contactActions}>
            {VISIT_CONNECT_CONTENT.contactPanel.actions.map((btn) => (
              <Link key={btn.id} href={btn.href} className={styles.contactBtn}>
                <span className={styles.contactBtnIcon} aria-hidden="true">
                  <ContactIcon kind={btn.id} />
                </span>
                <span>{btn.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
