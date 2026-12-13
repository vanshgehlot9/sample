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
  eyebrow: "TARA ARANYA  JAWAI",
  heading: "A Refuge for the Heart",
  supportingText:
    "A sacred space inspired by Arya Tara, where Buddhist practice, compassion, wilderness and the living community come together.",
  primaryCta: { label: "Enter the Sanctuary", href: "/our-vision" },
};

export interface ExperienceCardItem {
  id: "stay" | "meditation" | "yoga";
  title: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

export const EXPERIENCE_SECTION_CONTENT = {
  verse: {
    line1: "न हि वेरेन वेरानि, सम्मन्तीध कुदाचनं।",
    line2: "अवेरेन च सम्मन्ति, एस धम्मो सनन्तनो॥",
    buttonLabel: "Explore the Meaning of the Verse",
    hindiMeaning:
      "इस संसार में वैर (शत्रुता) से वैर कभी शांत नहीं होता; अवैर (प्रेम, मैत्री और करुणा) से ही वैर शांत होता है — यही सनातन धर्म (शाश्वत सत्य) है।",
    centralTeaching:
      "This timeless Dhammapada teaching reminds us that hatred and conflict cannot be healed by anger or retaliation. Lasting peace arises only when enmity is met with active compassion, patience, and loving-kindness.",
    phoneticGuide: [
      {
        term: "Na hi:",
        guide: "न हि (na hi) — 'न' और 'हि' को छोटा (ह्रस्व) बोलें।",
      },
      {
        term: "verena:",
        guide:
          "वेरेन (vay-ray-na) — 'वे' और 'रे' पर हल्का ज़ोर, अंत में पूरा 'न' बोलें (संस्कृत के 'वेरेण' की तरह ण नहीं, पाली में 'न' होता है)।",
      },
      {
        term: "verāni:",
        guide: "वेरानि (vay-raa-ni) — 'रा' को लंबा खींचें और 'नि' को छोटा रखें।",
      },
      {
        term: "sammantīdha:",
        guide:
          "सम्मन्तीध (sam-man-tee-dha) — 'म्म' और 'न्त' दोनों संयुक्ताक्षर हैं, 'ती' को लंबा बोलें।",
      },
      {
        term: "kudācanaṃ:",
        guide:
          "कुदाचनं (ku-daa-cha-nam) — 'च' को हिंदी के 'च' (chair) जैसा बोलें, अंत में 'अं' की ध्वनि ('कुदाचनम' जैसा)।",
      },
      {
        term: "averena ca:",
        guide: "अवेरेन च (a-vay-ray-na cha) — 'च' को छोटा बोलें।",
      },
      {
        term: "sammanti:",
        guide: "सम्मन्ति (sam-man-ti) — यहां 'ति' छोटा (ह्रस्व) है।",
      },
      {
        term: "esa:",
        guide: "एस (ay-sa) — 'ए' लंबा है, 'स' सामान्य।",
      },
      {
        term: "dhammo:",
        guide: "धम्मो (dham-mo) — 'म्म' पर ज़ोर दें और 'मो' को पूरा बोलें।",
      },
      {
        term: "sanantano:",
        guide:
          "सनन्तनो (sa-nan-ta-no) — 'नन्त' को स्पष्ट बोलें और अंत में 'नो' को लंबा रखें।",
      },
    ],
    paliTips: [
      {
        title: "'c' का उच्चारण:",
        text: "पाली भाषा में 'c' का उच्चारण हमेशा हिंदी के 'च' (जैसे चरखा) जैसा होता है, 'क' या 'स' नहीं।",
      },
      {
        title: "आकारांत (ā / ī):",
        text: "जहाँ ऊपर रेखा है (जैसे verāni, sammantīdha, kudācanaṃ), उन स्वरों को दोगुना लंबा (दीर्घ) बोलें।",
      },
      {
        title: "'ṃ' (अनुस्वार):",
        text: "kudācanaṃ के अंत में बिंदु का उच्चारण हल्के 'म' या नासिक्य ध्वनि ('कुदाचनं') जैसा होता है।",
      },
    ],
  },
  cards: [
    {
      id: "stay",
      title: "Stay at the Sanctuary",
      href: "/visit-jawai",
      imageSrc: "/images/visit-camp.webp",
      imageAlt:
        "Peaceful canvas sanctuary camp nestled among Jawai granite boulders and native trees at sunset",
      objectPosition: "62% 48%",
    },
    {
      id: "meditation",
      title: "Mantra, Chanting & Meditation",
      href: "/practice-retreats#meditation",
      imageSrc: "/images/practices-sanctuary.webp",
      imageAlt:
        "Quiet sandstone meditation veranda with woven mat and cushion overlooking Jawai granite hills",
      objectPosition: "center 64%",
    },
    {
      id: "yoga",
      title: "Yoga & Mindful Movement",
      href: "/practice-retreats#hatha-yoga",
      imageSrc: "/images/practice-yoga.webp",
      imageAlt:
        "Handwoven yoga mat on a sunlit sandstone terrace overlooking Jawai hills and native trees",
      objectPosition: "center 62%",
    },
  ] as ExperienceCardItem[],
};

export interface PlanVisitLinkItem {
  id: "retreat" | "support" | "location" | "contact" | "guidelines";
  title: string;
  description: string;
  href: string;
}

export const PLAN_VISIT_CONTENT = {
  eyebrow: "PLAN YOUR VISIT",
  headingLine1: "Be a Part of",
  headingLine2: "Tara Aranya",
  description:
    "Join a retreat, support our work, find us in Jawai, or get the information you need for a meaningful visit.",
  cta: { label: "Explore All Ways to Connect", href: "/visit-jawai" },
  archImage: {
    src: "/images/jawai-panoramic.webp",
    alt: "Granite hills and native trees of Jawai, Rajasthan in warm sunlight",
  },
  links: [
    {
      id: "retreat",
      title: "Join a Retreat",
      description:
        "Step into a period of practice, reflection and community in Jawai.",
      href: "/practice-retreats",
    },
    {
      id: "support",
      title: "Support Us",
      description:
        "Help nurture Tara Aranya and its work for people, practice and the land.",
      href: "/support-offerings",
    },
    {
      id: "location",
      title: "Location",
      description:
        "Set in the wilderness of Jawai, Rajasthan, surrounded by granite hills.",
      href: "/visit-jawai",
    },
    {
      id: "contact",
      title: "Contact",
      description:
        "Have a question or wish to connect? We'd love to hear from you.",
      href: "/visit-jawai#contact",
    },
    {
      id: "guidelines",
      title: "Visitor Guidelines",
      description:
        "A few simple guidelines to help keep Tara Aranya a peaceful and respectful space for all.",
      href: "/refuge-guidelines",
    },
  ] as PlanVisitLinkItem[],
};

export interface SanctuaryCardItem {
  id: "vision" | "sangha" | "founder";
  title: string;
  description: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  featured?: boolean;
}

export const SANCTUARY_SECTION_CONTENT = {
  eyebrow: "THE SANCTUARY · WELCOME",
  heading: "The Sanctuary",
  subtitle: "Vision, Sangha & Founder",
  welcomeTitle: "A Refuge for the Heart.",
  description:
    "Tara Aranya is a refuge for Buddhist nuns and lay practitioners—a living space for spiritual learning, contemplative practice, and compassionate living in the wild landscape of Jawai.",
  cta: { label: "Explore the Sanctuary", href: "/our-vision" },
  cards: [
    {
      id: "vision",
      title: "Our Vision",
      description: "A space for inner growth, harmony and a more compassionate world.",
      href: "/our-vision",
      imageSrc: "/images/jawai-panoramic.webp",
      imageAlt: "Jawai rocky granite hills at golden hour in Rajasthan",
      objectPosition: "center center",
    },
    {
      id: "sangha",
      title: "The Sangha",
      description: "A community of nuns and lay practitioners living in practice.",
      href: "/the-sangha",
      imageSrc: "/images/sangha-nuns.webp",
      imageAlt: "Buddhist nuns in maroon robes in a peaceful outdoor contemplative setting",
      objectPosition: "center 58%",
      featured: true,
    },
    {
      id: "founder",
      title: "The Founder",
      description: "R.K. Padmaja Rathore and the spirit behind Tara Aranya.",
      href: "/founder",
      imageSrc: "/images/padmaja-portrait-royal.jpg",
      imageAlt: "Portrait of R.K. Padmaja Rathore, Founder of Tara Aranya",
      objectPosition: "62% 24%",
    },
  ] as SanctuaryCardItem[],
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
  eyebrow: "THE PATH",
  heading: "Find Stillness. Return to Yourself.",
  intro:
    "At Tara Aranya, practice is not separate from life. Through meditation, sacred recitation, movement, and quiet communion with nature, we create space to listen, learn, and grow.",
  practices: [
    {
      id: "meditation",
      title: "Meditation",
      description:
        "Quiet the mind. Create space to observe, breathe, and be present.",
      href: "/practice-retreats#meditation",
      imageSrc: "/images/sangha-nuns.webp",
      imageAlt:
        "Buddhist nuns in maroon robes meditating peacefully outdoors in soft golden sunlight",
      objectPosition: "center 46%",
    },
    {
      id: "chanting",
      title: "Buddhist Chanting & Tara Recitation",
      description:
        "Explore sacred recitation as a practice of devotion, awareness, and compassion.",
      href: "/practice-retreats#chanting",
      imageSrc: "/images/practice-chanting.webp",
      imageAlt:
        "Earth-toned prayer flags fluttering against sunlit Jawai granite hills",
      objectPosition: "center 48%",
    },
    {
      id: "sanatana",
      title: "Sanātana Dharma",
      description:
        "Discover spiritual reflection and practices rooted in the living traditions of Sanātana Dharma.",
      href: "/practice-retreats#sanatana-dharma",
      imageSrc: "/images/welcome-sanctuary.webp",
      imageAlt: "Open sandstone sanctuary courtyard beneath granite hills in Jawai",
      objectPosition: "center 52%",
    },
    {
      id: "yoga",
      title: "Hatha Yoga",
      description:
        "Reconnect body, breath, and awareness through mindful movement.",
      href: "/practice-retreats#hatha-yoga",
      imageSrc: "/images/practice-yoga.webp",
      imageAlt:
        "Handwoven yoga mat on a sunlit sandstone terrace overlooking Jawai",
      objectPosition: "center 62%",
    },
    {
      id: "nature",
      title: "Contemplative Nature Practice",
      description:
        "Walk gently, observe deeply, and let the living landscape become part of the practice.",
      href: "/practice-retreats#nature-practice",
      imageSrc: "/images/jawai-panoramic.webp",
      imageAlt: "Wild granite hills and native landscape of Jawai, Rajasthan",
      objectPosition: "center center",
    },
  ] as PracticeEntry[],
  retreatPanel: {
    heading: "Practice Beyond the Everyday",
    description:
      "Step away from the noise and enter a slower rhythm of reflection, learning, and connection.",
    ctaLabel: "Explore Retreats",
    ctaHref: "/practice-retreats",
  },
};

export interface LivingJawaiPillar {
  id: "wildlife" | "habitat" | "community" | "travel";
  title: string;
  description: string;
  href: string;
}

export interface LivingJawaiJournalRow {
  category: string;
  title: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

export const LIVING_JAWAI_CONTENT = {
  eyebrow: "LIVING JAWAI",
  heading: "Living Jawai",
  subtitle: "Nature, Pillars & Journal",
  description:
    "A landscape of granite hills, wild beings and resilient communities — Jawai is not just a place, but a living teacher in balance, coexistence and care.",
  cta: { label: "Discover Jawai", href: "/the-forest" },
  heroImage: {
    src: "/images/jawai-leopard.webp",
    alt: "Wild Indian leopard resting naturally on a weathered granite boulder in Jawai, Rajasthan",
  },
  pillarsEyebrow: "OUR PILLARS",
  pillars: [
    {
      id: "wildlife",
      title: "Wildlife & Coexistence",
      description: "Living in balance with Jawai's wild beings.",
      href: "/the-forest",
    },
    {
      id: "habitat",
      title: "Habitat Care",
      description: "Restoring and nurturing the living landscape.",
      href: "/our-vision",
    },
    {
      id: "community",
      title: "People & Community",
      description: "With and for the local communities.",
      href: "/the-sangha",
    },
    {
      id: "travel",
      title: "Conscious Travel",
      description: "Travel with respect, awareness and care.",
      href: "/visit-jawai",
    },
  ] as LivingJawaiPillar[],
  journalEyebrow: "FROM THE JOURNAL",
  featuredArticle: {
    category: "FIELD NOTES",
    title: "A Morning in Jawai",
    description: "Reflections from the hills, where silence speaks.",
    ctaLabel: "Read Article",
    href: "/journal",
    imageSrc: "/images/jawai-panoramic.webp",
    imageAlt: "Jawai granite hills and arid wilderness in warm golden morning light",
  },
  secondaryArticles: [
    {
      category: "NATURE NOTES",
      title: "The Birds of Jawai",
      href: "/journal",
      imageSrc: "/images/practice-chanting.webp",
      imageAlt: "Native acacia tree and granite hills of Jawai",
      objectPosition: "center 40%",
    },
    {
      category: "COMMUNITY",
      title: "Life with the Landscape",
      href: "/journal",
      imageSrc: "/images/welcome-sanctuary.webp",
      imageAlt: "Open sandstone courtyard and native trees in Jawai",
      objectPosition: "center 50%",
    },
    {
      category: "PRACTICE",
      title: "Nature as a Teacher",
      href: "/journal",
      imageSrc: "/images/sangha-nuns.webp",
      imageAlt: "Quiet outdoor contemplative practice in natural surroundings",
      objectPosition: "center 52%",
    },
  ] as LivingJawaiJournalRow[],
};

export interface VisitOptionItem {
  id: "camp" | "retreat" | "volunteer" | "visit";
  title: string;
  description: string;
  href: string;
}

export interface ContactActionItem {
  id: "write" | "call" | "whatsapp";
  label: string;
  href: string;
}

export const VISIT_CONNECT_CONTENT = {
  eyebrow: "VISIT & CONNECT",
  heading: "Visit & Connect",
  subtitle: "Stay, Learn, Volunteer, or Simply Be",
  description:
    "Experience Tara Aranya in the heart of Jawai — through retreats, a peaceful stay at Bagheera's Camp, volunteering, or a mindful visit to the sanctuary.",
  cta: { label: "Plan Your Visit", href: "/visit-jawai" },
  heroImage: {
    src: "/images/visit-camp.webp",
    alt: "Peaceful canvas safari-style camp nestled among Jawai granite boulders and native trees at sunset",
  },
  options: [
    {
      id: "camp",
      title: "Stay at Bagheera's Camp",
      description: "A simple, comfortable stay close to nature.",
      href: "/visit-jawai#camp",
    },
    {
      id: "retreat",
      title: "Join a Retreat",
      description: "Immerse in practice, nature and a slower way of living.",
      href: "/practice-retreats",
    },
    {
      id: "volunteer",
      title: "Volunteer",
      description: "Contribute your time, skills and care to the sanctuary.",
      href: "/support-offerings",
    },
    {
      id: "visit",
      title: "Visit the Sanctuary",
      description: "Spend a day in quiet exploration and learning.",
      href: "/visit-jawai",
    },
  ] as VisitOptionItem[],
  contactPanel: {
    heading: "Have a Question?",
    description: "We're here to help you plan a meaningful visit or stay.",
    actions: [
      { id: "write", label: "Write to Us", href: "/visit-jawai#contact" },
      { id: "call", label: "Call Us", href: "/visit-jawai#contact" },
      { id: "whatsapp", label: "WhatsApp", href: "/visit-jawai#contact" },
    ] as ContactActionItem[],
  },
};

export interface FooterSocialLink {
  platform: "instagram" | "youtube" | "facebook" | "linkedin";
  label: string;
  href: string;
}

export const FOOTER_CONTENT = {
  brand: "TARA ARANYA",
  location: "JAWAI · RAJASTHAN",
  description:
    "A living space for practice, nature conservation and harmonious coexistence in Jawai.",
  columns: [
    {
      heading: "EXPLORE",
      links: [
        { label: "Our Vision", href: "/our-vision" },
        { label: "The Sangha", href: "/the-sangha" },
        { label: "Practice & Retreats", href: "/practice-retreats" },
        { label: "The Forest", href: "/the-forest" },
        { label: "Living Jawai", href: "/#living-jawai" },
      ],
    },
    {
      heading: "VISIT",
      links: [
        { label: "Stay at Bagheera's Camp", href: "/#visit-connect" },
        { label: "Join a Retreat", href: "/practice-retreats" },
        { label: "Volunteer", href: "/support-offerings" },
        { label: "Visit the Sanctuary", href: "/visit-jawai" },
        { label: "Plan Your Visit", href: "/visit-jawai" },
      ],
    },
    {
      heading: "RESOURCES",
      links: [
        { label: "Refuge & Guidelines", href: "/refuge-guidelines" },
        { label: "Support & Offerings", href: "/support-offerings" },
        { label: "Journal", href: "/journal" },
        { label: "Media & Press", href: "/journal" },
        { label: "Contact Us", href: "/#visit-connect" },
      ],
    },
  ],
  newsletter: {
    heading: "STAY CONNECTED",
    description:
      "Receive updates, stories and upcoming retreats from Tara Aranya.",
    placeholder: "Enter your email",
  },
  // Populate with verified Tara Aranya profile URLs when available
  socialLinks: [] as FooterSocialLink[],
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
