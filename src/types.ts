export type Category = "Career" | "Industry" | "Technical" | "Academic";
export type SortKey = "newest" | "oldest" | "az" | "za";

export interface Speaker {
  name: string;
  credentials: string;
}

export interface Material {
  label: string;
  href: string;
}

export interface Activity {
  id: string;
  title: string;
  /** ISO date, yyyy-mm-dd, so string sorting works. */
  date: string;
  category: Category;
  recap: string;
  speakers: Speaker[];
  photos: string[];
  youtubeId?: string;
  materials?: Material[];
  /** Marks placeholder records that ship with the site until real events are added. */
  demo?: boolean;
}

export interface ToolLink {
  title: string;
  description: string;
  href: string;
  licence: string;
}

export interface Department {
  code: string;
  name: string;
  programmes: string[];
}

export interface ClubGroup {
  title: string;
  note: string;
  clubs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Album {
  title: string;
  caption: string;
}

export interface SponsorTier {
  tier: string;
  slots: number;
}
