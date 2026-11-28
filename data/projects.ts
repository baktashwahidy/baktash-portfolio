export type ProjectImage = { src: string; alt: string };
export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  shortDescription: string;
  coverImage: ProjectImage;
  images: ProjectImage[];
  services: string[];
  tools: string[];
  details: { sector: string; scope: string; languages: string };
  video?: {
    preview: string;
    loopPreview?: string;
    src: string;
    duration: string;
    description: string;
  };
};

export const projects: Project[] = [
  {
    slug: "phase-shift",
    title: "Phase Shift",
    category: "Motion study",
    year: "2026",
    shortDescription:
      "A four-second concept film exploring how a flat line can suggest volume. A ring of cross sections twists around a shared axis until the last frame returns to the first.",
    coverImage: {
      src: "/images/projects/phase-shift/poster.webp",
      alt: "A ribbed black loop twisting across a lime field",
    },
    images: [],
    services: ["Procedural animation", "Loop design", "Art direction"],
    tools: [],
    details: {
      sector: "Independent concept",
      scope: "Form and timing study",
      languages: "English titles",
    },
    video: {
      src: "/images/projects/phase-shift/phase-shift.mp4",
      preview: "/images/projects/phase-shift/preview.mp4",
      duration: "PT4S",
      description:
        "On a lime background, black elliptical slices turn around a ring. The opening narrows, twists, and returns to its starting shape. The titles read “Form in rotation” and “BW / Motion study.” The film is silent.",
    },
  },

  {
    slug: "signal-radio",
    title: "Signal Radio",
    category: "Bilingual video ad",
    year: "2026",
    shortDescription:
      "A six-second launch spot for a fictional radio station. Arabic and English titles share a moving waveform before the edit cuts to a two-language invitation to tune in.",
    coverImage: {
      src: "/images/projects/signal-radio/poster.webp",
      alt: "Signal and إشارة set against an acid-lime waveform",
    },
    images: [],
    services: ["Bilingual typography", "Motion design", "Video advertising"],
    tools: [],
    details: {
      sector: "Independent concept",
      scope: "Bilingual launch spot",
      languages: "Arabic · English",
    },
    video: {
      preview: "/images/projects/signal-radio/preview.mp4",
      loopPreview: "/images/projects/signal-radio/loop-preview.mp4",
      src: "/images/projects/signal-radio/signal-radio.mp4",
      duration: "PT6S",
      description:
        "A lime waveform moves behind the words Signal and إشارة. A dark wipe introduces the closing message, “Tune in” and “استمع الآن”. A frequency marker travels across the dial. The spot is silent.",
    },
  },
  {
    slug: "zeva",
    title: "ZEVA",
    category: "Branding",
    year: "2026",
    shortDescription:
      "A distinctive brand identity system built around a refined visual language, premium packaging and consistent brand applications.",
    details: {
      sector: "Lifestyle",
      scope: "Complete brand identity",
      languages: "English",
    },
    coverImage: {
      src: "/images/projects/zeva/01-cover.jpg",
      alt: "Red ZEVA packaging with ribbon, flowers, and a ribbed glass jar",
    },
    images: [],
    services: [
      "Brand Identity",
      "Logo Design",
      "Visual Identity",
      "Packaging Design",
      "Social Media Branding",
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Figma"],
  },

  {
    slug: "noura",
    title: "Noura",
    category: "Branding",
    year: "2026",
    shortDescription:
      "A bilingual Arabic and English identity designed for a modern brand with a refined and approachable character.",
    details: {
      sector: "Beauty & Lifestyle",
      scope: "Bilingual identity",
      languages: "Arabic · English",
    },
    coverImage: {
      src: "/images/projects/noura/01-cover.jpg",
      alt: "Dark identity artwork featuring a reflective sculptural head",
    },
    images: [
      { src: "/images/projects/noura-detail.jpg", alt: "Noura design detail" },
    ],
    services: [
      "Arabic Branding",
      "English Branding",
      "Logo Design",
      "Visual Identity",
      "Brand Guidelines",
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
  },

  {
    slug: "growza",
    title: "Growza",
    category: "Branding",
    year: "2026",
    shortDescription:
      "A modern identity system created to give a growing business a clear, energetic and recognizable visual presence.",
    details: {
      sector: "Business",
      scope: "Brand identity system",
      languages: "English",
    },
    coverImage: {
      src: "/images/projects/growza/01-cover.jpg",
      alt: "Monochrome campaign artwork with stacked headline lettering",
    },
    images: [],
    services: [
      "Brand Strategy",
      "Brand Identity",
      "Logo Design",
      "Visual Identity",
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
  },

  {
    slug: "caliburn",
    title: "Caliburn",
    category: "Branding",
    year: "2025",
    shortDescription:
      "A sophisticated identity system combining strong typography, distinctive graphics and a controlled premium aesthetic.",
    details: {
      sector: "Professional Services",
      scope: "Visual identity",
      languages: "English",
    },
    coverImage: {
      src: "/images/projects/caliburn/01-cover.jpg",
      alt: "Caliburn brand guidelines with a lime symbol on a dark cover",
    },
    images: [],
    services: [
      "Brand Identity",
      "Logo System",
      "Visual Identity",
      "Brand Guidelines",
    ],
    tools: ["Adobe Illustrator", "Adobe InDesign", "Figma"],
  },

  {
    slug: "overhaul-branding",
    title: "Overhaul",
    category: "Branding",
    year: "2025",
    shortDescription:
      "A confident visual identity built around strong typography, adaptable graphics and a clear brand system.",
    details: {
      sector: "Technology",
      scope: "Brand identity",
      languages: "English",
    },
    coverImage: {
      src: "/images/projects/overhaul-branding/01-cover.jpg",
      alt: "White Overhaul wordmark on a navy field",
    },
    images: [],
    services: [
      "Brand Identity",
      "Logo Design",
      "Typography",
      "Visual Identity",
    ],
    tools: ["Adobe Illustrator", "Figma", "Adobe InDesign"],
  },

  {
    slug: "gulf-business-forum",
    title: "Gulf Business Forum",
    category: "Branding",
    year: "2025",
    shortDescription:
      "A structured visual identity bringing formal communication, typography and branded applications into one system.",
    details: {
      sector: "Business",
      scope: "Corporate identity",
      languages: "Arabic · English",
    },
    coverImage: {
      src: "/images/projects/gulf-business-forum/01-cover.jpg",
      alt: "Blue and sand-colored bilingual Gulf Business Forum stationery",
    },
    images: [],
    services: [
      "Brand Identity",
      "Logo Design",
      "Corporate Branding",
      "Stationery",
    ],
    tools: ["Adobe Illustrator", "Adobe InDesign", "Figma"],
  },

  {
    slug: "almskn",
    title: "Almskn",
    category: "Social Media",
    year: "2026",
    shortDescription:
      "A social media design system built to present property, lifestyle and campaign content with consistency.",
    details: {
      sector: "Real Estate",
      scope: "Social media system",
      languages: "Arabic · English",
    },
    coverImage: {
      src: "/images/projects/almskn/01-cover.jpg",
      alt: "Arabic real estate campaign layouts around an architectural rendering",
    },
    images: [],
    services: [
      "Social Media Branding",
      "Instagram Design",
      "Carousel Design",
      "Story Design",
      "Campaign Design",
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Figma"],
  },

  {
    slug: "overhaul-social",
    title: "Overhaul",
    category: "Social Media",
    year: "2025",
    shortDescription:
      "A bold social media campaign system designed around strong typography, concise messaging and visual consistency.",
    details: {
      sector: "Technology",
      scope: "Social campaign",
      languages: "English",
    },
    coverImage: {
      src: "/images/projects/overhaul-social/01-cover.jpg",
      alt: "Three Overhaul logistics campaign layouts in green, blue, and white",
    },
    images: [],
    services: [
      "Social Media Design",
      "Campaign Design",
      "Content Templates",
      "Marketing Design",
    ],
    tools: ["Adobe Photoshop", "Figma", "Canva"],
  },

  {
    slug: "maraq",
    title: "Maraq",
    category: "Social Media",
    year: "2025",
    shortDescription:
      "A social-first visual system combining editorial layouts, campaign graphics and engaging content templates.",
    details: {
      sector: "Food & Lifestyle",
      scope: "Social media identity",
      languages: "Arabic · English",
    },
    coverImage: {
      src: "/images/projects/maraq/01-cover.jpg",
      alt: "Maraq composition of orange, blue, and yellow geometric forms",
    },
    images: [
      { src: "/images/projects/maraq-detail.jpg", alt: "Maraq design detail" },
    ],
    services: [
      "Social Media Branding",
      "Content Design",
      "Campaign Design",
      "Marketing Design",
    ],
    tools: ["Adobe Photoshop", "Figma", "Canva"],
  },

  {
    slug: "luxe",
    title: "LUXE",
    category: "Social Media",
    year: "2025",
    shortDescription:
      "A premium social media campaign designed around refined imagery, typography and product storytelling.",
    details: {
      sector: "Luxury",
      scope: "Social campaign",
      languages: "English",
    },
    coverImage: {
      src: "/images/projects/luxe/01-cover.jpg",
      alt: "Beauty product campaign with red satin, packaging, and editorial typography",
    },
    images: [],
    services: [
      "Social Media Design",
      "Campaign Design",
      "Art Direction",
      "Content Templates",
    ],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Figma"],
  },

  {
    slug: "finora",
    title: "Finora",
    category: "Pitch Deck",
    year: "2026",
    shortDescription:
      "An investor pitch deck designed to communicate a financial technology concept with clarity and confidence.",
    details: {
      sector: "FinTech",
      scope: "Investor pitch deck",
      languages: "English",
    },
    coverImage: {
      src: "/images/projects/finora/01-cover.jpg",
      alt: "Finora investment presentation with a luminous green ribbon",
    },
    images: [],
    services: [
      "Pitch Deck Design",
      "Presentation Design",
      "Data Visualization",
      "Information Design",
    ],
    tools: ["Figma", "Adobe Illustrator", "Adobe InDesign"],
  },

  {
    slug: "nexa-capital",
    title: "Nexa Capital",
    category: "Pitch Deck",
    year: "2025",
    shortDescription:
      "A clean English investor presentation created to communicate a business opportunity through a structured visual narrative.",
    details: {
      sector: "Investment",
      scope: "Investor presentation",
      languages: "English",
    },
    coverImage: {
      src: "/images/projects/nexa-capital/01-cover.jpg",
      alt: "Nexa Capital investor presentation and financial chart layouts",
    },
    images: [],
    services: [
      "Pitch Deck Design",
      "Information Design",
      "Data Visualization",
      "Visual Storytelling",
    ],
    tools: ["Figma", "Adobe Illustrator"],
  },

  {
    slug: "arabia-ventures",
    title: "Arabia Ventures",
    category: "Pitch Deck",
    year: "2026",
    shortDescription:
      "An Arabic investor pitch deck designed with clear hierarchy, RTL structure and strong visual storytelling.",
    details: {
      sector: "Investment",
      scope: "Arabic investor deck",
      languages: "Arabic",
    },
    coverImage: {
      src: "/images/projects/arabia-ventures/01-cover.jpg",
      alt: "Arabic investment presentation featuring a skyline and financial charts",
    },
    images: [],
    services: [
      "Arabic Pitch Deck",
      "Presentation Design",
      "Data Visualization",
      "Information Design",
    ],
    tools: ["Figma", "Adobe Illustrator", "Adobe InDesign"],
  },

  {
    slug: "masar-tech",
    title: "Masar Tech",
    category: "Pitch Deck",
    year: "2025",
    shortDescription:
      "An Arabic technology pitch deck translating complex product information into a concise visual story.",
    details: {
      sector: "Technology",
      scope: "Arabic pitch deck",
      languages: "Arabic",
    },
    coverImage: {
      src: "/images/projects/masar-tech/01-cover.jpg",
      alt: "Masar Tech presentation cover with a violet motion trail and Arabic lettering",
    },
    images: [],
    services: [
      "Arabic Pitch Deck",
      "Presentation Design",
      "Visual Storytelling",
      "Data Visualization",
    ],
    tools: ["Figma", "Adobe Illustrator"],
  },

  {
    slug: "al-diyarb-al-arabiya",
    title: "Al Diyarb Al Arabiya",
    category: "Print",
    year: "2026",
    shortDescription:
      "A print-focused visual system bringing Arabic typography, formal layouts and premium physical applications together.",
    details: {
      sector: "Corporate",
      scope: "Print identity",
      languages: "Arabic",
    },
    coverImage: {
      src: "/images/projects/al-diyarb-al-arabiya/01-cover.jpg",
      alt: "Arabic stationery arranged with architectural details and foliage",
    },
    images: [],
    services: [
      "Print Design",
      "Arabic Typography",
      "Stationery Design",
      "Invitation Design",
      "Brochure Design",
    ],
    tools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
  },

  {
    slug: "galleria-print",
    title: "Galleria",
    category: "Print",
    year: "2025",
    shortDescription:
      "A premium print collection combining invitations, stationery and promotional materials into one visual system.",
    details: {
      sector: "Lifestyle",
      scope: "Print collection",
      languages: "English",
    },
    coverImage: {
      src: "/images/projects/galleria-print/01-cover.jpg",
      alt: "Embossed Galleria stationery and envelopes in blush and burgundy",
    },
    images: [],
    services: [
      "Print Design",
      "Invitation Design",
      "Stationery",
      "Brochure Design",
      "Packaging",
    ],
    tools: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop"],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
