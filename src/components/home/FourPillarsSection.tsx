import Link from "next/link";
import { FOUR_PILLARS_CONTENT } from "@/data/siteContent";
import { PillarArtwork } from "./PillarArtworks";
import styles from "./FourPillarsSection.module.css";

function LotusOrnament() {
  return (
    <svg
      width="32"
      height="22"
      viewBox="0 0 32 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={styles.lotusIcon}
    >
      <path
        d="M16 3C18.4 7.2 18.4 12.2 16 16C13.6 12.2 13.6 7.2 16 3Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M16 16C11.8 14.2 9.4 10.6 9.8 6.4C12.8 8.1 15 11.4 16 16Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M16 16C20.2 14.2 22.6 10.6 22.2 6.4C19.2 8.1 17 11.4 16 16Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M16 16.5C10.5 16.2 6.2 14 4.5 10.6C8.2 10.4 12.2 12.4 16 16.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M16 16.5C21.5 16.2 25.8 14 27.5 10.6C23.8 10.4 19.8 12.4 16 16.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M9 18.8C13.2 19.6 18.8 19.6 23 18.8"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FourPillarsSection() {
  return (
    <section
      id="four-pillars"
      className={styles.section}
      aria-labelledby="four-pillars-heading"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <div className={styles.ornamentRow} aria-hidden="true">
            <span className={styles.ornamentRule} />
            <LotusOrnament />
            <span className={styles.ornamentRule} />
          </div>

          <h2 id="four-pillars-heading" className={styles.heading}>
            {FOUR_PILLARS_CONTENT.heading}
          </h2>

          <p className={styles.subtitle}>{FOUR_PILLARS_CONTENT.subtitle}</p>
        </header>

        <div className={styles.grid}>
          {FOUR_PILLARS_CONTENT.pillars.map((pillar) => (
            <Link key={pillar.title} href={pillar.href} className={styles.card}>
              <div className={styles.artworkWrap}>
                <div className={styles.artwork}>
                  <PillarArtwork kind={pillar.id} />
                </div>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{pillar.title}</h3>
                <p className={styles.cardSubtitle}>{pillar.subtitle}</p>
                <span className={styles.cardArrow} aria-hidden="true">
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
