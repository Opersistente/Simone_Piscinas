export interface BlogFrontmatter {
  title: string;
  slug: string;
  description: string;
  date: string;
  tags: string[];
  coverIcon: string;
}

export interface BlogPost extends BlogFrontmatter {
  content: string;
  readingTimeMinutes: number;
}
