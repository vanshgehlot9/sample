import Image from "next/image";
import Link from "next/link";
import { HERO_CONTENT } from "@/data/siteContent";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Tara Aranya Sanctuary">
      {/* Panoramic Jawai Meditation Landscape */}
      <div className={styles.backdropWrap} aria-hidden="true">
        <Image
          src="/hero/tara_aranya_hero_ultra_sharp_3840x1200.jpg"
          alt="Meditating practitioner seated on weathered granite rock overlooking the hills and wilderness of Jawai, Rajasthan"
          fill
          priority
          quality={95}
          sizes="100vw"
          className={styles.backdropImage}
        />
        <div className={styles.mobileScrim} />
      </div>

      {/* Centered Editorial Content */}
      <div className={styles.heroInner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>{HERO_CONTENT.eyebrow}</p>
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
    </section>
  );
}
