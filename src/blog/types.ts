export type BlogHeading = {
  id: string;
  text: string;
  depth: number;
};

export type BlogPost = {
  title: string;
  titleEn?: string;
  date: string;
  description: string;
  descriptionEn?: string;
  tags: string[];
  tagsEn?: string[];
  html: string;
  headings: BlogHeading[];
};
