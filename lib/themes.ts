// lib/themes.ts
export type AppThemeId =
  | "love-blush"
  | "friendship-bloom"
  | "calm-lagoon"
  | "chill-mist"
  | "broken-dusk"
  | "chaos-sunset"
  | "focus-slate"
  | "cozy-coffee"
  | "gamer-neon"
  | "minimal-cloud";

export type AppTheme = {
  id: AppThemeId;
  label: string;
  emoji: string;
  description: string;
};

export const THEMES: AppTheme[] = [
  {
    id: "love-blush",
    label: "Love",
    emoji: "💗",
    description: "Soft, romantic, crushy pinks & peaches.",
  },
  {
    id: "friendship-bloom",
    label: "Friendship",
    emoji: "🫶",
    description: "Bright, social, sunny colors for group chats.",
  },
  {
    id: "calm-lagoon",
    label: "Calm",
    emoji: "🧘‍♀️",
    description: "Teal lagoon vibes for anxiety-free scrolling.",
  },
  {
    id: "chill-mist",
    label: "Chill",
    emoji: "🫧",
    description: "Misty lilac & aqua for low-energy days.",
  },
  {
    id: "broken-dusk",
    label: "Broken",
    emoji: "🖤",
    description: "Moody dusk for heartbreak & overthinking.",
  },
  {
    id: "chaos-sunset",
    label: "Chaos",
    emoji: "🔥",
    description: "Loud orange & purple for drama and hype.",
  },
  {
    id: "focus-slate",
    label: "Focus",
    emoji: "🎧",
    description: "Muted teal & slate for deep work and study.",
  },
  {
    id: "cozy-coffee",
    label: "Cozy",
    emoji: "☕",
    description: "Warm browns & cream for comfy late nights.",
  },
  {
    id: "gamer-neon",
    label: "Gamer",
    emoji: "🎮",
    description: "Dark with neon cyan & magenta highlights.",
  },
  {
    id: "minimal-cloud",
    label: "Minimal",
    emoji: "☁️",
    description: "Ultra clean, almost-white with soft blue.",
  },
];

export const DEFAULT_THEME: AppThemeId = "calm-lagoon";
