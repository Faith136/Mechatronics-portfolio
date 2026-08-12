export interface Project {
  slug: string;
  title: string;
  description: string;
  coverImage: string;

  year?: string;
  role?: string;
  category?: string;

  overview?: string;
  challenge?: string;
  designProcess?: string;
  implementation?: string;
  mechanicalDesign?: string;
  testing?: string;
  results?: string;

  tools?: string[];
  images?: string[];
}