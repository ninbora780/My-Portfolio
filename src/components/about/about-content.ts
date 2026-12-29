export type JourneyVisual =
  | {
      kind: "photo";
      src: string;
      alt: string;
      /** CSS aspect-ratio value matching the source photo so nothing gets cropped. */
      aspectRatio: string;
      fit: "cover" | "contain";
    }
  | {
      kind: "placeholder";
      alt: string;
      aspectRatio: string;
    }
  | { kind: "graduation-art" };

export type JourneyIcon = "school" | "trophy" | "star";

export type JourneyStatus = "completed" | "in-progress" | "future";

export interface JourneyStage {
  title: string;
  /** Suffix of the title rendered in the crimson accent. */
  titleAccent: string;
  period: string;
  timeframe?: string;
  description: string;
  status?: JourneyStatus;
  technologies?: string[];
  icon: JourneyIcon;
  visual: JourneyVisual;
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    title: "High School",
    titleAccent: "School",
    period: "",
    timeframe: "2012 - 2025",
    description:
      "My journey began in high school, where I started exploring my interests and thinking about what I wanted to do next. One experience I still remember is my final year, Grade 12, which was full of unforgettable memories with my friends. That last year taught me about love, studying, and the beauty of life, and it made me curious about my next step.",
    status: "completed",
    icon: "school",
    visual: {
      kind: "photo",
      src: "/images/about-school-group.webp",
      alt: "Group photo of my high school classmates and me outside our classroom",
      aspectRatio: "950 / 495",
      fit: "contain",
    },
  },
  {
    title: "Achievement",
    titleAccent: "ment",
    period: "Graduated grade A",
    timeframe: "2025 - 2026",
    description:
      "Graduated from Grade 12 with Grade A in the Baccalaureate exam. A proud moment that reflects my hard work and dedication. Started exploring programming and discovering my interest in building websites and technology.",
    status: "completed",
    icon: "trophy",
    visual: {
      kind: "photo",
      src: "/images/graduation-achievement.jpg",
      alt: "Graduation photo celebrating a Grade A result in the Grade 12 Baccalaureate exam",
      aspectRatio: "1371 / 1147",
      fit: "cover",
    },
  },
  {
    title: "Foundation · ISTAD",
    titleAccent: "ISTAD",
    period: "6th Generation · 2026",
    description:
      "Expanded my knowledge of web development with ReactJS, Java, JDBC, and PostgreSQL while working on practical projects with my classmates.",
    status: "completed",
    technologies: ["ReactJS", "Java", "JDBC", "PostgreSQL"],
    icon: "school",
    visual: {
      kind: "placeholder",
      aspectRatio: "4 / 3",
      alt: "Placeholder for a Foundation · ISTAD photo",
    },
  },
  {
    title: "Bachelor's Degree · ISTAD",
    titleAccent: "ISTAD",
    period: "2026 – Present",
    description:
      "Continuing my software development journey, strengthening my full-stack skills and building larger real-world projects.",
    status: "in-progress",
    technologies: ["Java", "Spring", "React", "Next.js", "PostgreSQL", "DBeaver"],
    icon: "school",
    visual: {
      kind: "placeholder",
      aspectRatio: "4 / 3",
      alt: "Placeholder for a Bachelor's Degree · ISTAD photo",
    },
  },
  {
    title: "My Next Chapter",
    titleAccent: "Chapter",
    period: "",
    description:
      "Keep learning, build meaningful applications, contribute to real projects, and grow into a professional full-stack developer.",
    status: "future",
    icon: "star",
    visual: {
      kind: "placeholder",
      aspectRatio: "4 / 3",
      alt: "Placeholder for a My Next Chapter photo",
    },
  },
  {
    title: "The Next Step",
    titleAccent: "Step",
    period: "Next chapter",
    description:
      "With the lessons and experiences from high school, I am ready to take the next step in my educational journey and pursue my dreams.",
    icon: "star",
    visual: { kind: "graduation-art" },
  },
];

// Add full profile URLs here when they are available. Empty values show a placeholder.
export const ABOUT_SOCIAL_LINKS = {
  facebook: "",
  tiktok: "",
  instagram: "",
  email: "ninbora780@gmail.com",
};
