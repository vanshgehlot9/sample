import Image from "next/image";
import { WELCOME_CONTENT } from "@/data/siteContent";
import styles from "./WelcomeSection.module.css";

export function WelcomeSection() {
  return (
    <section
      id="welcome"
      className={styles.section}
      aria-labelledby="welcome-heading"
    >
      <div className={styles.inner}>
        <div className={styles.copyColumn}>
          <div className={styles.eyebrowRow}>
            <span className={styles.eyebrowRule} aria-hidden="true" />
            <p className={styles.eyebrow}>{WELCOME_CONTENT.eyebrow}</p>
          </div>

          <h2 id="welcome-heading" className={styles.heading}>
            {WELCOME_CONTENT.heading}
          </h2>

          <p className={styles.description}>{WELCOME_CONTENT.description}</p>

          <span className={styles.bottomRule} aria-hidden="true" />
        </div>

        <figure className={styles.mediaColumn}>
          <div className={styles.imageFrame}>
            <Image
              src="/images/welcome-sanctuary.webp"
              alt="Sandstone Buddhist meditation sanctuary and open courtyard nestled beneath weathered granite boulder hills in Jawai, Rajasthan"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              className={styles.image}
            />
          </div>
          <figcaption className={styles.caption}>
            Sanctuary courtyard &amp; granite ridge · Jawai, Rajasthan
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
