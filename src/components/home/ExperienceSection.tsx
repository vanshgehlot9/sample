"use client";

import Image from "next/image";
import Link from "next/link";
import {
  EXPERIENCE_SECTION_CONTENT,
  type ExperienceCardItem,
} from "@/data/siteContent";
import { useMobileAutoScroll } from "@/hooks/useMobileAutoScroll";
import styles from "./ExperienceSection.module.css";

function ExperienceIcon({ kind }: { kind: ExperienceCardItem["id"] }) {
  switch (kind) {
    case "stay":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M14 4L4.5 19H23.5L14 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 4V19M14 11.5L10.5 19M14 11.5L17.5 19"
            stroke="currentColor"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <path d="M3 19H25" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );
    case "meditation":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M14 4C16.2 7.8 16.2 12.2 14 15.5C11.8 12.2 11.8 7.8 14 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 15.5C10.2 13.8 8 10.6 8.4 6.8C11.2 8.4 13 11.4 14 15.5Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M14 15.5C17.8 13.8 20 10.6 19.6 6.8C16.8 8.4 15 11.4 14 15.5Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M7 18.5C11.2 19.5 16.8 19.5 21 18.5"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      );
    case "yoga":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="14" cy="5.8" r="2.2" stroke="currentColor" strokeWidth="1.2" />
          <path d="M14 8.8V14.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path
            d="M9.8 12C11.6 10.2 16.4 10.2 18.2 12"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M6.8 19C9 15.8 19 15.8 21.2 19H6.8Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ExperienceSection() {
  const cardsRef = useMobileAutoScroll<HTMLDivElement>(640, 3600);

  return (
    <section
      id="the-experience"
      className={styles.section}
      aria-labelledby="experience-heading"
    >
      <div className={styles.inner}>
        {/* Centered Introduction */}
        <header className={styles.header}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <p className={styles.eyebrow}>{EXPERIENCE_SECTION_CONTENT.eyebrow}</p>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>

          <h2 id="experience-heading" className={styles.heading}>
            {EXPERIENCE_SECTION_CONTENT.heading}
          </h2>

          <p className={styles.description}>
            {EXPERIENCE_SECTION_CONTENT.description}
          </p>

          <div className={styles.actions}>
            <Link href={EXPERIENCE_SECTION_CONTENT.cta.href} className={styles.cta}>
              <span>{EXPERIENCE_SECTION_CONTENT.cta.label}</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </header>

        {/* Three Organic Arch Photographic Cards */}
        <div ref={cardsRef} className={styles.cardsGrid}>
          {EXPERIENCE_SECTION_CONTENT.cards.map((card, index) => (
            <Link
              key={card.id}
              href={card.href}
              className={`${styles.card} ${
                index === 2 ? styles.cardThirdTablet : ""
              }`}
            >
              <div className={styles.archImageWrap}>
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 639px) 94vw, (max-width: 1023px) 46vw, 31vw"
                  className={styles.archImage}
                  style={{ objectPosition: card.objectPosition ?? "center center" }}
                />
                <div className={styles.imageScrim} aria-hidden="true" />
              </div>

              <div className={styles.glassLabel}>
                <span className={styles.labelIcon}>
                  <ExperienceIcon kind={card.id} />
                </span>
                <span className={styles.labelDivider} aria-hidden="true" />
                <h3 className={styles.labelTitle}>{card.title}</h3>
                <span className={styles.labelArrow} aria-hidden="true">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
