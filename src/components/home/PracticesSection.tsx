"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRACTICES_SECTION_CONTENT, type PracticeEntry } from "@/data/siteContent";
import styles from "./PracticesSection.module.css";

const PATH_ORGANIC_CLIP =
  "M 0.34 0.14 C 0.44 0.04, 0.58 0.01, 0.74 0.04 C 0.90 0.08, 0.98 0.24, 0.98 0.44 C 0.98 0.64, 0.91 0.80, 0.78 0.90 C 0.64 0.98, 0.46 0.97, 0.32 0.91 C 0.16 0.84, 0.04 0.70, 0.03 0.52 C 0.02 0.36, 0.12 0.28, 0.24 0.21 C 0.29 0.18, 0.31 0.16, 0.34 0.14 Z";

const PATH_CONTOUR_PATH =
  "M 34 14 C 44 4, 58 1, 74 4 C 90 8, 98 24, 98 44 C 98 64, 91 80, 78 90 C 64 98, 46 97, 32 91 C 16 84, 4 70, 3 52 C 2 36, 12 28, 24 21 C 29 18, 31 16, 34 14 Z";

function PathPracticeIcon({ kind }: { kind: PracticeEntry["id"] }) {
  switch (kind) {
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
            d="M14 15.5C10.2 13.8 8 10.6 8.4 7C11.2 8.5 13 11.5 14 15.5Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M14 15.5C17.8 13.8 20 10.6 19.6 7C16.8 8.5 15 11.5 14 15.5Z"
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
    case "chanting":
      return (
        <svg viewBox="0 0 28 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Sacred mala / prayer beads */}
          <circle cx="14" cy="6.2" r="1.4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="18.6" cy="7.6" r="1.4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="21.4" cy="11.4" r="1.4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="20.6" cy="16" r="1.4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="17.2" cy="19.2" r="1.4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="10.8" cy="19.2" r="1.4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="7.4" cy="16" r="1.4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="6.6" cy="11.4" r="1.4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="9.4" cy="7.6" r="1.4" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="14" cy="21" r="1.9" stroke="currentColor" strokeWidth="1.15" />
          <path d="M14 22.9V25" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case "sanatana":
      return (
        <svg viewBox="0 0 28 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Minimal Trishula */}
          <path d="M14 4V22" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          <path
            d="M8.5 7.5C8.5 11.8 10.8 14 14 14C17.2 14 19.5 11.8 19.5 7.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M8.5 7.5L7.3 9.2M19.5 7.5L20.7 9.2"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path d="M12 18.2H16" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );
    case "yoga":
      return (
        <svg viewBox="0 0 28 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="14" cy="6.5" r="2.2" stroke="currentColor" strokeWidth="1.2" />
          <path d="M14 9.5V15.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path
            d="M9.8 12.8C11.6 11 16.4 11 18.2 12.8"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M7 19.5C9 16.2 19 16.2 21 19.5H7Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "nature":
      return (
        <svg viewBox="0 0 28 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14 21V9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path
            d="M14 13.5C14 9 17.2 5.8 21.5 5.5C21.2 9.8 18.2 13.5 14 13.5Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M14 16C14 12.2 10.8 9.2 7 9C7.2 12.8 10.2 16 14 16Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path d="M8.5 21.2H19.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
  }
}

export function PracticesSection() {
  const [activeId, setActiveId] = useState<PracticeEntry["id"]>("meditation");
  const activePractice =
    PRACTICES_SECTION_CONTENT.practices.find((p) => p.id === activeId) ??
    PRACTICES_SECTION_CONTENT.practices[0];

  return (
    <section
      id="practices"
      className={styles.section}
      aria-labelledby="path-heading"
    >
      <svg width="0" height="0" className={styles.clipDefs} aria-hidden="true">
        <defs>
          <clipPath id="path-organic-clip" clipPathUnits="objectBoundingBox">
            <path d={PATH_ORGANIC_CLIP} />
          </clipPath>
        </defs>
      </svg>

      <div className={styles.inner}>
        {/* Top Editorial Introduction */}
        <header className={styles.introHeader}>
          <div className={styles.eyebrowRow}>
            <p className={styles.eyebrow}>{PRACTICES_SECTION_CONTENT.eyebrow}</p>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>

          <h2 id="path-heading" className={styles.heading}>
            {PRACTICES_SECTION_CONTENT.heading}
          </h2>

          <p className={styles.intro}>{PRACTICES_SECTION_CONTENT.intro}</p>
        </header>

        {/* Two-Column Main Composition */}
        <div className={styles.mainGrid}>
          {/* Left: Five Horizontal Liquid Glass Practice Rows */}
          <div className={styles.rowsColumn} role="list" aria-label="Practices at Tara Aranya">
            {PRACTICES_SECTION_CONTENT.practices.map((item) => {
              const isActive = item.id === activeId;
              return (
                <div
                  key={item.id}
                  role="listitem"
                  className={`${styles.practiceRow} ${
                    isActive ? styles.practiceRowActive : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isActive}
                    className={styles.rowSelectBtn}
                  >
                    <span className={styles.iconCapsule} aria-hidden="true">
                      <span className={styles.iconInner}>
                        <PathPracticeIcon kind={item.id} />
                      </span>
                    </span>

                    <span className={styles.rowText}>
                      <span className={styles.rowTitle}>{item.title}</span>
                      <span className={styles.rowDesc}>{item.description}</span>
                    </span>
                  </button>

                  <Link
                    href={item.href}
                    className={styles.rowArrowLink}
                    aria-label={`Explore ${item.title}`}
                  >
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right: Large Immersive Organic Photograph */}
          <div className={styles.photoColumn}>
            <div className={styles.organicPhotoWrap}>
              <svg
                className={styles.contourSvg}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d={PATH_CONTOUR_PATH}
                  fill="none"
                  stroke="#A98A4C"
                  strokeOpacity="0.52"
                  strokeWidth="1.1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              <div className={styles.photoFrame}>
                <Image
                  key={activePractice.id}
                  src={activePractice.imageSrc}
                  alt={activePractice.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 94vw, 48vw"
                  className={styles.photo}
                  style={{
                    objectPosition: activePractice.objectPosition ?? "center center",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wide Liquid Glass Retreat Invitation Panel */}
        <div className={styles.retreatPanel}>
          <div className={styles.retreatLeft}>
            <span className={styles.retreatLotus} aria-hidden="true">
              <PathPracticeIcon kind="meditation" />
            </span>
            <span className={styles.retreatDivider} aria-hidden="true" />
            <div className={styles.retreatText}>
              <h3 className={styles.retreatHeading}>
                {PRACTICES_SECTION_CONTENT.retreatPanel.heading}
              </h3>
              <p className={styles.retreatDesc}>
                {PRACTICES_SECTION_CONTENT.retreatPanel.description}
              </p>
            </div>
          </div>

          <Link
            href={PRACTICES_SECTION_CONTENT.retreatPanel.ctaHref}
            className={styles.retreatCta}
          >
            <span>{PRACTICES_SECTION_CONTENT.retreatPanel.ctaLabel}</span>
            <span className={styles.retreatCtaArrow} aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
