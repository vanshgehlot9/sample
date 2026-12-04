export interface NavLinkItem {
  label: string;
  href: string;
}

export const SITE_NAV: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Vision", href: "/our-vision" },
  { label: "The Sangha", href: "/the-sangha" },
  { label: "Practice & Retreats", href: "/practice-retreats" },
  { label: "The Forest", href: "/the-forest" },
  { label: "Refuge & Guidelines", href: "/refuge-guidelines" },
  { label: "Support & Offerings", href: "/support-offerings" },
  { label: "Journal", href: "/journal" },
  { label: "Visit Jawai", href: "/visit-jawai" },
];

export const HERO_CONTENT = {
  eyebrow: "TARA ARANYA · Jawai, Rajasthan",
  heading: "A Refuge for the Heart.",
  supportingText:
    "A sacred space inspired by Arya Tara, where Buddhist practice, compassion, wilderness and the living community come together.",
  primaryCta: { label: "Enter the Sanctuary", href: "/our-vision" },
};

export const WELCOME_CONTENT = {
  eyebrow: "WELCOME",
  heading: "A Refuge for the Heart.",
  description:
    "Tara Aranya is a refuge for Buddhist nuns and lay practitioners—a living space for spiritual learning, contemplative practice, and compassionate living in the wild landscape of Jawai.",
};

export interface PillarItem {
  id: "tara" | "sangha" | "practice" | "jawai";
  title: string;
  subtitle: string;
  href: string;
}

export const FOUR_PILLARS_CONTENT = {
  heading: "The Four Pillars",
  subtitle:
    "The living foundations of Tara Aranya — practice, community, compassion and a shared home for all beings.",
  pillars: [
    {
      id: "tara",
      title: "Tara",
      subtitle: "Compassion in Action",
      href: "/our-vision",
    },
    {
      id: "sangha",
      title: "The Sangha",
      subtitle: "A Living Spiritual Community",
      href: "/the-sangha",
    },
    {
      id: "practice",
      title: "Practice",
      subtitle: "A Refuge for Ordinary People",
      href: "/practice-retreats",
    },
    {
      id: "jawai",
      title: "Jawai",
      subtitle: "A Refuge for All Life",
      href: "/the-forest",
    },
  ] as PillarItem[],
};

export interface EcologicalCommitment {
  id: "planting" | "water" | "habitat" | "wildlife" | "visitor";
  label: string;
}

export const FOREST_SECTION_CONTENT = {
  eyebrow: "04 · THE FOREST",
  headingPrefix: "The Forest is part of the ",
  headingItalic: "Practice.",
  description:
    "A living commitment to care for Jawai — through native planting, water stewardship, habitat protection, wildlife respect and low-impact visitor practices.",
  commitments: [
    { id: "planting", label: "Native Planting" },
    { id: "water", label: "Water Stewardship" },
    { id: "habitat", label: "Habitat Protection" },
    { id: "wildlife", label: "Wildlife Respect" },
    { id: "visitor", label: "Low-impact Visitor Practices" },
  ] as EcologicalCommitment[],
  cta: { label: "Jawai & Living Nature", href: "/the-forest" },
};

export interface PracticeEntry {
  id: "meditation" | "chanting" | "sanatana" | "yoga" | "nature";
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

export const PRACTICES_SECTION_CONTENT = {
  eyebrow: "05 · PRACTICES AT TARA ARANYA",
  headingLine1: "Practices for a More",
  headingLine2: "Awakened Life.",
  intro:
    "Explore contemplative traditions, mindful movement and spiritual practices at Tara Aranya. Each practice is presented with respect for its teachers, authentic traditions and lineage, offering space for learning, reflection and a deeper connection with oneself and the natural world.",
  practices: [
    {
      id: "meditation",
      title: "Meditation",
      description: "Cultivating awareness, clarity, and stillness in daily life.",
      href: "/practice-retreats#meditation",
      imageSrc: "/images/practices-sanctuary.webp",
      imageAlt: "Meditation mat and cushion on a quiet sandstone veranda in Jawai",
      objectPosition: "center 72%",
    },
    {
      id: "chanting",
      title: "Buddhist Chanting & Tara Recitation",
      description: "Sacred chants and the contemplative practice of Arya Tara.",
      href: "/practice-retreats#chanting",
      imageSrc: "/images/practice-chanting.webp",
      imageAlt: "Earth-toned prayer flags fluttering against sunlit Jawai granite hills",
      objectPosition: "center 48%",
    },
    {
      id: "sanatana",
      title: "Sanātana Dharma Practice",
      description: "Timeless practices for inner balance, reverence, and harmony.",
      href: "/practice-retreats#sanatana-dharma",
      imageSrc: "/images/welcome-sanctuary.webp",
      imageAlt: "Sandstone sanctuary courtyard beneath granite hills in Jawai",
      objectPosition: "center 55%",
    },
    {
      id: "yoga",
      title: "Hatha Yoga",
      description: "A traditional practice for body, breath, and a steady mind.",
      href: "/practice-retreats#hatha-yoga",
      imageSrc: "/images/practice-yoga.webp",
      imageAlt: "Handwoven yoga mat on a sunlit sandstone terrace overlooking Jawai",
      objectPosition: "center 65%",
    },
    {
      id: "nature",
      title: "Contemplative Nature Practice",
      description: "Walking, sitting, and learning from the living landscape of Jawai.",
      href: "/practice-retreats#nature-practice",
      imageSrc: "/images/jawai-leopard.webp",
      imageAlt: "Wild granite landscape and native scrub of Jawai, Rajasthan",
      objectPosition: "center 42%",
    },
  ] as PracticeEntry[],
  cta: { label: "Explore Our Practices", href: "/practice-retreats" },
};

export const TIMELINE_MILESTONES = [
  {
    era: "Inspiration in Arya Tara",
    title: "Compassion in Action",
    description:
      "Rooted in the twenty-one praises of Arya Tara—where clarity, fearlessness, and active compassion meet the quiet rhythm of daily life.",
    placeholderLabel: "Archive Placeholder — Sanctuary Courtyard",
  },
  {
    era: "Arrival in Jawai",
    title: "Listening to the Granite Hills",
    description:
      "Honouring Jawai's ancient Aravalli granite formations, seasonal waterholes, and the peaceful coexistence of wildlife and local communities.",
    placeholderLabel: "Archive Placeholder — Jawai Sunrise Ridge",
  },
  {
    era: "The Living Forest",
    title: "Rewilding & Sacred Groves",
    description:
      "Restoring native arid-zone grasses, dhok trees, and quiet wilderness corridors so the land itself remains a teacher of stillness.",
    placeholderLabel: "Archive Placeholder — Native Flora & Groves",
  },
  {
    era: "The Sangha",
    title: "A Gathering of Contemplation",
    description:
      "Welcoming practitioners, monastics, neighbours, and seekers into unhurried silence, study, and shared stewardship.",
    placeholderLabel: "Archive Placeholder — Morning Meditation Hall",
  },
];

export const SANCTUARY_PILLARS = [
  {
    title: "Contemplative Practice",
    summary:
      "Dawn sitting meditation, silent walking among the granite hills, and unhurried dharma study guided by stillness.",
    placeholderLabel: "Sanctuary Photo Placeholder — Morning Silence",
  },
  {
    title: "Rewilding & Native Flora",
    summary:
      "Nurturing indigenous Rajasthan grasses, thorny scrub, and sacred groves that anchor the soil and shelter wild birdlife.",
    placeholderLabel: "Sanctuary Photo Placeholder — Native Aravalli Flora",
  },
  {
    title: "Water & Earth Stewardship",
    summary:
      "Harvesting seasonal rain, tending ancient stone catchment channels, and building lightly with local lime and stone.",
    placeholderLabel: "Sanctuary Photo Placeholder — Stone Water Catchment",
  },
  {
    title: "Community & Hospitality",
    summary:
      "Working alongside Jawai's local artisans and neighbours in mutual respect, dignified livelihoods, and shared care.",
    placeholderLabel: "Sanctuary Photo Placeholder — Living Community",
  },
];

export const SANCTUARY_OFFERINGS = [
  {
    id: "silence",
    category: "Daily Rhythm",
    title: "The Hall of Silence & Dawn Practice",
    description:
      "Simple, light-filled spaces oriented toward the rising sun over Jawai's granite ridges, held in quietude from first light.",
    placeholderLabel: "Offering Visual Placeholder — Dawn Meditation Space",
    href: "/practice-retreats",
  },
  {
    id: "forest",
    category: "Ecological Sanctuary",
    title: "The Forest & Sacred Groves",
    description:
      "Protected wilderness corridors where native trees, wild grasses, and free-roaming wildlife thrive undisturbed.",
    placeholderLabel: "Offering Visual Placeholder — Jawai Wilderness",
    href: "/the-forest",
  },
  {
    id: "refuge",
    category: "Retreat Dwellings",
    title: "Refuge for Solitary & Small-Group Retreats",
    description:
      "Understated earthen dwellings shaped from local stone and natural plaster, offering calm simplicity for deep rest.",
    placeholderLabel: "Offering Visual Placeholder — Retreat Dwelling",
    href: "/refuge-guidelines",
  },
  {
    id: "sangha",
    category: "Living Community",
    title: "The Sangha & Visiting Teachers",
    description:
      "Seasonal gatherings, study circles, and quiet companionship among practitioners and neighbours of Rajasthan.",
    placeholderLabel: "Offering Visual Placeholder — Sangha Gathering",
    href: "/the-sangha",
  },
];

export const JOURNAL_DISPATCHES = [
  {
    publication: "Seasonal Reflection",
    date: "2026",
    title: "First Light on Granite: Notes from the Winter Retreat",
    type: "Journal",
    href: "/journal",
  },
  {
    publication: "Ecology & Practice",
    date: "2025",
    title: "Restoring Native Grasses Across the Jawai Foothills",
    type: "Field Note",
    href: "/journal",
  },
  {
    publication: "Dharma & Stillness",
    date: "2025",
    title: "Walking in Silence: Listening to an Ancient Landscape",
    type: "Essay",
    href: "/journal",
  },
  {
    publication: "Community Chronicle",
    date: "2024",
    title: "Building with Local Stone, Lime & Patience",
    type: "Chronicle",
    href: "/journal",
  },
];

export interface JournalStory {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

export const LETTERS_SECTION_CONTENT = {
  eyebrow: "LETTERS FROM TARA ARANYA",
  headingLine1: "Letters from",
  headingItalic: "Tara Aranya",
  intro:
    "Recent journal stories from Jawai — on conservation, community, living traditions and life at Tara Aranya.",
  cta: { label: "Explore the Journal", href: "/journal" },
};

export const JOURNAL_STORIES: JournalStory[] = [
  {
    slug: "jawai-runner-run-clean-plant-restore",
    category: "Conservation",
    date: "2026",
    title: "Jawai Runner: Run. Clean. Plant. Restore.",
    excerpt:
      "Community-led trail mornings across the granite foothills—clearing plastic, tending native saplings, and caring for shared corridors.",
    imageSrc: "/images/jawai-panoramic.webp",
    imageAlt: "Granite boulder hills and arid wilderness of Jawai, Rajasthan",
    objectPosition: "center center",
  },
  {
    slug: "young-hands-for-a-healthier-jawai",
    category: "Community",
    date: "2025",
    title: "Young Hands for a Healthier Jawai",
    excerpt:
      "Local students, neighbours, and volunteers gathering around the sanctuary courtyard to learn native seed-saving and water stewardship.",
    imageSrc: "/images/welcome-sanctuary.webp",
    imageAlt: "Open sandstone sanctuary courtyard and native trees in Jawai",
    objectPosition: "center 45%",
  },
  {
    slug: "a-season-at-bagheeras-camp",
    category: "Wilderness",
    date: "2025",
    title: "A Season at Bagheera's Camp",
    excerpt:
      "Quiet field observations from the rocky ridges where wild leopards and pastoral communities share the landscape in mutual respect.",
    imageSrc: "/images/jawai-leopard.webp",
    imageAlt: "Wild leopard resting on a weathered Jawai granite boulder",
    objectPosition: "52% 40%",
  },
];
