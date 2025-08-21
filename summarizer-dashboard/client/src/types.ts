export type Summary = {
  provider: 'smmry' | 'local';
  sentences: string[];
  title?: string;
};

export type Preview = {
  title: string;
  description: string;
  image: string;
  author: string;
  publisher: string;
  date: string;
  sourceUrl: string;
  plainText: string;
};

export type IngestResponse = {
  ok: boolean;
  url: string;
  preview: Preview;
  summary: Summary;
};

export type SavedItem = {
  id: string;
  url: string;
  title: string;
  source: string;
  image?: string;
  author?: string;
  date?: string;
  summary?: string;
  category: string;
  status: 'wishlist' | 'reading' | 'done';
  createdAt: number;
  notes?: string;
};
