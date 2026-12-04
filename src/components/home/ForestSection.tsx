import Image from "next/image";
import Link from "next/link";
import { FOREST_SECTION_CONTENT } from "@/data/siteContent";
import { ForestCommitmentIllustration } from "./ForestCommitmentIllustrations";
import styles from "./ForestSection.module.css";

const ORGANIC_CLIP_PATH =
  "M 0.44 0.03 C 0.54 0.03, 0.63 0.07, 0.74 0.09 C 0.86 0.11, 0.99 0.22, 0.99 0.41 C 0.99 0.59, 0.92 0.70, 0.76 0.75 C 0.63 0.79, 0.56 0.89, 0.46 0.97 C 0.36 1.01, 0.22 0.92, 0.14 0.83 C 0.09 0.77, 0.12 0.67, 0.09 0.58 C 0.04 0.46, 0.01 0.36, 0.07 0.26 C 0.13 0.18, 0.21 0.19, 0.27 0.11 C 0.32 0.04, 0.38 0.03, 0.44 0.03 Z";

const ORGANIC_CONTOUR_PATH =
  "M 44 3 C 54 3, 63 7, 74 9 C 86 11, 99 22, 99 41 C 99 59, 92 70, 76 75 C 63 79, 56 89, 46 97 C 36 101, 22 92, 14 83 C 9 77, 12 67, 9 58 C 4 46, 1 36, 7 26 C 13 18, 21 19, 27 11 C 32 4, 38 3, 44 3 Z";

function LeafDividerIcon() {
  return (
    <svg
      width="24"
      height="18"
      viewBox="0 0 24 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={styles.ornamentIcon}
    >
      <path
        d="M12 15C12 9.5 15.2 4.6 20 3C19.6 8.6 16.4 13.4 12 15Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M12 15C12 9.5 8.8 4.6 4 3C4.4 8.6 7.6 13.4 12 15Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path d="M12 15V7" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function ForestSection() {
  return (
    <section
      id="the-forest"
      className={styles.section}
      aria-labelledby="forest-heading"
    >
      {/* Hidden SVG clipPath definition for the multi-lobed organic silhouette */}
      <svg width="0" height="0" className={styles.clipDefs} aria-hidden="true">
        <defs>
          <clipPath id="forest-organic-clip" clipPathUnits="objectBoundingBox">
            <path d={ORGANIC_CLIP_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className={styles.inner}>
        <div className={styles.copyColumn}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <LeafDividerIcon />
            <p className={styles.eyebrow}>{FOREST_SECTION_CONTENT.eyebrow}</p>
          </div>

          <h2 id="forest-heading" className={styles.heading}>
            {FOREST_SECTION_CONTENT.headingPrefix}
            <span className={styles.headingItalic}>
              {FOREST_SECTION_CONTENT.headingItalic}
            </span>
          </h2>

          <p className={styles.description}>{FOREST_SECTION_CONTENT.description}</p>

          <ul className={styles.commitments} aria-label="Ecological commitments">
            {FOREST_SECTION_CONTENT.commitments.map((item, idx) => (
              <li
                key={item.id}
                className={`${styles.commitmentItem} ${
                  idx === FOREST_SECTION_CONTENT.commitments.length - 1
                    ? styles.commitmentLast
                    : ""
                }`}
              >
                <span className={styles.commitmentIllustration}>
                  <ForestCommitmentIllustration kind={item.id} />
                </span>
                <span className={styles.commitmentLabel}>{item.label}</span>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Link href={FOREST_SECTION_CONTENT.cta.href} className={styles.cta}>
              <span>{FOREST_SECTION_CONTENT.cta.label}</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>

        <div className={styles.visualColumn}>
          <div className={styles.organicFrameWrap}>
            {/* Offset olive-gold organic contour outline */}
            <svg
              className={styles.contourSvg}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d={ORGANIC_CONTOUR_PATH}
                fill="none"
                stroke="#8E965E"
                strokeOpacity="0.65"
                strokeWidth="1.15"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className={styles.imageFrame}>
              <Image
                src="/images/jawai-leopard.webp"
                alt="An Indian leopard resting peacefully on a weathered Jawai granite boulder amid native arid vegetation in warm sunlight"
                fill
                sizes="(max-width: 1023px) 100vw, 52vw"
                className={styles.image}
              />
            </div>

            {/* Subtle botanical branch accent framing the upper-right */}
            <svg
              className={styles.branchAccent}
              viewBox="0 0 180 140"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M168 12 C126 32 88 54 42 78"
                stroke="#6E6A4C"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
              <path
                d="M118 39 C112 22 122 10 134 8 C134 22 128 34 118 39 Z"
                fill="#B8C798"
                fillOpacity="0.72"
                stroke="#6E6A4C"
                strokeWidth="0.9"
              />
              <path
                d="M90 53 C76 42 72 28 82 22 C92 28 96 42 90 53 Z"
                fill="#C7D4A8"
                fillOpacity="0.72"
                stroke="#6E6A4C"
                strokeWidth="0.9"
              />
              <path
                d="M66 66 C56 76 58 90 70 94 C78 86 76 72 66 66 Z"
                fill="#B8C798"
                fillOpacity="0.72"
                stroke="#6E6A4C"
                strokeWidth="0.9"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
