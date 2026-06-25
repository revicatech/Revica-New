export type Project = {
  _id: string;
  title: string;
  slug: string;
  category: string;
  year?: string;
  image: string;
  alt?: string;
  number?: string;
  featured: boolean;
  visible: boolean;
  description?: string;
  order: number;
  // Detail page fields
  client?: string;
  role?: string;
  deliverables?: string[];
  gallery?: string[];
  overview?: string;
  challenge?: string;
  solution?: string;
  link?: string;
};

export type Service = {
  _id: string;
  title: string;
  slug: string;
  number?: string;
  namePlain?: string;
  nameItalic?: string;
  description: string;
  longDescription?: string;
  tags: string[];
  capabilities: string[];
  image: string;
  alt?: string;
  order: number;
  visible: boolean;
};

export type BlogPost = {
  _id: string;
  title: string;
  slug: string;
  category: "Technology" | "Development" | "Design" | "AI" | "Other";
  image: string;
  alt?: string;
  excerpt: string;
  content?: string;
  readTime?: string;
  date: string;
  published: boolean;
};

export type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  service?: string;
  message: string;
};

export type Submission = {
  _id: string;
  name: string;
  email: string;
  company?: string;
  service?: string;
  message: string;
  status: "new" | "read" | "archived";
  createdAt: string;
  updatedAt: string;
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "admin";
};
