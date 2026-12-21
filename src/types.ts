export interface ResearchProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  methods: string[];
  image: string;
  imageAlt: string;
  summary: string;
  designDetails: string;
  impact: string;
  sortOrder?: number;
  createdAt?: string;
}

export interface Publication {
  id: string;
  type: string;
  year: string;
  venue: string;
  title: string;
  authors: string;
  citation: string;
  tags: string[];
  sortOrder?: number;
  createdAt?: string;
}

export interface ResearchDesign {
  id: string;
  number: string;
  title: string;
  lead: string;
  description: string;
  tools: string[];
  exampleProject: string;
  sortOrder?: number;
  createdAt?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string[];
  coverImage: string;
  isPublished: boolean;
  publishedAt: string | null;
  createdAt?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  // ...your other fields...
  updatedAt?: string; // <-- Add this line
}
