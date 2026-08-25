export type Locale = "pt" | "en";

export type MilestoneKind = "clinical" | "research" | "education" | "distinction";

export interface Milestone {
  id: string;
  period: string;
  kind: MilestoneKind;
  title: string;
  institution: string;
  body: string;
  /** Pulled forward in the UI as the emblematic entry of the whole path. */
  featured?: boolean;
  ongoing?: boolean;
}

export interface Discipline {
  id: string;
  index: string;
  title: string;
  summary: string;
  items: string[];
}

export interface LocaleContent {
  meta: { title: string; description: string };
  nav: { label: string; href: string }[];
  hero: {
    eyebrow: string;
    given: string;
    family: string;
    statement: string;
    place: string;
    scroll: string;
    cv: string;
    stats: { value: string; label: string }[];
  };
  manifesto: { index: string; label: string; lines: string[]; body: string[] };
  timeline: {
    index: string;
    label: string;
    heading: string;
    kinds: Record<MilestoneKind, string>;
    ongoing: string;
    hint: string;
    items: Milestone[];
  };
  disciplines: { index: string; label: string; heading: string; items: Discipline[] };
  contact: {
    index: string;
    label: string;
    heading: string;
    body: string;
    linkedin: string;
    cv: string;
    email: string;
  };
}
