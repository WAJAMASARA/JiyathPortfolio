/**
 * Central site configuration and asset path helpers.
 * Automatically honors NEXT_PUBLIC_BASE_PATH when deploying under a subpath
 * (e.g. GitHub Pages at /JiyathPortfolio), and uses "" for root deployments (e.g. Vercel).
 */

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export const SITE_CONFIG = {
  name: "Jiyath Amasara",
  brandFirst: "Jiyath",
  brandLast: "Amasara",
  title: "Jiyath Amasara | Software Engineer & Full-Stack Developer",
  description:
    "Interactive 3D portfolio of Jiyath Amasara — Software Engineer specializing in full-stack systems, cloud-native architecture, agentic AI, and secure web engineering.",
  location: "Colombo, Sri Lanka",
  cvDisplayName: "Jiyath_Amasara_CV.pdf",
  cartoonWaveImagePath: withBasePath("/images/cartoon-wave.webp"),
  socialLinks: {
    github: "https://github.com/WAJAMASARA",
    linkedin: "https://www.linkedin.com/in/jiyath-amasara/",
    leetcode: "https://leetcode.com/u/WAJ_AMASARA/",
    stackoverflow: "https://stackoverflow.com/users/24306402/w-a-j-amasara",
    microsoftLearn: "https://learn.microsoft.com/en-us/users/wajamasara-5731/",
    youtube: "https://www.youtube.com/@WAJAmasara",
    hackerrank: "https://www.hackerrank.com/profile/wajamasara",
  },
} as const;
