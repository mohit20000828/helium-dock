export interface Instrument {
  id: string;
  name: string;
  emoji: string;
  description: string;
  category:
    | "classical"
    | "percussion"
    | "string"
    | "wind"
    | "electronic"
    | "voice";
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: bigint | string;
  author: string;
  content?: string;
}

export interface Lesson {
  id: string;
  title: string;
  slug: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  instrument?: string;
  duration?: string;
}

export interface PracticeSession {
  instrument: string;
  duration: bigint | number;
  date: bigint | string;
}

export interface SEOMeta {
  title: string;
  description: string;
  url: string;
  ogImage?: string;
}

export type NoteSequence = {
  note: string;
  time: number;
  duration: number;
}[];
