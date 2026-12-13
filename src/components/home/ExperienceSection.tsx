"use client";

import { useEffect, useState } from "react";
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

function DharmaDivider() {
  return (
    <div className={styles.verseDivider} aria-hidden="true">
      <span className={styles.dividerRule} />
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={styles.dharmaWheelSvg}
      >
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="12" cy="12" r="2.1" stroke="currentColor" strokeWidth="1.05" />
        <path
          d="M12 2.5V9.9M12 14.1V21.5M2.5 12H9.9M14.1 12H21.5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M5.3 5.3L10.5 10.5M13.5 13.5L18.7 18.7M18.7 5.3L13.5 10.5M10.5 13.5L5.3 18.7"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
      <span className={styles.dividerRule} />
    </div>
  );
}

export function ExperienceSection() {
  const cardsRef = useMobileAutoScroll<HTMLDivElement>(640, 3600);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const { verse } = EXPERIENCE_SECTION_CONTENT;

  return (
    <section
      id="the-experience"
      className={styles.section}
      aria-label="Sacred Pali Verse & Experience"
    >
      <div className={styles.inner}>
        {/* Centered Editorial Devanagari Shlok Block */}
        <div className={styles.verseContainer}>
          <div className={styles.verseSurface}>
            <DharmaDivider />

            <blockquote className={styles.shlokQuote} lang="sa">
              <span>{verse.line1}</span>
              <br />
              <span>{verse.line2}</span>
            </blockquote>

            <DharmaDivider />

            <div className={styles.actions}>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className={styles.cta}
              >
                <span>{verse.buttonLabel}</span>
                <span className={styles.ctaArrow} aria-hidden="true">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>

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

      {/* Verse Meaning & Pronunciation Modal */}
      {modalOpen && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="verse-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false);
          }}
        >
          <div className={styles.modalPanel}>
            <div className={styles.modalHeader}>
              <h2 id="verse-modal-title" className={styles.modalTitle} lang="hi">
                देवनागरी में (In Devanagari)
              </h2>
              <button
                type="button"
                className={styles.modalClose}
                aria-label="Close verse explanation"
                onClick={() => setModalOpen(false)}
              >
                ×
              </button>
            </div>

            <div className={styles.modalBody}>
              {/* Devanagari Verse */}
              <div className={styles.modalVerseBox} lang="sa">
                <p className={styles.modalVerseText}>
                  {verse.line1}
                  <br />
                  {verse.line2}
                </p>
              </div>

              {/* Simple Hindi Meaning & Central Teaching */}
              <div className={styles.modalSection}>
                <h3 className={styles.modalSectionHeading} lang="hi">
                  सरल अर्थ एवं केंद्रीय शिक्षा (Meaning &amp; Central Teaching)
                </h3>
                <p className={styles.modalHindiMeaning} lang="hi">
                  {verse.hindiMeaning}
                </p>
                <p className={styles.modalTeaching}>{verse.centralTeaching}</p>
              </div>

              {/* Easy Phonetic Guide */}
              <div className={styles.modalSection}>
                <h3 className={styles.modalSectionHeading} lang="hi">
                  सरल उच्चारण (Easy Phonetic Guide)
                </h3>
                <ul className={styles.phoneticList} lang="hi">
                  {verse.phoneticGuide.map((item) => (
                    <li key={item.term} className={styles.phoneticItem}>
                      <strong className={styles.phoneticTerm}>{item.term}</strong>{" "}
                      <span>{item.guide}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Tips for Pali Pronunciation */}
              <div className={styles.modalSection}>
                <h3 className={styles.modalSectionHeading} lang="hi">
                  मुख्य ध्यान देने योग्य बातें (Key Tips for Pali Pronunciation)
                </h3>
                <ol className={styles.tipsList} lang="hi">
                  {verse.paliTips.map((tip) => (
                    <li key={tip.title} className={styles.tipItem}>
                      <strong className={styles.tipTitle}>{tip.title}</strong>{" "}
                      <span>{tip.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
