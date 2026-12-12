import Image from "next/image";
import Link from "next/link";
import { PLAN_VISIT_CONTENT, type PlanVisitLinkItem } from "@/data/siteContent";
import styles from "./PlanVisitSection.module.css";

function PlanVisitIcon({ kind }: { kind: PlanVisitLinkItem["id"] }) {
  switch (kind) {
    case "retreat":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14 4C16.2 7.8 16.2 12.2 14 15.5C11.8 12.2 11.8 7.8 14 4Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M14 15.5C10.2 13.8 8 10.6 8.4 6.8C11.2 8.4 13 11.4 14 15.5Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M14 15.5C17.8 13.8 20 10.6 19.6 6.8C16.8 8.4 15 11.4 14 15.5Z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
          <path d="M7 18.5C11.2 19.5 16.8 19.5 21 18.5" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );
    case "support":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Hand holding a small growing plant */}
          <path
            d="M4.5 17.5H12.5C14.2 17.5 15.8 16.9 17.4 15.8L22.5 12.8C23.3 12.4 23.8 13.4 23.1 14.1L17.8 19.2C16.8 20 15.4 20.5 14 20.5H4.5"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M14 13.5V7" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M14 9.5C14 6.5 16.8 4.4 20 4.2C19.8 7.2 17.2 9.5 14 9.5Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M14 10.5C14 7.8 11.4 5.8 8.4 5.6C8.6 8.4 11 10.5 14 10.5Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
        </svg>
      );
    case "location":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M14 3.5C10.9 3.5 8.5 5.9 8.5 9C8.5 12.8 14 17.5 14 17.5C14 17.5 19.5 12.8 19.5 9C19.5 5.9 17.1 3.5 14 3.5Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="9" r="1.9" stroke="currentColor" strokeWidth="1.15" />
          <path
            d="M4.5 20.2C8.5 18 11.5 19.8 14.5 18.8C17.8 17.6 20.8 18.6 23.5 20.2"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "contact":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M5 6.5C5 5.4 5.9 4.5 7 4.5H17C18.1 4.5 19 5.4 19 6.5V12.5C19 13.6 18.1 14.5 17 14.5H10.5L6.8 17.2V14.5H7C5.9 14.5 5 13.6 5 12.5V6.5Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path
            d="M19 9.5H21C22.1 9.5 23 10.4 23 11.5V16.5C23 17.6 22.1 18.5 21 18.5H20.5V20.5L17.5 18.5H12.5"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "guidelines":
      return (
        <svg viewBox="0 0 28 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M14 6.5C11.5 5 8 4.8 5 5.8V18.2C8 17.2 11.5 17.4 14 19C16.5 17.4 20 17.2 23 18.2V5.8C20 4.8 16.5 5 14 6.5Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
          <path d="M14 6.5V19" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
  }
}

export function PlanVisitSection() {
  return (
    <section
      id="plan-visit"
      className={styles.section}
      aria-labelledby="plan-visit-heading"
    >
      {/* Subtle existing botanical branch in upper-left */}
      <div className={styles.upperBranch} aria-hidden="true">
        <Image
          src="/images/artwork/botanical-left.webp"
          alt=""
          width={260}
          height={260}
          className={styles.branchImage}
        />
      </div>

      <div className={styles.inner}>
        {/* Left: Editorial Invitation */}
        <div className={styles.leftColumn}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <p className={styles.eyebrow}>{PLAN_VISIT_CONTENT.eyebrow}</p>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>

          <h2 id="plan-visit-heading" className={styles.heading}>
            {PLAN_VISIT_CONTENT.headingLine1}
            <br />
            {PLAN_VISIT_CONTENT.headingLine2}
          </h2>

          <p className={styles.description}>{PLAN_VISIT_CONTENT.description}</p>

          <div className={styles.actions}>
            <Link href={PLAN_VISIT_CONTENT.cta.href} className={styles.cta}>
              <span>{PLAN_VISIT_CONTENT.cta.label}</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          {/* Existing Jawai landscape artwork along lower-left */}
          <div className={styles.leftLandscape} aria-hidden="true">
            <Image
              src="/images/artwork/jawai-landscape.webp"
              alt=""
              width={640}
              height={260}
              className={styles.leftLandscapeImg}
            />
          </div>
        </div>

        {/* Center: Narrow Vertical Jawai Arch Window */}
        <div className={styles.centerColumn}>
          <div className={styles.archOuter}>
            <span className={styles.archLotus} aria-hidden="true">
              <PlanVisitIcon kind="retreat" />
            </span>
            <div className={styles.archFrame}>
              <Image
                src={PLAN_VISIT_CONTENT.archImage.src}
                alt={PLAN_VISIT_CONTENT.archImage.alt}
                fill
                sizes="(max-width: 1023px) 92vw, 240px"
                className={styles.archImage}
              />
            </div>
          </div>
        </div>

        {/* Right: Five Editorial Navigation Rows */}
        <nav className={styles.rightColumn} aria-label="Ways to connect with Tara Aranya">
          <ul className={styles.menuList}>
            {PLAN_VISIT_CONTENT.links.map((item) => (
              <li key={item.id} className={styles.menuRow}>
                <Link href={item.href} className={styles.menuLink}>
                  <span className={styles.iconGlass} aria-hidden="true">
                    <PlanVisitIcon kind={item.id} />
                  </span>

                  <span className={styles.rowTitle}>{item.title}</span>

                  <span className={styles.rowDivider} aria-hidden="true" />

                  <span className={styles.rowDesc}>{item.description}</span>

                  <span className={styles.rowArrow} aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
