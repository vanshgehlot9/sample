import Image from "next/image";
import Link from "next/link";
import { HERO_CONTENT } from "@/data/siteContent";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Tara Aranya Sanctuary">
      <div className={styles.heroInner}>
        <div className={styles.content}>
          <div className={styles.eyebrowRow}>
            <p className={styles.eyebrow}>{HERO_CONTENT.eyebrow}</p>
            <span className={styles.eyebrowRule} aria-hidden="true" />
          </div>

          <h1 className={styles.heading}>{HERO_CONTENT.heading}</h1>
          <p className={styles.description}>{HERO_CONTENT.supportingText}</p>

          <div className={styles.actions}>
            <Link href={HERO_CONTENT.primaryCta.href} className={styles.cta}>
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.illustrationWrap} aria-hidden="true">
        <Image
          src="/images/jawai-sketch.png"
          alt="Pen-and-ink illustration of Jawai granite boulder hills and native trees"
          width={1376}
          height={768}
          priority
          sizes="(max-width: 1023px) 100vw, 66vw"
          className={styles.illustration}
        />
      </div>
    </section>
  );
}
