import Image from "next/image";
import styles from "./PastelWatercolorCanvas.module.css";

/**
 * Bright, airy watercolor paper canvas in Ivory (#FDFBF7) with luminous
 * Desert Rose, Lavender, Aqua Mist, and sunlit Gold washes at the edges.
 */
export function PastelWatercolorCanvas() {
  return (
    <div className={styles.canvasRoot} aria-hidden="true">
      <Image
        src="/images/artwork/paper-texture.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className={styles.paperBase}
      />

      <svg
        className={styles.pigmentSvg}
        viewBox="0 0 1600 1000"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="wc-luminous" x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014"
              numOctaves="3"
              seed="11"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="58"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feGaussianBlur in="displaced" stdDeviation="46" />
          </filter>
        </defs>

        <g filter="url(#wc-luminous)">
          {/* Top-left: Warm Sunlit Gold & Desert Rose */}
          <path
            d="M-60 -40 C170 -50 340 50 290 195 C240 320 40 340 -80 245 Z"
            fill="#F8E4AF"
            fillOpacity="0.68"
          />
          <path
            d="M110 -35 C280 -25 410 65 350 180 C295 265 135 230 85 115 Z"
            fill="#F4C6C0"
            fillOpacity="0.56"
          />

          {/* Top-right: Luminous Lavender, Desert Rose & Aqua Mist */}
          <path
            d="M1210 -50 C1420 -60 1660 20 1650 225 C1640 370 1390 385 1260 270 C1160 190 1120 40 1210 -50 Z"
            fill="#DED3F2"
            fillOpacity="0.66"
          />
          <path
            d="M1070 -40 C1230 -40 1345 55 1300 170 C1260 265 1090 235 1030 125 Z"
            fill="#C2E3DE"
            fillOpacity="0.58"
          />
          <path
            d="M1340 60 C1500 30 1650 110 1620 250 C1580 340 1390 330 1330 210 Z"
            fill="#F2C4BE"
            fillOpacity="0.46"
          />

          {/* Mid-left: Desert Rose whisper */}
          <path
            d="M-80 390 C85 350 215 430 195 560 C175 670 10 700 -90 610 Z"
            fill="#F4C6C0"
            fillOpacity="0.48"
          />

          {/* Mid-right: Aqua Mist whisper */}
          <path
            d="M1420 380 C1565 340 1670 435 1650 580 C1630 700 1440 710 1370 590 Z"
            fill="#C2E3DE"
            fillOpacity="0.54"
          />

          {/* Bottom-left: Desert Rose & Soft Lavender */}
          <path
            d="M-70 720 C125 690 295 770 275 920 C255 1040 40 1060 -80 980 Z"
            fill="#F2C4BE"
            fillOpacity="0.58"
          />
          <path
            d="M180 820 C340 790 460 880 420 1010 C370 1090 190 1060 140 940 Z"
            fill="#DED3F2"
            fillOpacity="0.46"
          />

          {/* Bottom-right: Aqua Mist & Muted Sage */}
          <path
            d="M1230 760 C1420 710 1645 780 1650 940 C1660 1070 1390 1080 1250 990 C1150 920 1140 810 1230 760 Z"
            fill="#C2E3DE"
            fillOpacity="0.62"
          />
          <path
            d="M1060 840 C1210 810 1330 890 1290 1020 C1240 1090 1050 1070 1010 950 Z"
            fill="#CFE0C3"
            fillOpacity="0.48"
          />
        </g>
      </svg>

      <div className={styles.centerLumen} />
    </div>
  );
}
