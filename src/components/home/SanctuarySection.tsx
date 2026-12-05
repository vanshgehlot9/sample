"use client";

import Image from "next/image";
import Link from "next/link";
import { SANCTUARY_SECTION_CONTENT, type SanctuaryCardItem } from "@/data/siteContent";
import { useMobileAutoScroll } from "@/hooks/useMobileAutoScroll";
import styles from "./SanctuarySection.module.css";

function SanctuaryCardIcon({ kind }: { kind: SanctuaryCardItem["id"] }) {
  switch (kind) {
    case "vision":
      return (
        <svg viewBox="0 0 28 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M14 3.5C16.2 7.4 16.2 12 14 15.5C11.8 12 11.8 7.4 14 3.5Z"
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
            d="M6.5 18.2C11.2 19.2 16.8 19.2 21.5 18.2"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "sangha":
      return (
        <svg viewBox="0 0 28 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="14" cy="7.5" r="2.6" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M9.2 18.5C9.2 15.6 11.3 13.5 14 13.5C16.7 13.5 18.8 15.6 18.8 18.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="7.5" cy="9.5" r="1.9" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M4.2 18.5C4.2 16.4 5.7 14.8 7.6 14.8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="20.5" cy="9.5" r="1.9" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M23.8 18.5C23.8 16.4 22.3 14.8 20.4 14.8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "founder":
      return (
        <svg viewBox="0 0 28 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M14 18.5C14 12.2 17.4 6.8 22.5 4.8C22 10.8 18.6 16.2 14 18.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 18.5C14 12.2 10.6 6.8 5.5 4.8C6 10.8 9.4 16.2 14 18.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M14 18.5V8.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
  }
}

export function SanctuarySection() {
  const cardsRowRef = useMobileAutoScroll<HTMLDivElement>(768, 3800);

  return (
    <section
      id="sanctuary"
      className={styles.section}
      aria-labelledby="sanctuary-heading"
    >
      <div className={styles.inner}>
        {/* Left Content Area */}
        <div className={styles.copyColumn}>
          <div className={styles.eyebrowRow}>
            <p className={styles.eyebrow}>{SANCTUARY_SECTION_CONTENT.eyebrow}</p>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>

          <h2 id="sanctuary-heading" className={styles.heading}>
            {SANCTUARY_SECTION_CONTENT.heading}
          </h2>

          <p className={styles.subtitle}>{SANCTUARY_SECTION_CONTENT.subtitle}</p>

          <div className={styles.welcomeNote}>
            <p className={styles.welcomeTitle}>{SANCTUARY_SECTION_CONTENT.welcomeTitle}</p>
            <p className={styles.description}>{SANCTUARY_SECTION_CONTENT.description}</p>
          </div>

          <div className={styles.actions}>
            <Link href={SANCTUARY_SECTION_CONTENT.cta.href} className={styles.cta}>
              <span>{SANCTUARY_SECTION_CONTENT.cta.label}</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </div>

        {/* Right Visual Area — Three Overlapping Liquid Glass Arched Cards */}
        <div className={styles.visualColumn}>
          <div className={styles.cardsStage}>
            {/* Subtle fine golden circular arc behind cards */}
            <div className={styles.goldenArc} aria-hidden="true" />

            {/* Top lotus motif above the central card */}
            <div className={styles.topLotusMotif} aria-hidden="true">
              <SanctuaryCardIcon kind="vision" />
            </div>

            <div ref={cardsRowRef} className={styles.cardsRow}>
              {SANCTUARY_SECTION_CONTENT.cards.map((card) => (
                <Link
                  key={card.id}
                  href={card.href}
                  className={`${styles.card} ${
                    card.featured ? styles.cardFeatured : styles.cardSide
                  } ${styles[`card_${card.id}`]}`}
                >
                  <div className={styles.cardImageWrap}>
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 767px) 78vw, (max-width: 1023px) 30vw, 220px"
                      className={styles.cardImage}
                      style={{ objectPosition: card.objectPosition ?? "center center" }}
                    />
                  </div>

                  <div className={styles.glassPanel}>
                    <span className={styles.cardIcon}>
                      <SanctuaryCardIcon kind={card.id} />
                    </span>

                    <h3 className={styles.cardTitle}>{card.title}</h3>
                    <p className={styles.cardDesc}>{card.description}</p>

                    <span className={styles.cardArrowBtn} aria-hidden="true">
                      →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
