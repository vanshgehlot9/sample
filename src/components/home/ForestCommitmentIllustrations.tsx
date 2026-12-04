import type { EcologicalCommitment } from "@/data/siteContent";

export function ForestCommitmentIllustration({ kind }: { kind: EcologicalCommitment["id"] }) {
  switch (kind) {
    case "planting":
      return (
        <svg viewBox="0 0 56 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Natural soil mound */}
          <path
            d="M10 41 C18 37.5 38 37.5 46 41"
            stroke="#8B7E62"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <path
            d="M15 43.5 C22 41.5 34 41.5 41 43.5"
            stroke="#A98A4C"
            strokeWidth="0.95"
            strokeOpacity="0.6"
            strokeLinecap="round"
          />
          {/* Branching native stems */}
          <path d="M28 39 C28 31 27.5 23 29 14" stroke="#6E7548" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M28 29 C23 25 18 22 14 20" stroke="#6E7548" strokeWidth="1.15" strokeLinecap="round" />
          <path d="M28.3 23 C33 19.5 38 17 42 15.5" stroke="#6E7548" strokeWidth="1.15" strokeLinecap="round" />

          {/* Layered sage/olive leaves */}
          <path
            d="M28.8 14 C25 9.5 26 4.5 30.5 3.5 C33.5 7 32.5 11.5 28.8 14 Z"
            fill="#C7D4A8"
            fillOpacity="0.72"
            stroke="#6E7548"
            strokeWidth="1.1"
          />
          <path
            d="M14 20 C11 16 12.5 11.5 17 11.5 C19.5 14.5 18.5 18.5 14 20 Z"
            fill="#B7C696"
            fillOpacity="0.72"
            stroke="#6E7548"
            strokeWidth="1.1"
          />
          <path
            d="M22 25.5 C18 25 15 27.5 16 31 C19.5 31.5 22.5 29 22 25.5 Z"
            fill="#C7D4A8"
            fillOpacity="0.65"
            stroke="#6E7548"
            strokeWidth="1.05"
          />
          <path
            d="M42 15.5 C44.5 11.5 42.5 7.5 38 8 C36 11 37.5 14.5 42 15.5 Z"
            fill="#B7C696"
            fillOpacity="0.72"
            stroke="#6E7548"
            strokeWidth="1.1"
          />
          <path
            d="M34 21 C38 20.5 41 23 39.5 26.5 C36.5 27 33.5 24.5 34 21 Z"
            fill="#C7D4A8"
            fillOpacity="0.65"
            stroke="#6E7548"
            strokeWidth="1.05"
          />
          {/* Subtle antique-gold bud */}
          <circle cx="29.5" cy="10.5" r="1.35" fill="#B59654" />
        </svg>
      );

    case "water":
      return (
        <svg viewBox="0 0 56 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Concentric water ripples */}
          <ellipse
            cx="28"
            cy="36"
            rx="18"
            ry="4.8"
            stroke="#8B966B"
            strokeWidth="1.05"
            strokeOpacity="0.58"
          />
          <ellipse
            cx="28"
            cy="35.5"
            rx="11.5"
            ry="3.1"
            stroke="#A98A4C"
            strokeWidth="1"
            strokeOpacity="0.72"
          />
          {/* Sculptural water droplet */}
          <path
            d="M28 6.5 C28 6.5 18.5 18.5 18.5 25.5 C18.5 30.7 22.75 34.8 28 34.8 C33.25 34.8 37.5 30.7 37.5 25.5 C37.5 18.5 28 6.5 28 6.5 Z"
            fill="#CEE0DB"
            fillOpacity="0.62"
            stroke="#6E7548"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Inner light reflection */}
          <path
            d="M24 21.5 C22.8 24 22.8 27 24.2 29.2"
            stroke="#FDFBF7"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="28" cy="26.5" r="1.5" fill="#B59654" fillOpacity="0.75" />
        </svg>
      );

    case "habitat":
      return (
        <svg viewBox="0 0 56 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Warm antique-gold sun disc */}
          <circle cx="38" cy="14" r="5.5" fill="#F2DCA8" fillOpacity="0.65" stroke="#B59654" strokeWidth="0.95" />
          {/* Layered Jawai granite boulder hills */}
          <path
            d="M8 38 C11 29 17 24 24 26 C28 21 35 21 39 27 C43 26 47 30 49 38 Z"
            fill="#D8CEBA"
            fillOpacity="0.72"
            stroke="#6E7548"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path d="M18 33 C22 30.5 27 31 31 34" stroke="#8B7E62" strokeWidth="0.95" strokeLinecap="round" />
          {/* Native tree beside the rocks */}
          <path d="M16 37 C16 31 15.5 25 14 20" stroke="#6E7548" strokeWidth="1.15" strokeLinecap="round" />
          <ellipse cx="14" cy="17.5" rx="6.5" ry="4" fill="#B7C696" fillOpacity="0.78" stroke="#6E7548" strokeWidth="1.05" />
          {/* Subtle grass tuft */}
          <path d="M41 38 L42.5 34 M43.5 38 L45.5 34.5" stroke="#6E7548" strokeWidth="1" strokeLinecap="round" />
          <path d="M6 40.5 C19 38.5 37 38.5 50 40.5" stroke="#A98A4C" strokeWidth="0.95" strokeOpacity="0.6" strokeLinecap="round" />
        </svg>
      );

    case "wildlife":
      return (
        <svg viewBox="0 0 56 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Minimal Jawai ridge beneath paw */}
          <path d="M9 40 C19 36.5 37 36.5 47 40" stroke="#A98A4C" strokeWidth="1" strokeOpacity="0.65" strokeLinecap="round" />
          {/* Refined leopard paw print */}
          <path
            d="M28 24.5 C23.2 24.5 20.5 28.5 21.5 32.5 C22.2 35 24.8 35.5 28 34.5 C31.2 35.5 33.8 35 34.5 32.5 C35.5 28.5 32.8 24.5 28 24.5 Z"
            fill="#DFD4BC"
            fillOpacity="0.72"
            stroke="#6E7548"
            strokeWidth="1.2"
          />
          <ellipse cx="17.5" cy="21" rx="2.7" ry="3.6" transform="rotate(-18 17.5 21)" fill="#C7D4A8" fillOpacity="0.65" stroke="#6E7548" strokeWidth="1.1" />
          <ellipse cx="24" cy="14.5" rx="2.7" ry="3.8" transform="rotate(-6 24 14.5)" fill="#C7D4A8" fillOpacity="0.65" stroke="#6E7548" strokeWidth="1.1" />
          <ellipse cx="32" cy="14.5" rx="2.7" ry="3.8" transform="rotate(6 32 14.5)" fill="#C7D4A8" fillOpacity="0.65" stroke="#6E7548" strokeWidth="1.1" />
          <ellipse cx="38.5" cy="21" rx="2.7" ry="3.6" transform="rotate(18 38.5 21)" fill="#C7D4A8" fillOpacity="0.65" stroke="#6E7548" strokeWidth="1.1" />
          {/* Subtle antique-gold accent dot */}
          <circle cx="28" cy="29.5" r="1.4" fill="#B59654" fillOpacity="0.8" />
        </svg>
      );

    case "visitor":
      return (
        <svg viewBox="0 0 56 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          {/* Gentle terrain & winding trail */}
          <path d="M8 38 C17 33 28 34 38 30 C43 28 47 28.5 50 30" stroke="#8B7E62" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M12 41 C22 37.5 33 38.5 46 35.5" stroke="#A98A4C" strokeWidth="0.95" strokeOpacity="0.62" strokeLinecap="round" />
          {/* Mindful walker silhouette with staff */}
          <circle cx="26" cy="13.5" r="2.6" fill="#C7D4A8" stroke="#6E7548" strokeWidth="1.1" />
          <path
            d="M25.5 16.5 L24 25.5 L20.5 33.5 M25.2 25 L28.8 33"
            stroke="#6E7548"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M25.5 18.5 L31 22.5" stroke="#6E7548" strokeWidth="1.15" strokeLinecap="round" />
          {/* Walking staff */}
          <path d="M32 16.5 L30.2 32.5" stroke="#B59654" strokeWidth="1.15" strokeLinecap="round" />
          {/* Small native vegetation */}
          <path d="M40 31.5 C40 27 42.5 23.5 45.5 22.5 C45.5 26.5 43.5 30 40 31.5 Z" fill="#B7C696" fillOpacity="0.72" stroke="#6E7548" strokeWidth="1" />
          <path d="M13 35.5 L14.5 31.5 M15.5 35.5 L17 32" stroke="#6E7548" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
  }
}
