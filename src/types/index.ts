export type Source = {
  name: string;
  summary: string;
  url?: string;
  time: string;
};

export type Signal = {
  id: string;
  title: string;
  location: string;
  coords: { lat: number; lon: number };
  severity: 1 | 2 | 3 | 4 | 5;
  peopleAffected: number;
  impactScore: number;
  tags: string[];
  summary: string;
  sources: Source[];
  updated: string;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
};
