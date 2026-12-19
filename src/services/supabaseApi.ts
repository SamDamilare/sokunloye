// import { supabase, isSupabaseConfigured } from "../lib/supabase";

// function ensureClient() {
//   if (!supabase || !isSupabaseConfigured) {
//     throw new Error(
//       "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file."
//     );
//   }
//   return supabase;
// }

// export function normalizeTagList(value) {
//   if (Array.isArray(value)) {
//     return value.map((v) => String(v).trim()).filter(Boolean);
//   }
//   if (typeof value === "string") {
//     return value
//       .split(",")
//       .map((v) => v.trim())
//       .filter(Boolean);
//   }
//   return [];
// }

// function slugId(prefix, text) {
//   const clean = String(text || "")
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-|-$/g, "")
//     .slice(0, 32);
//   const rand = Math.random().toString(36).slice(2, 7);
//   return `${prefix}-${clean || "item"}-${rand}`;
// }

// function mapProjectRow(row) {
//   return {
//     id: row.id,
//     title: row.title,
//     subtitle: row.subtitle || "",
//     category: row.category || "Health & Persuasion",
//     status: row.status || "Ongoing Study",
//     methods: Array.isArray(row.methods) ? row.methods : [],
//     image: row.image_url || "/images/project-weightloss.png",
//     imageAlt: row.image_alt || row.title,
//     summary: row.summary || "",
//     designDetails: row.design_details || "",
//     impact: row.impact || "",
//     sortOrder: row.sort_order ?? 0,
//     createdAt: row.created_at,
//   };
// }

// function mapPublicationRow(row) {
//   return {
//     id: row.id,
//     type: row.type || "Journal Article",
//     year: row.year || "",
//     venue: row.venue || "",
//     title: row.title,
//     authors: row.authors || "",
//     citation: row.citation || "",
//     tags: Array.isArray(row.tags) ? row.tags : [],
//     sortOrder: row.sort_order ?? 0,
//     createdAt: row.created_at,
//   };
// }

// function mapDesignRow(row) {
//   return {
//     id: row.id,
//     number: row.number || "01",
//     title: row.title,
//     lead: row.lead || "",
//     description: row.description || "",
//     tools: Array.isArray(row.tools) ? row.tools : [],
//     exampleProject: row.example_project || "",
//     sortOrder: row.sort_order ?? 0,
//     createdAt: row.created_at,
//   };
// }

// function mapArticleRow(row) {
//   return {
//     id: row.id,
//     title: row.title,
//     slug: row.slug,
//     excerpt: row.excerpt || "",
//     body: row.body || "",
//     category: row.category || "Research Notes",
//     tags: Array.isArray(row.tags) ? row.tags : [],
//     coverImage: row.cover_image_url || "",
//     isPublished: Boolean(row.is_published),
//     publishedAt: row.published_at || null,
//     createdAt: row.created_at,
//   };
// }

// function normalizeSlug(value) {
//   return String(value || "")
//     .normalize("NFKD")
//     .replace(/[\u0300-\u036f]/g, "")
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-|-$/g, "")
//     .slice(0, 200);
// }

// function articlePayload(input) {
//   const title = String(input.title || "").trim();
//   const slug = normalizeSlug(input.slug || title);
//   const excerpt = String(input.excerpt || "").trim();
//   const body = String(input.body || "").trim();
//   if (!title || !slug || !excerpt || !body) {
//     throw new Error("Title, URL slug, summary, and article body are required.");
//   }
//   if (title.length > 180 || slug.length > 200 || excerpt.length > 500 || body.length > 50000) {
//     throw new Error("Please shorten the title, URL slug, summary, or body to fit the field limits.");
//   }
//   return {
//     title,
//     slug,
//     excerpt,
//     body,
//     category: String(input.category || "Research Notes").trim().slice(0, 80),
//     tags: normalizeTagList(input.tags).slice(0, 12),
//     cover_image_url: String(input.coverImage || "").trim().slice(0, 1000),
//     is_published: Boolean(input.isPublished),
//     published_at: input.isPublished ? new Date().toISOString() : null,
//     updated_at: new Date().toISOString(),
//   };
// }

// function mapMessageRow(row) {
//   return {
//     id: row.id,
//     name: row.name,
//     email: row.email,
//     organization: row.organization || "",
//     topic: row.topic || "Research Collaboration",
//     message: row.message,
//     isRead: Boolean(row.is_read),
//     createdAt: row.created_at,
//   };
// }

// // Public Reads
// export async function fetchProjects() {
//   const client = ensureClient();
//   const { data, error } = await client
//     .from("research_projects")
//     .select("*")
//     .order("sort_order", { ascending: true })
//     .order("created_at", { ascending: false });
//   if (error) throw error;
//   return (data || []).map(mapProjectRow);
// }

// export async function fetchPublications() {
//   const client = ensureClient();
//   const { data, error } = await client
//     .from("publications")
//     .select("*")
//     .order("sort_order", { ascending: true })
//     .order("created_at", { ascending: false });
//   if (error) throw error;
//   return (data || []).map(mapPublicationRow);
// }

// export async function fetchDesigns() {
//   const client = ensureClient();
//   const { data, error } = await client
//     .from("research_designs")
//     .select("*")
//     .order("sort_order", { ascending: true })
//     .order("number", { ascending: true });
//   if (error) throw error;
//   return (data || []).map(mapDesignRow);
// }

// export async function fetchArticles() {
//   const client = ensureClient();
//   const { data, error } = await client
//     .from("articles")
//     .select("id,title,slug,excerpt,body,category,tags,cover_image_url,is_published,published_at,created_at")
//     .eq("is_published", true)
//     .order("published_at", { ascending: false });
//   if (error) throw error;
//   return (data || []).map(mapArticleRow);
// }

// export async function fetchDashboardArticles() {
//   const client = ensureClient();
//   const { data, error } = await client
//     .from("articles")
//     .select("id,title,slug,excerpt,body,category,tags,cover_image_url,is_published,published_at,created_at")
//     .order("updated_at", { ascending: false });
//   if (error) throw error;
//   return (data || []).map(mapArticleRow);
// }

// // Research Projects Mutations (Authenticated)
// export async function createProject(input) {
//   const client = ensureClient();
//   const payload = {
//     id: slugId("proj", input.title),
//     title: input.title.trim(),
//     subtitle: (input.subtitle || "").trim(),
//     category: (input.category || "Health & Persuasion").trim(),
//     status: (input.status || "Ongoing Study").trim(),
//     methods: normalizeTagList(input.methods),
//     image_url: (input.image || "/images/project-weightloss.png").trim(),
//     image_alt: (input.imageAlt || input.title).trim(),
//     summary: input.summary.trim(),
//     design_details: (input.designDetails || "").trim(),
//     impact: (input.impact || "").trim(),
//     sort_order: Number(input.sortOrder) || 0,
//   };
//   const { data, error } = await client
//     .from("research_projects")
//     .insert(payload)
//     .select("*")
//     .single();
//   if (error) throw error;
//   return mapProjectRow(data);
// }

// export async function updateProject(id, input) {
//   const client = ensureClient();
//   const payload = {
//     title: input.title.trim(),
//     subtitle: (input.subtitle || "").trim(),
//     category: (input.category || "Health & Persuasion").trim(),
//     status: (input.status || "Ongoing Study").trim(),
//     methods: normalizeTagList(input.methods),
//     image_url: (input.image || "/images/project-weightloss.png").trim(),
//     image_alt: (input.imageAlt || input.title).trim(),
//     summary: input.summary.trim(),
//     design_details: (input.designDetails || "").trim(),
//     impact: (input.impact || "").trim(),
//   };
//   const { data, error } = await client
//     .from("research_projects")
//     .update(payload)
//     .eq("id", id)
//     .select("*")
//     .single();
//   if (error) throw error;
//   return mapProjectRow(data);
// }

// export async function deleteProject(id) {
//   const client = ensureClient();
//   const { error } = await client.from("research_projects").delete().eq("id", id);
//   if (error) throw error;
// }

// // Publications Mutations (Authenticated)
// export async function createPublication(input) {
//   const client = ensureClient();
//   const year = (input.year || String(new Date().getFullYear())).trim();
//   const authors = input.authors.trim();
//   const title = input.title.trim();
//   const venue = input.venue.trim();
//   const citation =
//     (input.citation || "").trim() || `${authors} (${year}). ${title}. ${venue}.`;

//   const payload = {
//     id: slugId("pub", title),
//     type: (input.type || "Journal Article").trim(),
//     year,
//     venue,
//     title,
//     authors,
//     citation,
//     tags: normalizeTagList(input.tags),
//     sort_order: Number(input.sortOrder) || 0,
//   };
//   const { data, error } = await client
//     .from("publications")
//     .insert(payload)
//     .select("*")
//     .single();
//   if (error) throw error;
//   return mapPublicationRow(data);
// }

// export async function updatePublication(id, input) {
//   const client = ensureClient();
//   const year = (input.year || "").trim();
//   const authors = input.authors.trim();
//   const title = input.title.trim();
//   const venue = input.venue.trim();
//   const citation =
//     (input.citation || "").trim() || `${authors} (${year}). ${title}. ${venue}.`;

//   const payload = {
//     type: (input.type || "Journal Article").trim(),
//     year,
//     venue,
//     title,
//     authors,
//     citation,
//     tags: normalizeTagList(input.tags),
//   };
//   const { data, error } = await client
//     .from("publications")
//     .update(payload)
//     .eq("id", id)
//     .select("*")
//     .single();
//   if (error) throw error;
//   return mapPublicationRow(data);
// }

// export async function deletePublication(id) {
//   const client = ensureClient();
//   const { error } = await client.from("publications").delete().eq("id", id);
//   if (error) throw error;
// }

// // Research Designs Mutations (Authenticated)
// export async function createDesign(input) {
//   const client = ensureClient();
//   const payload = {
//     id: slugId("design", input.title),
//     number: (input.number || "05").trim(),
//     title: input.title.trim(),
//     lead: (input.lead || "").trim(),
//     description: input.description.trim(),
//     tools: normalizeTagList(input.tools),
//     example_project: (input.exampleProject || "").trim(),
//     sort_order: Number(input.sortOrder) || 10,
//   };
//   const { data, error } = await client
//     .from("research_designs")
//     .insert(payload)
//     .select("*")
//     .single();
//   if (error) throw error;
//   return mapDesignRow(data);
// }

// export async function updateDesign(id, input) {
//   const client = ensureClient();
//   const payload = {
//     number: (input.number || "01").trim(),
//     title: input.title.trim(),
//     lead: (input.lead || "").trim(),
//     description: input.description.trim(),
//     tools: normalizeTagList(input.tools),
//     example_project: (input.exampleProject || "").trim(),
//   };
//   const { data, error } = await client
//     .from("research_designs")
//     .update(payload)
//     .eq("id", id)
//     .select("*")
//     .single();
//   if (error) throw error;
//   return mapDesignRow(data);
// }

// export async function deleteDesign(id) {
//   const client = ensureClient();
//   const { error } = await client.from("research_designs").delete().eq("id", id);
//   if (error) throw error;
// }

// // Articles (public reads are restricted to published entries by RLS)
// export async function createArticle(input) {
//   const client = ensureClient();
//   const payload = articlePayload(input);
//   const { data, error } = await client
//     .from("articles")
//     .insert({ id: slugId("article", payload.slug), ...payload })
//     .select("id,title,slug,excerpt,body,category,tags,cover_image_url,is_published,published_at,created_at")
//     .single();
//   if (error) throw error;
//   return mapArticleRow(data);
// }

// export async function updateArticle(id, input) {
//   const client = ensureClient();
//   const payload = articlePayload(input);
//   const { data, error } = await client
//     .from("articles")
//     .update(payload)
//     .eq("id", id)
//     .select("id,title,slug,excerpt,body,category,tags,cover_image_url,is_published,published_at,created_at")
//     .single();
//   if (error) throw error;
//   return mapArticleRow(data);
// }

// export async function deleteArticle(id) {
//   const client = ensureClient();
//   const { error } = await client.from("articles").delete().eq("id", id);
//   if (error) throw error;
// }

// // Contact Messages (Public insert, Authenticated read/update/delete)
// export async function submitContactMessage(input) {
//   const client = ensureClient();
//   const { error } = await client.from("contact_messages").insert({
//     name: input.name.trim(),
//     email: input.email.trim(),
//     organization: (input.organization || "").trim(),
//     topic: (input.topic || "Research Collaboration").trim(),
//     message: input.message.trim(),
//   });
//   if (error) throw error;
// }

// export async function fetchMessages() {
//   const client = ensureClient();
//   const { data, error } = await client
//     .from("contact_messages")
//     .select("*")
//     .order("created_at", { ascending: false });
//   if (error) throw error;
//   return (data || []).map(mapMessageRow);
// }

// export async function toggleMessageRead(id, isRead) {
//   const client = ensureClient();
//   const { data, error } = await client
//     .from("contact_messages")
//     .update({ is_read: isRead })
//     .eq("id", id)
//     .select("*")
//     .single();
//   if (error) throw error;
//   return mapMessageRow(data);
// }

// export async function deleteMessage(id) {
//   const client = ensureClient();
//   const { error } = await client.from("contact_messages").delete().eq("id", id);
//   if (error) throw error;
// }

import { supabase } from "../lib/supabase";
import { isSupabaseConfigured } from "../lib/supabase";

/* ------------------------------------------------------------------ */
/* Types used by your components                                       */
/* ------------------------------------------------------------------ */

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
  sortOrder: number;
  createdAt: string;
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
  sortOrder: number;
  createdAt: string;
}

export interface ResearchDesign {
  id: string;
  number: string;
  title: string;
  lead: string;
  description: string;
  tools: string[];
  exampleProject: string;
  sortOrder: number;
  createdAt: string;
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
  createdAt: string;
  updatedAt: string;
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

/* Form shapes: list fields arrive as comma-separated strings */
type ListInput = string | string[];

export interface ProjectForm {
  title: string;
  subtitle: string;
  category: string;
  status: string;
  methods: ListInput;
  image: string;
  imageAlt: string;
  summary: string;
  designDetails: string;
  impact: string;
}

export interface PublicationForm {
  title: string;
  authors: string;
  year: string;
  type: string;
  venue: string;
  citation: string;
  tags: ListInput;
}

export interface DesignForm {
  number: string;
  title: string;
  lead: string;
  description: string;
  tools: ListInput;
  exampleProject: string;
}

export interface ArticleForm {
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  tags: ListInput;
  coverImage: string;
  isPublished: boolean;
}

export interface ContactForm {
  name: string;
  email: string;
  organization?: string;
  topic?: string;
  message: string;
}

/* ------------------------------------------------------------------ */
/* Database row shapes (snake_case, as in schema.sql)                  */
/* ------------------------------------------------------------------ */

interface ProjectRow {
  id: string;
  title: string;
  subtitle: string | null;
  category: string;
  status: string;
  methods: string[] | null;
  image_url: string | null;
  image_alt: string | null;
  summary: string;
  design_details: string | null;
  impact: string | null;
  sort_order: number;
  created_at: string;
}

interface PublicationRow {
  id: string;
  type: string;
  year: string;
  venue: string;
  title: string;
  authors: string;
  citation: string;
  tags: string[] | null;
  sort_order: number;
  created_at: string;
}

interface DesignRow {
  id: string;
  number: string;
  title: string;
  lead: string | null;
  description: string;
  tools: string[] | null;
  example_project: string | null;
  sort_order: number;
  created_at: string;
}

interface ArticleRow {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  tags: string[] | null;
  cover_image_url: string;
  is_published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

interface MessageRow {
  id: string;
  name: string;
  email: string;
  organization: string | null;
  topic: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

type DbError = { message?: string; code?: string } | null;

function ensureClient() {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error(
      "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file."
    );
  }
  return supabase;
}

const toList = (value: ListInput | null | undefined): string[] => {
  if (Array.isArray(value)) return value;
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const slugify = (text: string): string =>
  String(text ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

// projects / publications / designs / articles use a text primary key
// with no default, so we generate one.
const makeId = (prefix: string, text: string): string =>
  `${prefix}-${slugify(text) || "item"}-${Math.random().toString(36).slice(2, 7)}`;

function fail(error: DbError, fallback: string): void {
  if (error) throw new Error(error.message || fallback);
}

// With RLS, an unauthorised update/delete affects 0 rows without an error.
function requireRows(data: unknown[] | null, action: string): void {
  if (!data || data.length === 0) {
    throw new Error(`Could not ${action}. Please make sure you are signed in.`);
  }
}

async function nextSortOrder(table: string): Promise<number> {
  const { data, error } = await ensureClient()
    .from(table)
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1);
  fail(error, "Could not read sort order.");
  return (
    ((data?.[0] as { sort_order?: number } | undefined)?.sort_order ?? 0) + 1
  );
}

/* ------------------------------------------------------------------ */
/* Row <-> component mappers                                           */
/* ------------------------------------------------------------------ */

const projectFromRow = (r: ProjectRow): ResearchProject => ({
  id: r.id,
  title: r.title,
  subtitle: r.subtitle ?? "",
  category: r.category,
  status: r.status,
  methods: r.methods ?? [],
  image: r.image_url ?? "",
  imageAlt: r.image_alt ?? "",
  summary: r.summary,
  designDetails: r.design_details ?? "",
  impact: r.impact ?? "",
  sortOrder: r.sort_order,
  createdAt: r.created_at,
});

const projectToRow = (f: ProjectForm) => ({
  title: f.title.trim(),
  subtitle: f.subtitle?.trim() || "",
  category: f.category?.trim() || "Health & Persuasion",
  status: f.status?.trim() || "Ongoing Study",
  methods: toList(f.methods),
  image_url: f.image?.trim() || "/images/project-weightloss.png",
  image_alt: f.imageAlt?.trim() || f.title.trim(),
  summary: f.summary.trim(),
  design_details: f.designDetails?.trim() || "",
  impact: f.impact?.trim() || "",
});

const publicationFromRow = (r: PublicationRow): Publication => ({
  id: r.id,
  type: r.type,
  year: r.year,
  venue: r.venue,
  title: r.title,
  authors: r.authors,
  citation: r.citation,
  tags: r.tags ?? [],
  sortOrder: r.sort_order,
  createdAt: r.created_at,
});

const publicationToRow = (f: PublicationForm) => {
  const year = f.year?.trim() || "2026";
  return {
    type: f.type || "Journal Article",
    year,
    venue: f.venue.trim(),
    title: f.title.trim(),
    authors: f.authors.trim(),
    citation:
      f.citation?.trim() ||
      `${f.authors.trim()} (${year}). ${f.title.trim()}. ${f.venue.trim()}.`,
    tags: toList(f.tags),
  };
};

const designFromRow = (r: DesignRow): ResearchDesign => ({
  id: r.id,
  number: r.number,
  title: r.title,
  lead: r.lead ?? "",
  description: r.description,
  tools: r.tools ?? [],
  exampleProject: r.example_project ?? "",
  sortOrder: r.sort_order,
  createdAt: r.created_at,
});

const designToRow = (f: DesignForm) => ({
  number: f.number?.trim() || "01",
  title: f.title.trim(),
  lead: f.lead?.trim() || "",
  description: f.description.trim(),
  tools: toList(f.tools),
  example_project: f.exampleProject?.trim() || "",
});

const messageFromRow = (r: MessageRow): ContactMessage => ({
  id: r.id,
  name: r.name,
  email: r.email,
  organization: r.organization ?? "",
  topic: r.topic,
  message: r.message,
  isRead: r.is_read,
  createdAt: r.created_at,
});

const articleFromRow = (r: ArticleRow): Article => ({
  id: r.id,
  title: r.title,
  slug: r.slug,
  excerpt: r.excerpt,
  body: r.body,
  category: r.category,
  tags: r.tags ?? [],
  coverImage: r.cover_image_url,
  isPublished: r.is_published,
  publishedAt: r.published_at,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

const articleToRow = (f: ArticleForm) => ({
  title: f.title.trim(),
  slug: slugify(f.slug || f.title),
  excerpt: f.excerpt.trim(),
  body: f.body,
  category: f.category?.trim() || "Research Notes",
  tags: toList(f.tags),
  cover_image_url: f.coverImage?.trim() || "",
  is_published: Boolean(f.isPublished),
});

/* ------------------------------------------------------------------ */
/* Reads                                                               */
/* ------------------------------------------------------------------ */

const ordered = (table: string) =>
  ensureClient()
    .from(table)
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

export async function fetchProjects(): Promise<ResearchProject[]> {
  const { data, error } = await ordered("research_projects");
  fail(error, "Could not load projects.");
  return (data as ProjectRow[]).map(projectFromRow);
}

export async function fetchPublications(): Promise<Publication[]> {
  const { data, error } = await ordered("publications");
  fail(error, "Could not load publications.");
  return (data as PublicationRow[]).map(publicationFromRow);
}

export async function fetchDesigns(): Promise<ResearchDesign[]> {
  const { data, error } = await ordered("research_designs");
  fail(error, "Could not load research designs.");
  return (data as DesignRow[]).map(designFromRow);
}

// Anonymous visitors only receive published articles (enforced by RLS)
export async function fetchArticles(): Promise<Article[]> {
  const { data, error } = await ensureClient()
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });
  fail(error, "Could not load articles.");
  return (data as ArticleRow[]).map(articleFromRow);
}

export async function fetchArticleBySlug(
  slug: string,
): Promise<Article | null> {
  const { data, error } = await ensureClient()
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  fail(error, "Could not load article.");
  return data ? articleFromRow(data as ArticleRow) : null;
}

// Dashboard only (requires sign-in)
export async function fetchMessages(): Promise<ContactMessage[]> {
  const { data, error } = await ensureClient()
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  fail(error, "Could not load messages.");
  return (data as MessageRow[]).map(messageFromRow);
}

export interface PortfolioData {
  projects: ResearchProject[];
  publications: Publication[];
  designs: ResearchDesign[];
  articles: Article[];
}

export async function fetchPortfolioData(): Promise<PortfolioData> {
  const [projects, publications, designs, articles] = await Promise.all([
    fetchProjects(),
    fetchPublications(),
    fetchDesigns(),
    fetchArticles(),
  ]);
  return { projects, publications, designs, articles };
}

export interface DashboardData extends PortfolioData {
  messages: ContactMessage[];
}

export async function fetchDashboardData(): Promise<DashboardData> {
  const [portfolio, messages] = await Promise.all([
    fetchPortfolioData(),
    fetchMessages(),
  ]);
  return { ...portfolio, messages };
}

export async function fetchDashboardArticles(): Promise<Article[]> {
  const { data, error } = await ensureClient()
    .from("articles")
    .select("*")
    .order("updated_at", { ascending: false });
  fail(error, "Could not load dashboard articles.");
  return (data as ArticleRow[]).map(articleFromRow);
}

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export async function createProject(
  form: ProjectForm,
): Promise<ResearchProject> {
  const row = {
    id: makeId("project", form.title),
    sort_order: await nextSortOrder("research_projects"),
    ...projectToRow(form),
  };
  const { data, error } = await ensureClient()
    .from("research_projects")
    .insert(row)
    .select();
  fail(error, "Could not create project.");
  requireRows(data, "create the project");
  return projectFromRow((data as ProjectRow[])[0]);
}

export async function updateProject(
  id: string,
  form: ProjectForm,
): Promise<ResearchProject> {
  const { data, error } = await ensureClient()
    .from("research_projects")
    .update(projectToRow(form))
    .eq("id", id)
    .select();
  fail(error, "Could not update project.");
  requireRows(data, "update the project");
  return projectFromRow((data as ProjectRow[])[0]);
}

export async function deleteProject(id: string): Promise<void> {
  const { data, error } = await ensureClient()
    .from("research_projects")
    .delete()
    .eq("id", id)
    .select();
  fail(error, "Could not delete project.");
  requireRows(data, "delete the project");
}

/* ------------------------------------------------------------------ */
/* Publications                                                        */
/* ------------------------------------------------------------------ */

export async function createPublication(
  form: PublicationForm,
): Promise<Publication> {
  const row = {
    id: makeId("pub", form.title),
    sort_order: await nextSortOrder("publications"),
    ...publicationToRow(form),
  };
  const { data, error } = await ensureClient()
    .from("publications")
    .insert(row)
    .select();
  fail(error, "Could not create publication.");
  requireRows(data, "create the publication");
  return publicationFromRow((data as PublicationRow[])[0]);
}

export async function updatePublication(
  id: string,
  form: PublicationForm,
): Promise<Publication> {
  const { data, error } = await ensureClient()
    .from("publications")
    .update(publicationToRow(form))
    .eq("id", id)
    .select();
  fail(error, "Could not update publication.");
  requireRows(data, "update the publication");
  return publicationFromRow((data as PublicationRow[])[0]);
}

export async function deletePublication(id: string): Promise<void> {
  const { data, error } = await ensureClient()
    .from("publications")
    .delete()
    .eq("id", id)
    .select();
  fail(error, "Could not delete publication.");
  requireRows(data, "delete the publication");
}

/* ------------------------------------------------------------------ */
/* Research designs                                                    */
/* ------------------------------------------------------------------ */

export async function createDesign(form: DesignForm): Promise<ResearchDesign> {
  const row = {
    id: makeId("design", form.title),
    sort_order: await nextSortOrder("research_designs"),
    ...designToRow(form),
  };
  const { data, error } = await ensureClient()
    .from("research_designs")
    .insert(row)
    .select();
  fail(error, "Could not create research design.");
  requireRows(data, "create the research design");
  return designFromRow((data as DesignRow[])[0]);
}

export async function updateDesign(
  id: string,
  form: DesignForm,
): Promise<ResearchDesign> {
  const { data, error } = await ensureClient()
    .from("research_designs")
    .update(designToRow(form))
    .eq("id", id)
    .select();
  fail(error, "Could not update research design.");
  requireRows(data, "update the research design");
  return designFromRow((data as DesignRow[])[0]);
}

export async function deleteDesign(id: string): Promise<void> {
  const { data, error } = await ensureClient()
    .from("research_designs")
    .delete()
    .eq("id", id)
    .select();
  fail(error, "Could not delete research design.");
  requireRows(data, "delete the research design");
}

/* ------------------------------------------------------------------ */
/* Articles                                                            */
/* ------------------------------------------------------------------ */

const SLUG_TAKEN = "That URL slug is already used. Please choose another.";

export async function createArticle(form: ArticleForm): Promise<Article> {
  const row = articleToRow(form);
  const { data, error } = await ensureClient()
    .from("articles")
    .insert({
      id: makeId("article", form.title),
      ...row,
      published_at: row.is_published ? new Date().toISOString() : null,
    })
    .select();
  if (error?.code === "23505") throw new Error(SLUG_TAKEN);
  fail(error, "Could not create article.");
  requireRows(data, "create the article");
  return articleFromRow((data as ArticleRow[])[0]);
}

export async function updateArticle(
  id: string,
  form: ArticleForm,
): Promise<Article> {
  const row = articleToRow(form);

  // Keep the original publish date; set it the first time an article goes live
  const { data: existing } = await ensureClient()
    .from("articles")
    .select("published_at")
    .eq("id", id)
    .maybeSingle();
  const publishedAt = row.is_published
    ? (existing as { published_at: string | null } | null)?.published_at ||
      new Date().toISOString()
    : null;

  const { data, error } = await ensureClient()
    .from("articles")
    .update({
      ...row,
      published_at: publishedAt,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select();
  if (error?.code === "23505") throw new Error(SLUG_TAKEN);
  fail(error, "Could not update article.");
  requireRows(data, "update the article");
  return articleFromRow((data as ArticleRow[])[0]);
}

export async function deleteArticle(id: string): Promise<void> {
  const { data, error } = await ensureClient()
    .from("articles")
    .delete()
    .eq("id", id)
    .select();
  fail(error, "Could not delete article.");
  requireRows(data, "delete the article");
}

/* ------------------------------------------------------------------ */
/* Contact messages                                                    */
/* ------------------------------------------------------------------ */

// Anonymous visitors may INSERT but not SELECT, so no .select() here.
export async function submitContactMessage(form: ContactForm): Promise<void> {
  const { error } = await ensureClient().from("contact_messages").insert({
    name: form.name.trim(),
    email: form.email.trim(),
    organization: form.organization?.trim() || "",
    topic: form.topic?.trim() || "Research Collaboration",
    message: form.message.trim(),
  });
  fail(error, "Could not send your message. Please try again.");
}

export async function toggleMessageRead(
  id: string,
  isRead: boolean,
): Promise<void> {
  const { data, error } = await ensureClient()
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id)
    .select();
  fail(error, "Could not update message.");
  requireRows(data, "update the message");
}

export async function deleteMessage(id: string): Promise<void> {
  const { data, error } = await ensureClient()
    .from("contact_messages")
    .delete()
    .eq("id", id)
    .select();
  fail(error, "Could not delete message.");
  requireRows(data, "delete the message");
}
