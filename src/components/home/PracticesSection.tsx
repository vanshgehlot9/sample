import Image from "next/image";
import Link from "next/link";
import { PRACTICES_SECTION_CONTENT, type PracticeEntry } from "@/data/siteContent";
import styles from "./PracticesSection.module.css";

const PETAL_CLIP_PATHS: Record<PracticeEntry["id"], string> = {
  meditation:
    "M 0.08 0.22 C 0.16 0.04, 0.44 -0.02, 0.72 0.08 C 0.94 0.16, 1.02 0.42, 0.96 0.68 C 0.92 0.86, 0.78 0.96, 0.60 0.94 C 0.40 0.90, 0.22 0.84, 0.10 0.68 C -0.02 0.52, 0.00 0.36, 0.08 0.22 Z",
  chanting:
    "M 0.06 0.58 C 0.02 0.34, 0.16 0.16, 0.42 0.06 C 0.68 -0.04, 0.92 0.04, 0.98 0.26 C 1.02 0.46, 0.92 0.72, 0.68 0.86 C 0.46 0.98, 0.22 0.96, 0.10 0.82 C 0.02 0.72, 0.08 0.68, 0.06 0.58 Z",
  sanatana:
    "M 0.10 0.18 C 0.26 0.02, 0.54 0.04, 0.80 0.16 C 0.98 0.24, 1.02 0.48, 0.92 0.72 C 0.82 0.92, 0.56 1.00, 0.30 0.94 C 0.08 0.88, -0.02 0.66, 0.01 0.42 C 0.03 0.28, 0.05 0.22, 0.10 0.18 Z",
  yoga:
    "M 0.04 0.36 C 0.14 0.16, 0.42 0.14, 0.68 0.06 C 0.88 0.00, 1.00 0.16, 0.99 0.44 C 0.98 0.70, 0.84 0.92, 0.58 0.96 C 0.32 1.00, 0.10 0.86, 0.03 0.64 C -0.02 0.48, 0.00 0.44, 0.04 0.36 Z",
  nature:
    "M 0.06 0.46 C 0.14 0.22, 0.36 0.04, 0.58 0.04 C 0.80 0.04, 0.96 0.22, 0.99 0.46 C 1.02 0.68, 0.88 0.92, 0.62 0.97 C 0.36 1.02, 0.12 0.90, 0.03 0.68 C 0.00 0.58, 0.02 0.54, 0.06 0.46 Z",
};

function PracticeIcon({ kind }: { kind: PracticeEntry["id"] }) {
  switch (kind) {
    case "meditation":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14 4C16.2 7.8 16.2 12.2 14 15.5C11.8 12.2 11.8 7.8 14 4Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M14 15.5C10.2 13.8 8 10.6 8.4 7C11.2 8.5 13 11.5 14 15.5Z" stroke="currentColor" strokeWidth="1.15" />
          <path d="M14 15.5C17.8 13.8 20 10.6 19.6 7C16.8 8.5 15 11.5 14 15.5Z" stroke="currentColor" strokeWidth="1.15" />
          <path d="M7.5 18.5C11.5 19.5 16.5 19.5 20.5 18.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );
    case "chanting":
      return (
        <svg viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="13" cy="13" r="7.5" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="13" cy="13" r="2.2" stroke="currentColor" strokeWidth="1.15" />
          <path d="M13 3.5V10.8M13 15.2V22.5M3.5 13H10.8M15.2 13H22.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M6.3 6.3L11.4 11.4M14.6 14.6L19.7 19.7M19.7 6.3L14.6 11.4M11.4 14.6L6.3 19.7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
    case "sanatana":
      return (
        <svg viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M13 4.5C14.8 7 15.5 9.2 14.6 11.2C13.8 12.8 11.6 12.8 11.2 11C10.8 9.2 12 7.2 13 4.5Z" stroke="currentColor" strokeWidth="1.15" />
          <path d="M8.5 15.5H17.5C17.5 18.5 15.5 20.5 13 20.5C10.5 20.5 8.5 18.5 8.5 15.5Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M7 22H19" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );
    case "yoga":
      return (
        <svg viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="13" cy="6.5" r="2.3" stroke="currentColor" strokeWidth="1.2" />
          <path d="M13 9.5V15.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M9.5 12.5C11 11 15 11 16.5 12.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M6.5 19.5C8.5 16.5 17.5 16.5 19.5 19.5H6.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case "nature":
      return (
        <svg viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M13 21V9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M13 13C13 8.8 16.2 5.8 20.5 5.5C20.2 9.8 17.2 13 13 13Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M13 15.5C13 11.8 9.8 9 6 8.8C6.2 12.6 9.2 15.5 13 15.5Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M8 21.2H18" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
  }
}

export function PracticesSection() {
  return (
    <section
      id="practices"
      className={styles.section}
      aria-labelledby="practices-heading"
    >
      {/* SVG organic petal clipPaths */}
      <svg width="0" height="0" className={styles.clipDefs} aria-hidden="true">
        <defs>
          {(Object.keys(PETAL_CLIP_PATHS) as PracticeEntry["id"][]).map((id) => (
            <clipPath key={id} id={`petal-clip-${id}`} clipPathUnits="objectBoundingBox">
              <path d={PETAL_CLIP_PATHS[id]} />
            </clipPath>
          ))}
        </defs>
      </svg>

      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <PracticeIcon kind="meditation" />
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>
          <p className={styles.eyebrow}>{PRACTICES_SECTION_CONTENT.eyebrow}</p>

          <h2 id="practices-heading" className={styles.heading}>
            {PRACTICES_SECTION_CONTENT.headingLine1}{" "}
            <span className={styles.headingItalic}>
              {PRACTICES_SECTION_CONTENT.headingLine2}
            </span>
          </h2>

          <p className={styles.intro}>{PRACTICES_SECTION_CONTENT.intro}</p>
        </header>

        {/* Desktop 5-Petal Radial Lotus Composition */}
        <div className={styles.petalStage}>
          {/* Central Sanctuary Emblem */}
          <div className={styles.centerMedallion} aria-hidden="true">
            <div className={styles.medallionInner}>
              <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="32" cy="32" r="28" stroke="#A98A4C" strokeWidth="0.8" strokeOpacity="0.5" />
                <path d="M32 14C36 22 36 31 32 38C28 31 28 22 32 14Z" fill="#EFE4CE" stroke="#7A7253" strokeWidth="1" />
                <path d="M32 38C24 34 20 27 21 20C27 23 30 30 32 38Z" fill="#E6D8BE" stroke="#7A7253" strokeWidth="1" />
                <path d="M32 38C40 34 44 27 43 20C37 23 34 30 32 38Z" fill="#E6D8BE" stroke="#7A7253" strokeWidth="1" />
                <path d="M18 44C26 42 38 42 46 44" stroke="#8C845D" strokeWidth="1" strokeLinecap="round" />
              </svg>
              <span className={styles.medallionLabel}>TARA ARANYA</span>
            </div>
          </div>

          {PRACTICES_SECTION_CONTENT.practices.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`${styles.petalNode} ${styles[`petal_${item.id}`]}`}
            >
              <div
                className={styles.petalPhotoWrap}
                style={{ clipPath: `url(#petal-clip-${item.id})` }}
              >
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 92vw, 28vw"
                  className={styles.petalPhoto}
                  style={{ objectPosition: item.objectPosition ?? "center center" }}
                />
              </div>

              <div className={styles.petalInfo}>
                <span className={styles.connectorLine} aria-hidden="true" />
                <span className={styles.petalIcon}>
                  <PracticeIcon kind={item.id} />
                </span>
                <h3 className={styles.petalTitle}>{item.title}</h3>
                <p className={styles.petalDesc}>{item.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.actions}>
          <Link href={PRACTICES_SECTION_CONTENT.cta.href} className={styles.cta}>
            <span>{PRACTICES_SECTION_CONTENT.cta.label}</span>
            <span className={styles.ctaArrow} aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
