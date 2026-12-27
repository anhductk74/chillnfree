export type Story = {
  id: string;
  title: string;
  slug: string;
  description: string;
  cover_image_url: string | null;
  author_name: string;
  status: "published" | "draft";
  is_featured: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Chapter = {
  id: string;
  story_id: string;
  chapter_number: number;
  title: string;
  slug: string;
  content: string;
  status: "published" | "draft";
  published_at: string | null;
  updated_at?: string | null;
};

export type ChapterSummary = Omit<Chapter, "content">;
