import Image from "next/image";
import Link from "next/link";
import { HERO_CONTENT } from "@/data/siteContent";
import styles from "./HeroSection.module.css";

function LotusMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 22"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 3.2C15.5 7.4 14.5 11.4 18 15.6C21.5 11.4 20.5 7.4 18 3.2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M18 15.6C13.6 13.5 10.6 9.8 10.8 5.8C13.9 7.2 16.3 10.8 18 15.6Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M18 15.6C22.4 13.5 25.4 9.8 25.2 5.8C22.1 7.2 19.7 10.8 18 15.6Z"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.2C11.8 15.8 6.8 13.2 4.8 9.8C8.8 10 13.4 12.2 18 16.2Z"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      <path
        d="M18 16.2C24.2 15.8 29.2 13.2 31.2 9.8C27.2 10 22.6 12.2 18 16.2Z"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 19H27.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Tara Aranya Sanctuary">
      {/* Mobile Full-Bleed Native Portrait Backdrop */}
      <div className={styles.mobileBackdropWrap} aria-hidden="true">
        <Image
          src="/hero/IMG_1573.JPG.jpeg"
          alt=""
          fill
          priority
          quality={92}
          sizes="100vw"
          className={styles.mobileBackdropImage}
        />
        <div className={styles.mobileSkyScrim} />
      </div>

      <div className={styles.heroInner}>
        {/* Editorial Text Column */}
        <div className={styles.content}>
          <p className={styles.eyebrow}>{HERO_CONTENT.eyebrow}</p>

          <h1 className={styles.heading}>{HERO_CONTENT.heading}</h1>

          <div className={styles.ornamentRow} aria-hidden="true">
            <span className={styles.ornamentLine} />
            <LotusMark className={styles.ornamentLotus} />
            <span className={styles.ornamentLine} />
          </div>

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

        {/* Tablet & Desktop Layered Sanctuary Gallery */}
        <div className={styles.desktopMediaCol}>
          <div className={styles.galleryStage}>
            <div className={styles.haloRing} aria-hidden="true" />

            <div className={styles.sketchHorizon} aria-hidden="true">
              <Image
                src="/images/jawai-sketch.png"
                alt=""
                width={1376}
                height={768}
                className={styles.sketchImage}
              />
            </div>

            {/* Wide Aravalli Granite Horizon Frame (Back-Right) */}
            <div className={styles.panoramaFrame}>
              <Image
                src="/images/jawai-panoramic.webp"
                alt="Golden sunlight across the granite hills and wilderness of Jawai, Rajasthan"
                fill
                priority
                quality={90}
                sizes="(max-width: 1023px) 44vw, 540px"
                className={styles.panoramaImage}
              />
              <div className={styles.frameTint} aria-hidden="true" />
            </div>

            {/* Authentic Meditating Practitioner Portrait Arch (Front-Left) */}
            <div className={styles.portraitFrame}>
              <Image
                src="/hero/IMG_1573.JPG.jpeg"
                alt="Practitioner meditating in a weathered Jawai granite boulder overlooking the Aravalli hills"
                fill
                priority
                quality={92}
                sizes="(max-width: 1023px) 32vw, 390px"
                className={styles.portraitImage}
              />
              <div className={styles.portraitScrim} aria-hidden="true" />
            </div>

            {/* Floating Liquid Glass Sanctuary Caption Pill */}
            <div className={styles.glassCaption}>
              <span className={styles.captionIcon}>
                <LotusMark className={styles.captionLotus} />
              </span>
              <span className={styles.captionDivider} aria-hidden="true" />
              <div className={styles.captionTextGroup}>
                <p className={styles.captionTitle}>
                  Stillness among the granite hills
                </p>
                <p className={styles.captionSub}>Jawai · Rajasthan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
