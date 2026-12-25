import type { IconName } from "@/components/ui/Icon";

/**
 * Every learner section, in one place: the dashboard and the menu both read
 * this list, so a finished page can never be left without a way in.
 * Titles and descriptions: messages `sections.<key>.title / .body`.
 */
export const SECTION_GROUPS = [
  {
    key: "study",
    items: [
      { key: "path", href: "/path", icon: "path" },
      { key: "vocabulary", href: "/vocabulary", icon: "cards" },
      { key: "grammar", href: "/grammar", icon: "grammar" },
      { key: "academic", href: "/academic", icon: "book" },
      { key: "teacher", href: "/teacher", icon: "teacher" },
      { key: "resources", href: "/resources", icon: "globe" },
    ],
  },
  {
    key: "train",
    items: [
      { key: "practiceLab", href: "/practice-lab", icon: "target" },
      { key: "speech", href: "/speech", icon: "mic" },
      { key: "listening", href: "/listening", icon: "headphones" },
      { key: "writing", href: "/writing", icon: "pen" },
      { key: "tutor", href: "/tutor", icon: "chat" },
      { key: "exam", href: "/exam", icon: "exam" },
    ],
  },
  {
    key: "track",
    items: [
      { key: "progress", href: "/progress", icon: "chart" },
      { key: "review", href: "/practice", icon: "refresh" },
      { key: "achievements", href: "/achievements", icon: "trophy" },
      { key: "realLife", href: "/real-life", icon: "globe" },
      { key: "profile", href: "/profile", icon: "user" },
      { key: "settings", href: "/settings", icon: "settings" },
    ],
  },
] as const satisfies readonly {
  key: string;
  items: readonly { key: string; href: string; icon: IconName }[];
}[];

export type SectionKey = (typeof SECTION_GROUPS)[number]["items"][number]["key"];

export const ALL_SECTIONS = SECTION_GROUPS.flatMap((g) => [...g.items]);

/** Shown in the desktop bar. */
export const TOP_SECTIONS: SectionKey[] = ["path", "practiceLab", "vocabulary", "exam"];
/** Shown in the phone tab bar, after Home. */
export const TAB_SECTIONS: SectionKey[] = ["path", "vocabulary", "practiceLab", "exam"];
