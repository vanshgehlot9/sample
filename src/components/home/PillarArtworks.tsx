export type PillarArtworkKey = "tara" | "sangha" | "practice" | "jawai";

export function PillarArtwork({ kind }: { kind: PillarArtworkKey }) {
  switch (kind) {
    case "tara":
      return (
        <svg viewBox="0 0 240 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id="halo-tara" cx="50%" cy="46%" r="36%">
              <stop offset="0%" stopColor="#F5DDA6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F5DDA6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="120" cy="106" r="76" fill="url(#halo-tara)" />
          <circle cx="120" cy="106" r="54" stroke="#C5AD72" strokeWidth="0.7" strokeOpacity="0.45" />

          {/* Leafy sanctuary bough on left */}
          <path d="M56 178 C52 132 66 86 96 52" stroke="#6E6A4C" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M64 142 C46 136 38 124 44 114 C56 118 64 128 64 142 Z" fill="#C7D4A8" fillOpacity="0.7" stroke="#6E6A4C" strokeWidth="0.9" />
          <path d="M72 110 C54 102 48 90 56 80 C68 85 74 96 72 110 Z" fill="#B9C899" fillOpacity="0.7" stroke="#6E6A4C" strokeWidth="0.9" />
          <path d="M84 82 C68 72 66 58 76 52 C86 58 90 70 84 82 Z" fill="#C7D4A8" fillOpacity="0.7" stroke="#6E6A4C" strokeWidth="0.9" />

          {/* Central blooming Arya Tara lotus */}
          <path d="M120 76 C134 102 134 134 120 156 C106 134 106 102 120 76 Z" fill="#FAF2E1" stroke="#6E6A4C" strokeWidth="1.15" />
          <path d="M120 156 C96 140 84 112 94 86 C110 98 118 124 120 156 Z" fill="#F4E7CE" stroke="#6E6A4C" strokeWidth="1.1" />
          <path d="M120 156 C144 140 156 112 146 86 C130 98 122 124 120 156 Z" fill="#F4E7CE" stroke="#6E6A4C" strokeWidth="1.1" />
          <path d="M120 158 C84 150 66 130 72 108 C92 114 108 132 120 158 Z" fill="#EDE0C6" fillOpacity="0.85" stroke="#6E6A4C" strokeWidth="1.05" />
          <path d="M120 158 C156 150 174 130 168 108 C148 114 132 132 120 158 Z" fill="#EDE0C6" fillOpacity="0.85" stroke="#6E6A4C" strokeWidth="1.05" />

          {/* Secondary small lotus bud on right */}
          <path d="M168 176 C170 152 176 134 184 122" stroke="#6E6A4C" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M184 102 C192 114 192 126 184 134 C176 126 176 114 184 102 Z" fill="#F8EEDB" stroke="#6E6A4C" strokeWidth="1" />

          {/* Soft water/earth ripples below */}
          <path d="M44 188 C84 180 156 180 196 188" stroke="#9C956D" strokeWidth="0.9" strokeOpacity="0.55" />
          <path d="M68 198 C100 193 140 193 172 198" stroke="#9C956D" strokeWidth="0.8" strokeOpacity="0.4" />
        </svg>
      );

    case "sangha":
      return (
        <svg viewBox="0 0 240 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id="halo-sangha" cx="56%" cy="54%" r="34%">
              <stop offset="0%" stopColor="#F5DDA6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F5DDA6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="134" cy="124" r="68" fill="url(#halo-sangha)" />

          {/* Distant Jawai hills */}
          <path d="M28 184 C62 162 96 164 126 174 C156 160 188 148 214 176" stroke="#8E8968" strokeWidth="0.95" strokeOpacity="0.65" />
          <path d="M22 194 C78 182 158 178 218 192" stroke="#9E9876" strokeWidth="0.85" strokeOpacity="0.45" />

          {/* Arching native tree branch */}
          <path d="M34 156 C62 104 108 72 174 56" stroke="#6A6449" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M98 92 C112 72 132 58 154 48" stroke="#6A6449" strokeWidth="1.05" strokeLinecap="round" />
          <ellipse cx="118" cy="70" rx="14" ry="8" transform="rotate(-18 118 70)" fill="#C7D4A8" fillOpacity="0.72" stroke="#6A6449" strokeWidth="0.85" />
          <ellipse cx="148" cy="54" rx="15" ry="8" transform="rotate(-12 148 54)" fill="#B9C899" fillOpacity="0.72" stroke="#6A6449" strokeWidth="0.85" />
          <ellipse cx="178" cy="56" rx="13" ry="7" transform="rotate(8 178 56)" fill="#C7D4A8" fillOpacity="0.72" stroke="#6A6449" strokeWidth="0.85" />
          <ellipse cx="88" cy="96" rx="12" ry="7" transform="rotate(-24 88 96)" fill="#B9C899" fillOpacity="0.68" stroke="#6A6449" strokeWidth="0.85" />

          {/* Prayer flag cord + 5 muted earth-toned flags */}
          <path d="M74 104 Q138 124 202 104" stroke="#7A7356" strokeWidth="0.95" />
          <rect x="86" y="108" width="15" height="20" rx="1" transform="rotate(7 86 108)" fill="#CBD8D4" stroke="#7A7356" strokeWidth="0.8" />
          <rect x="108" y="112" width="15" height="20" rx="1" transform="rotate(3 108 112)" fill="#F7F1E2" stroke="#7A7356" strokeWidth="0.8" />
          <rect x="130" y="114" width="15" height="20" rx="1" fill="#E8C2B7" stroke="#7A7356" strokeWidth="0.8" />
          <rect x="152" y="112" width="15" height="20" rx="1" transform="rotate(-4 152 112)" fill="#C8D5AA" stroke="#7A7356" strokeWidth="0.8" />
          <rect x="174" y="107" width="15" height="20" rx="1" transform="rotate(-8 174 107)" fill="#F1DCA8" stroke="#7A7356" strokeWidth="0.8" />

          {/* Foreground boulder cluster */}
          <path d="M52 186 C56 170 76 164 90 174 C100 170 112 176 114 186 Z" fill="#D5CEBD" fillOpacity="0.72" stroke="#6E6A4C" strokeWidth="0.95" />
        </svg>
      );

    case "practice":
      return (
        <svg viewBox="0 0 240 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id="halo-practice" cx="50%" cy="48%" r="34%">
              <stop offset="0%" stopColor="#F5DDA6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F5DDA6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="120" cy="110" r="70" fill="url(#halo-practice)" />
          <circle cx="120" cy="110" r="48" stroke="#C5AD72" strokeWidth="0.7" strokeOpacity="0.45" />

          {/* Small olive sprig on left */}
          <path d="M62 162 C64 138 72 120 84 104" stroke="#6E6A4C" strokeWidth="1.05" strokeLinecap="round" />
          <ellipse cx="64" cy="132" rx="9" ry="5" transform="rotate(-30 64 132)" fill="#C7D4A8" stroke="#6E6A4C" strokeWidth="0.85" />
          <ellipse cx="78" cy="118" rx="9" ry="5" transform="rotate(20 78 118)" fill="#B9C899" stroke="#6E6A4C" strokeWidth="0.85" />

          {/* Wooden striker */}
          <path d="M138 128 L174 102" stroke="#6E6A4C" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M138 128 L174 102" stroke="#D9BA88" strokeWidth="3.5" strokeLinecap="round" />

          {/* Singing bowl */}
          <path d="M84 128 C84 156 100 168 120 168 C140 168 156 156 156 128 Z" fill="#C9A86A" fillOpacity="0.82" stroke="#6A5C3B" strokeWidth="1.15" />
          <ellipse cx="120" cy="128" rx="36" ry="8" fill="#E8D2A2" stroke="#6A5C3B" strokeWidth="1.1" />
          <ellipse cx="120" cy="128" rx="31" ry="5" fill="#9E7E47" fillOpacity="0.35" />

          {/* Dharma text beneath */}
          <path d="M64 176 L112 168 L136 178 L88 186 Z" fill="#F6EFE0" stroke="#6E6A4C" strokeWidth="0.95" />
          <path d="M64 182 L88 192 L136 184" stroke="#6E6A4C" strokeWidth="0.9" />

          {/* Draped cotton shawl on right */}
          <path d="M148 164 C166 156 188 164 196 184 C174 190 156 186 142 178 Z" fill="#F2E7D2" fillOpacity="0.85" stroke="#7A7356" strokeWidth="0.95" />
        </svg>
      );

    case "jawai":
      return (
        <svg viewBox="0 0 240 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <radialGradient id="halo-jawai" cx="50%" cy="46%" r="34%">
              <stop offset="0%" stopColor="#F5DDA6" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F5DDA6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="120" cy="106" r="68" fill="url(#halo-jawai)" />
          <circle cx="120" cy="106" r="46" stroke="#C5AD72" strokeWidth="0.7" strokeOpacity="0.45" />

          {/* Distant granite hill silhouette */}
          <path d="M30 154 C52 132 76 126 98 142 C116 126 142 134 156 150" stroke="#8C8668" strokeWidth="0.95" strokeOpacity="0.65" />

          {/* Small native tree on right */}
          <path d="M188 162 C188 144 192 130 198 118" stroke="#6E6A4C" strokeWidth="1.1" />
          <ellipse cx="192" cy="116" rx="18" ry="10" fill="#C2CF9F" fillOpacity="0.75" stroke="#6E6A4C" strokeWidth="0.85" />
          <ellipse cx="204" cy="122" rx="12" ry="7" fill="#B4C392" fillOpacity="0.75" stroke="#6E6A4C" strokeWidth="0.85" />

          {/* Large granite boulder */}
          <path
            d="M36 186 C46 160 76 148 116 150 C156 152 188 164 202 186 Z"
            fill="#DCD5C4"
            fillOpacity="0.78"
            stroke="#6E6A4C"
            strokeWidth="1.05"
          />
          <path d="M72 174 C96 168 134 168 166 176" stroke="#8C846B" strokeWidth="0.8" strokeOpacity="0.55" />

          {/* Peaceful resting leopard silhouette on boulder */}
          <path
            d="M84 152 C88 140 100 134 114 136 C126 138 136 144 146 144 C154 144 160 136 166 138 C170 140 170 148 162 152 C142 154 106 154 84 152 Z"
            fill="#E8D2A4"
            stroke="#6A5C3B"
            strokeWidth="1.05"
          />
          {/* Subtle leopard rosettes */}
          <circle cx="106" cy="144" r="1.4" fill="#6A5C3B" />
          <circle cx="116" cy="143" r="1.5" fill="#6A5C3B" />
          <circle cx="126" cy="146" r="1.4" fill="#6A5C3B" />
          <circle cx="136" cy="147" r="1.3" fill="#6A5C3B" />
          <circle cx="112" cy="148" r="1.3" fill="#6A5C3B" />
          {/* Curled tail */}
          <path d="M84 152 C70 156 64 166 74 170" stroke="#6A5C3B" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}
