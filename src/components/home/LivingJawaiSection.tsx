"use client";

import Image from "next/image";
import Link from "next/link";
import {
  LIVING_JAWAI_CONTENT,
  type LivingJawaiPillar,
} from "@/data/siteContent";
import { useMobileAutoScroll } from "@/hooks/useMobileAutoScroll";
import styles from "./LivingJawaiSection.module.css";

function PillarIcon({ kind }: { kind: LivingJawaiPillar["id"] }) {
  switch (kind) {
    case "wildlife":
      return (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M14 15.5C11.2 15.5 9.5 17.8 10 20.4C10.4 22.2 12 22.6 14 22C16 22.6 17.6 22.2 18 20.4C18.5 17.8 16.8 15.5 14 15.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="8.2" cy="13.2" r="1.7" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="11.6" cy="9.2" r="1.7" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="16.4" cy="9.2" r="1.7" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="19.8" cy="13.2" r="1.7" stroke="currentColor" strokeWidth="1.15" />
        </svg>
      );
    case "habitat":
      return (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14 23V9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path
            d="M14 13.5C14 9.2 17.2 6.2 21.5 6C21.2 10.2 18.2 13.5 14 13.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M14 16.5C14 12.6 10.8 9.8 6.8 9.5C7 13.4 10.2 16.5 14 16.5Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "community":
      return (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="14" cy="9.5" r="2.6" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M9.5 20.5C9.5 17.6 11.5 15.5 14 15.5C16.5 15.5 18.5 17.6 18.5 20.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="7.5" cy="11.5" r="1.9" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M4.5 20.5C4.5 18.4 5.9 16.8 7.8 16.8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="20.5" cy="11.5" r="1.9" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M23.5 20.5C23.5 18.4 22.1 16.8 20.2 16.8"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "travel":
      return (
        <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <ellipse cx="14" cy="20.5" rx="6.5" ry="2.3" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="14" cy="16" rx="4.8" ry="2" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="14" cy="12" rx="3.3" ry="1.7" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="14" cy="8.4" r="1.5" stroke="currentColor" strokeWidth="1.15" />
        </svg>
      );
  }
}

export function LivingJawaiSection() {
  const pillarsRef = useMobileAutoScroll<HTMLDivElement>(640, 3600);

  return (
    <section
      id="living-jawai"
      className={styles.section}
      aria-labelledby="living-jawai-heading"
    >
      <div className={styles.inner}>
        {/* Hero: Left Intro + Right Feathered Wildlife Photograph */}
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrowRow}>
              <p className={styles.eyebrow}>{LIVING_JAWAI_CONTENT.eyebrow}</p>
              <span className={styles.eyebrowRule} aria-hidden="true" />
            </div>

            <h2 id="living-jawai-heading" className={styles.heading}>
              {LIVING_JAWAI_CONTENT.heading}
            </h2>

            <p className={styles.subtitle}>{LIVING_JAWAI_CONTENT.subtitle}</p>

            <p className={styles.description}>
              {LIVING_JAWAI_CONTENT.description}
            </p>

            <div className={styles.actions}>
              <Link href={LIVING_JAWAI_CONTENT.cta.href} className={styles.cta}>
                <span>{LIVING_JAWAI_CONTENT.cta.label}</span>
                <span className={styles.ctaArrow} aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.wildlifeFrame}>
              <Image
                src={LIVING_JAWAI_CONTENT.heroImage.src}
                alt={LIVING_JAWAI_CONTENT.heroImage.alt}
                fill
                sizes="(max-width: 1023px) 94vw, 54vw"
                className={styles.wildlifeImage}
              />
            </div>
          </div>
        </div>

        {/* Our Pillars — Four Liquid Glass Panels */}
        <div className={styles.pillarsBlock}>
          <div className={styles.eyebrowRow}>
            <p className={styles.eyebrow}>{LIVING_JAWAI_CONTENT.pillarsEyebrow}</p>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>

          <div ref={pillarsRef} className={styles.pillarsGrid}>
            {LIVING_JAWAI_CONTENT.pillars.map((pillar) => (
              <Link key={pillar.id} href={pillar.href} className={styles.pillarCard}>
                <span className={styles.pillarIcon}>
                  <PillarIcon kind={pillar.id} />
                </span>
                <span className={styles.pillarDivider} aria-hidden="true" />
                <div className={styles.pillarText}>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarDesc}>{pillar.description}</p>
                </div>
                <span className={styles.pillarArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* From the Journal — Featured Story + Three Compact Entries */}
        <div className={styles.journalBlock}>
          <div className={styles.eyebrowRow}>
            <p className={styles.eyebrow}>{LIVING_JAWAI_CONTENT.journalEyebrow}</p>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>

          <div className={styles.journalGrid}>
            {/* Left Featured Article */}
            <Link
              href={LIVING_JAWAI_CONTENT.featuredArticle.href}
              className={styles.featuredCard}
            >
              <div className={styles.featuredImageWrap}>
                <Image
                  src={LIVING_JAWAI_CONTENT.featuredArticle.imageSrc}
                  alt={LIVING_JAWAI_CONTENT.featuredArticle.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 94vw, 56vw"
                  className={styles.featuredImage}
                />
              </div>

              <div className={styles.featuredGlass}>
                <span className={styles.journalCategory}>
                  {LIVING_JAWAI_CONTENT.featuredArticle.category}
                </span>
                <h3 className={styles.featuredTitle}>
                  {LIVING_JAWAI_CONTENT.featuredArticle.title}
                </h3>
                <p className={styles.featuredDesc}>
                  {LIVING_JAWAI_CONTENT.featuredArticle.description}
                </p>
                <span className={styles.featuredCta}>
                  <span>{LIVING_JAWAI_CONTENT.featuredArticle.ctaLabel}</span>
                  <span className={styles.featuredCtaArrow} aria-hidden="true">
                    ↗
                  </span>
                </span>
              </div>
            </Link>

            {/* Right Secondary Article Rows */}
            <div className={styles.secondaryList}>
              {LIVING_JAWAI_CONTENT.secondaryArticles.map((article) => (
                <Link
                  key={article.title}
                  href={article.href}
                  className={styles.secondaryRow}
                >
                  <div className={styles.secondaryThumbWrap}>
                    <Image
                      src={article.imageSrc}
                      alt={article.imageAlt}
                      fill
                      sizes="112px"
                      className={styles.secondaryThumb}
                      style={{
                        objectPosition: article.objectPosition ?? "center center",
                      }}
                    />
                  </div>

                  <div className={styles.secondaryText}>
                    <span className={styles.journalCategory}>{article.category}</span>
                    <h4 className={styles.secondaryTitle}>{article.title}</h4>
                  </div>

                  <span className={styles.secondaryArrow} aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
