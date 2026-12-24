// import { useState } from "react";
// import { FileText, Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
// import {
//   createArticle,
//   deleteArticle,
//   updateArticle,
// } from "../../services/supabaseApi";
// import type { FormEvent } from "react";
// import type { Article } from "../../types";

// const emptyArticle = {
//   title: "",
//   slug: "",
//   excerpt: "",
//   body: "",
//   category: "Research Notes",
//   tags: "",
//   coverImage: "",
//   isPublished: false,
// };

// function articleForm(article: Article) {
//   return {
//     title: article.title,
//     slug: article.slug,
//     excerpt: article.excerpt || "",
//     body: article.body || "",
//     category: article.category || "Research Notes",
//     tags: (article.tags || []).join(", "),
//     coverImage: article.coverImage || "",
//     isPublished: Boolean(article.isPublished),
//   };
// }

// interface ArticlesManagerProps {
//   articles: Article[];
//   onChanged: () => void | Promise<void>;
// }

// export default function ArticlesManager({ articles, onChanged }: ArticlesManagerProps) {
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [form, setForm] = useState(emptyArticle);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   const resetForm = () => {
//     setEditingId(null);
//     setForm(emptyArticle);
//     setError("");
//   };

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setSaving(true);
//     setError("");
//     try {
//       if (editingId) await updateArticle(editingId, form);
//       else await createArticle(form);
//       resetForm();
//       await onChanged();
//     } catch (cause) {
//       setError(cause instanceof Error ? cause.message : "Could not save this article.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!window.confirm("Delete this article? This cannot be undone.")) return;
//     setError("");
//     try {
//       await deleteArticle(id);
//       if (editingId === id) resetForm();
//       await onChanged();
//     } catch (cause) {
//       setError(cause instanceof Error ? cause.message : "Could not delete this article.");
//     }
//   };

//   return (
//     <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
//       <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-6 lg:col-span-5">
//         <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-3">
//           <div>
//             <p className="font-mono text-[11px] uppercase tracking-widest text-[#0F5C6E]">Editorial desk</p>
//             <h2 className="mt-1 font-serif text-xl font-medium text-[#111827]">{editingId ? "Edit article" : "Write an article"}</h2>
//           </div>
//           {editingId && <button type="button" onClick={resetForm} aria-label="Cancel editing" className="rounded-lg p-2 text-[#475569] hover:bg-[#FAF9F6]"><X className="h-4 w-4" /></button>}
//         </div>

//         <label className="block text-xs font-medium text-[#475569]">Title
//           <input required maxLength={180} value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827] focus:border-[#8C1D24] focus:outline-none" placeholder="A clear, descriptive title" />
//         </label>
//         <label className="block text-xs font-medium text-[#475569]">URL slug
//           <input required maxLength={200} value={form.slug} onChange={(event) => setForm((current) => ({ ...current, slug: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 font-mono text-xs text-[#111827] focus:border-[#8C1D24] focus:outline-none" placeholder="article-title" />
//         </label>
//         <label className="block text-xs font-medium text-[#475569]">Short summary
//           <textarea required maxLength={500} rows={3} value={form.excerpt} onChange={(event) => setForm((current) => ({ ...current, excerpt: event.target.value }))} className="mt-1.5 w-full resize-y rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827] focus:border-[#8C1D24] focus:outline-none" placeholder="A short introduction shown on the portfolio" />
//         </label>
//         <label className="block text-xs font-medium text-[#475569]">Article body
//           <textarea required maxLength={50000} rows={10} value={form.body} onChange={(event) => setForm((current) => ({ ...current, body: event.target.value }))} className="mt-1.5 w-full resize-y rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm leading-relaxed text-[#111827] focus:border-[#8C1D24] focus:outline-none" placeholder="Write your article. Separate paragraphs with a blank line." />
//         </label>
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//           <label className="block text-xs font-medium text-[#475569]">Category
//             <input value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827]" placeholder="Research Notes" />
//           </label>
//           <label className="block text-xs font-medium text-[#475569]">Tags
//             <input value={form.tags} onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827]" placeholder="media, health, trust" />
//           </label>
//         </div>
//         <label className="block text-xs font-medium text-[#475569]">Cover image URL (optional)
//           <input type="url" value={form.coverImage} onChange={(event) => setForm((current) => ({ ...current, coverImage: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827]" placeholder="https://…" />
//         </label>
//         <label className="flex cursor-pointer items-center gap-2 text-sm text-[#334155]">
//           <input type="checkbox" checked={form.isPublished} onChange={(event) => setForm((current) => ({ ...current, isPublished: event.target.checked }))} className="h-4 w-4 accent-[#8C1D24]" />
//           Publish this article on the public site
//         </label>
//         {error && <p role="alert" className="rounded-lg border border-[#8C1D24]/20 bg-[#8C1D24]/10 px-3 py-2 text-sm text-[#8C1D24]">{error}</p>}
//         <button type="submit" disabled={saving} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8C1D24] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#72151B] disabled:opacity-60">
//           {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
//           {saving ? "Saving…" : form.isPublished ? "Save and publish" : "Save draft"}
//         </button>
//       </form>

//       <section aria-label="Existing articles" className="space-y-3 lg:col-span-7">
//         {articles.length === 0 && <div className="rounded-2xl border border-dashed border-[#E6E2DA] bg-white p-8 text-center text-sm text-[#64748B]">Your articles will appear here. Drafts stay private until published.</div>}
//         {articles.map((article) => (
//           <article key={article.id} className="flex flex-col gap-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:flex-row sm:items-start sm:justify-between">
//             <div className="min-w-0">
//               <div className="mb-2 flex flex-wrap items-center gap-2">
//                 <span className="font-mono text-[11px] uppercase tracking-wider text-[#0F5C6E]">{article.category}</span>
//                 <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${article.isPublished ? "bg-[#0F5C6E]/10 text-[#0F5C6E]" : "bg-[#FAF9F6] text-[#64748B]"}`}>{article.isPublished ? "Published" : "Draft"}</span>
//               </div>
//               <h3 className="font-serif text-lg font-medium leading-snug text-[#111827]">{article.title}</h3>
//               <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#475569]">{article.excerpt}</p>
//             </div>
//             <div className="flex shrink-0 items-center gap-2">
//               <button type="button" onClick={() => { setEditingId(article.id); setForm(articleForm(article)); setError(""); }} aria-label={`Edit ${article.title}`} className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#334155] hover:bg-[#FAF9F6]"><Pencil className="h-4 w-4" /></button>
//               <button type="button" onClick={() => handleDelete(article.id)} aria-label={`Delete ${article.title}`} className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#8C1D24] hover:bg-[#8C1D24]/10"><Trash2 className="h-4 w-4" /></button>
//             </div>
//           </article>
//         ))}
//         <div className="flex items-start gap-3 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#475569]"><FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C6E]" /><p>Drafts are visible only after dashboard sign-in. Published articles are available in the website&apos;s Articles section.</p></div>
//       </section>
//     </div>
//   );
// }

// import { useState } from "react";
// import type { FormEvent } from "react";
// import { FileText, Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
// import {
//   createArticle,
//   deleteArticle,
//   updateArticle,
// } from "../../services/supabaseApi";
// import type { Article, ArticleForm } from "../../services/supabaseApi";

// const emptyArticle: ArticleForm = {
//   title: "",
//   slug: "",
//   excerpt: "",
//   body: "",
//   category: "Research Notes",
//   tags: "",
//   coverImage: "",
//   isPublished: false,
// };

// const slugify = (text: string) =>
//   text
//     .toLowerCase()
//     .trim()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "")
//     .slice(0, 60);

// function articleToForm(article: Article): ArticleForm {
//   return {
//     title: article.title,
//     slug: article.slug,
//     excerpt: article.excerpt || "",
//     body: article.body || "",
//     category: article.category || "Research Notes",
//     tags: (article.tags || []).join(", "),
//     coverImage: article.coverImage || "",
//     isPublished: Boolean(article.isPublished),
//   };
// }

// interface ArticlesManagerProps {
//   articles: Article[];
//   onChanged: () => void | Promise<void>;
// }

// export default function ArticlesManager({
//   articles,
//   onChanged,
// }: ArticlesManagerProps) {
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [form, setForm] = useState<ArticleForm>(emptyArticle);
//   const [slugTouched, setSlugTouched] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   const resetForm = () => {
//     setEditingId(null);
//     setForm(emptyArticle);
//     setSlugTouched(false);
//     setError("");
//   };

//   const startEdit = (article: Article) => {
//     setEditingId(article.id);
//     setForm(articleToForm(article));
//     setSlugTouched(true); // never rewrite an existing article's URL automatically
//     setError("");
//   };

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setSaving(true);
//     setError("");
//     try {
//       if (editingId) await updateArticle(editingId, form);
//       else await createArticle(form);
//       resetForm();
//       await onChanged();
//     } catch (cause) {
//       setError(
//         cause instanceof Error ? cause.message : "Could not save this article.",
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!window.confirm("Delete this article? This cannot be undone.")) return;
//     setError("");
//     try {
//       await deleteArticle(id);
//       if (editingId === id) resetForm();
//       await onChanged();
//     } catch (cause) {
//       setError(
//         cause instanceof Error
//           ? cause.message
//           : "Could not delete this article.",
//       );
//     }
//   };

//   const inputBase =
//     "mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827] focus:border-[#8C1D24] focus:outline-none";

//   return (
//     <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
//       <form
//         onSubmit={handleSubmit}
//         className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-6 lg:col-span-5"
//       >
//         <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-3">
//           <div>
//             <p className="font-mono text-[11px] uppercase tracking-widest text-[#0F5C6E]">
//               Editorial desk
//             </p>
//             <h2 className="mt-1 font-serif text-xl font-medium text-[#111827]">
//               {editingId ? "Edit article" : "Write an article"}
//             </h2>
//           </div>
//           {editingId && (
//             <button
//               type="button"
//               onClick={resetForm}
//               aria-label="Cancel editing"
//               className="rounded-lg p-2 text-[#475569] hover:bg-[#FAF9F6]"
//             >
//               <X className="h-4 w-4" />
//             </button>
//           )}
//         </div>

//         <label className="block text-xs font-medium text-[#475569]">
//           Title
//           <input
//             required
//             maxLength={180}
//             value={form.title}
//             onChange={(event) => {
//               const title = event.target.value;
//               setForm((current) => ({
//                 ...current,
//                 title,
//                 slug: slugTouched ? current.slug : slugify(title),
//               }));
//             }}
//             className={inputBase}
//             placeholder="A clear, descriptive title"
//           />
//         </label>

//         <label className="block text-xs font-medium text-[#475569]">
//           URL slug
//           <input
//             required
//             maxLength={200}
//             value={form.slug}
//             onChange={(event) => {
//               setSlugTouched(true);
//               setForm((current) => ({ ...current, slug: event.target.value }));
//             }}
//             className={`${inputBase} font-mono text-xs`}
//             placeholder="article-title"
//           />
//         </label>

//         <label className="block text-xs font-medium text-[#475569]">
//           Short summary
//           <textarea
//             required
//             maxLength={500}
//             rows={3}
//             value={form.excerpt}
//             onChange={(event) =>
//               setForm((current) => ({
//                 ...current,
//                 excerpt: event.target.value,
//               }))
//             }
//             className={`${inputBase} resize-y`}
//             placeholder="A short introduction shown on the portfolio"
//           />
//         </label>

//         <label className="block text-xs font-medium text-[#475569]">
//           Article body
//           <textarea
//             required
//             maxLength={50000}
//             rows={10}
//             value={form.body}
//             onChange={(event) =>
//               setForm((current) => ({ ...current, body: event.target.value }))
//             }
//             className={`${inputBase} resize-y leading-relaxed`}
//             placeholder="Write your article. Separate paragraphs with a blank line."
//           />
//         </label>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//           <label className="block text-xs font-medium text-[#475569]">
//             Category
//             <input
//               value={form.category}
//               onChange={(event) =>
//                 setForm((current) => ({
//                   ...current,
//                   category: event.target.value,
//                 }))
//               }
//               className={inputBase}
//               placeholder="Research Notes"
//             />
//           </label>
//           <label className="block text-xs font-medium text-[#475569]">
//             Tags
//             <input
//               value={
//                 Array.isArray(form.tags) ? form.tags.join(", ") : form.tags
//               }
//               onChange={(event) =>
//                 setForm((current) => ({ ...current, tags: event.target.value }))
//               }
//               className={inputBase}
//               placeholder="media, health, trust"
//             />
//           </label>
//         </div>

//         <label className="block text-xs font-medium text-[#475569]">
//           Cover image URL (optional)
//           <input
//             type="url"
//             value={form.coverImage}
//             onChange={(event) =>
//               setForm((current) => ({
//                 ...current,
//                 coverImage: event.target.value,
//               }))
//             }
//             className={inputBase}
//             placeholder="https://…"
//           />
//         </label>

//         <label className="flex cursor-pointer items-center gap-2 text-sm text-[#334155]">
//           <input
//             type="checkbox"
//             checked={form.isPublished}
//             onChange={(event) =>
//               setForm((current) => ({
//                 ...current,
//                 isPublished: event.target.checked,
//               }))
//             }
//             className="h-4 w-4 accent-[#8C1D24]"
//           />
//           Publish this article on the public site
//         </label>

//         {error && (
//           <p
//             role="alert"
//             className="rounded-lg border border-[#8C1D24]/20 bg-[#8C1D24]/10 px-3 py-2 text-sm text-[#8C1D24]"
//           >
//             {error}
//           </p>
//         )}

//         <button
//           type="submit"
//           disabled={saving}
//           className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8C1D24] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#72151B] disabled:opacity-60"
//         >
//           {saving ? (
//             <Loader2 className="h-4 w-4 animate-spin" />
//           ) : editingId ? (
//             <Save className="h-4 w-4" />
//           ) : (
//             <Plus className="h-4 w-4" />
//           )}
//           {saving
//             ? "Saving…"
//             : form.isPublished
//               ? "Save and publish"
//               : "Save draft"}
//         </button>
//       </form>

//       <section
//         aria-label="Existing articles"
//         className="space-y-3 lg:col-span-7"
//       >
//         {articles.length === 0 && (
//           <div className="rounded-2xl border border-dashed border-[#E6E2DA] bg-white p-8 text-center text-sm text-[#64748B]">
//             Your articles will appear here. Drafts stay private until published.
//           </div>
//         )}

//         {articles.map((article) => (
//           <article
//             key={article.id}
//             className="flex flex-col gap-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:flex-row sm:items-start sm:justify-between"
//           >
//             <div className="min-w-0">
//               <div className="mb-2 flex flex-wrap items-center gap-2">
//                 <span className="font-mono text-[11px] uppercase tracking-wider text-[#0F5C6E]">
//                   {article.category}
//                 </span>
//                 <span
//                   className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
//                     article.isPublished
//                       ? "bg-[#0F5C6E]/10 text-[#0F5C6E]"
//                       : "bg-[#FAF9F6] text-[#64748B]"
//                   }`}
//                 >
//                   {article.isPublished ? "Published" : "Draft"}
//                 </span>
//               </div>
//               <h3 className="font-serif text-lg font-medium leading-snug text-[#111827]">
//                 {article.title}
//               </h3>
//               <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#475569]">
//                 {article.excerpt}
//               </p>
//               <p className="mt-1 font-mono text-[11px] text-[#94A3B8]">
//                 /articles/{article.slug}
//               </p>
//             </div>
//             <div className="flex shrink-0 items-center gap-2">
//               <button
//                 type="button"
//                 onClick={() => startEdit(article)}
//                 aria-label={`Edit ${article.title}`}
//                 className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#334155] hover:bg-[#FAF9F6]"
//               >
//                 <Pencil className="h-4 w-4" />
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleDelete(article.id)}
//                 aria-label={`Delete ${article.title}`}
//                 className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#8C1D24] hover:bg-[#8C1D24]/10"
//               >
//                 <Trash2 className="h-4 w-4" />
//               </button>
//             </div>
//           </article>
//         ))}

//         <div className="flex items-start gap-3 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#475569]">
//           <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C6E]" />
//           <p>
//             Drafts are visible only after dashboard sign-in. Published articles
//             are available in the website&apos;s Articles section.
//           </p>
//         </div>
//       </section>
//     </div>
//   );
// }

// import { useState } from "react";
// import type { FormEvent } from "react";
// import { FileText, Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
// import {
//   createArticle,
//   deleteArticle,
//   updateArticle,
// } from "../../services/supabaseApi";
// import type { Article, ArticleForm } from "../../services/supabaseApi";
// import RichTextEditor from "./RichTextEditor";

// const emptyArticle: ArticleForm = {
//   title: "",
//   slug: "",
//   excerpt: "",
//   body: "",
//   category: "Research Notes",
//   tags: "",
//   coverImage: "",
//   isPublished: false,
// };

// const slugify = (text: string) =>
//   text
//     .toLowerCase()
//     .trim()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/^-+|-+$/g, "")
//     .slice(0, 60);

// function articleToForm(article: Article): ArticleForm {
//   return {
//     title: article.title,
//     slug: article.slug,
//     excerpt: article.excerpt || "",
//     body: article.body || "",
//     category: article.category || "Research Notes",
//     tags: (article.tags || []).join(", "),
//     coverImage: article.coverImage || "",
//     isPublished: Boolean(article.isPublished),
//   };
// }

// interface ArticlesManagerProps {
//   articles: Article[];
//   onChanged: () => void | Promise<void>;
// }

// export default function ArticlesManager({
//   articles,
//   onChanged,
// }: ArticlesManagerProps) {
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [form, setForm] = useState<ArticleForm>(emptyArticle);
//   const [slugTouched, setSlugTouched] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   const resetForm = () => {
//     setEditingId(null);
//     setForm(emptyArticle);
//     setSlugTouched(false);
//     setError("");
//   };

//   const startEdit = (article: Article) => {
//     setEditingId(article.id);
//     setForm(articleToForm(article));
//     setSlugTouched(true); // never rewrite an existing article's URL automatically
//     setError("");
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     if (!form.body.trim()) {
//       setError("Please write the article body before saving.");
//       return;
//     }
//     setSaving(true);
//     setError("");
//     try {
//       if (editingId) await updateArticle(editingId, form);
//       else await createArticle(form);
//       resetForm();
//       await onChanged();
//     } catch (cause) {
//       setError(
//         cause instanceof Error ? cause.message : "Could not save this article.",
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (!window.confirm("Delete this article? This cannot be undone.")) return;
//     setError("");
//     try {
//       await deleteArticle(id);
//       if (editingId === id) resetForm();
//       await onChanged();
//     } catch (cause) {
//       setError(
//         cause instanceof Error
//           ? cause.message
//           : "Could not delete this article.",
//       );
//     }
//   };

//   const inputBase =
//     "mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827] focus:border-[#8C1D24] focus:outline-none";

//   return (
//     <div className="space-y-8">
//       <form
//         onSubmit={handleSubmit}
//         className="mx-auto max-w-4xl space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-6"
//       >
//         <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-3">
//           <div>
//             <p className="font-mono text-[11px] uppercase tracking-widest text-[#0F5C6E]">
//               Editorial desk
//             </p>
//             <h2 className="mt-1 font-serif text-xl font-medium text-[#111827]">
//               {editingId ? "Edit article" : "Write an article"}
//             </h2>
//           </div>
//           {editingId && (
//             <button
//               type="button"
//               onClick={resetForm}
//               aria-label="Cancel editing"
//               className="rounded-lg p-2 text-[#475569] hover:bg-[#FAF9F6]"
//             >
//               <X className="h-4 w-4" />
//             </button>
//           )}
//         </div>

//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//           <label className="block text-xs font-medium text-[#475569]">
//             Title
//             <input
//               required
//               maxLength={180}
//               value={form.title}
//               onChange={(event) => {
//                 const title = event.target.value;
//                 setForm((current) => ({
//                   ...current,
//                   title,
//                   slug: slugTouched ? current.slug : slugify(title),
//                 }));
//               }}
//               className={inputBase}
//               placeholder="A clear, descriptive title"
//             />
//           </label>
//           <label className="block text-xs font-medium text-[#475569]">
//             URL slug
//             <input
//               required
//               maxLength={200}
//               value={form.slug}
//               onChange={(event) => {
//                 setSlugTouched(true);
//                 setForm((current) => ({
//                   ...current,
//                   slug: event.target.value,
//                 }));
//               }}
//               className={`${inputBase} font-mono text-xs`}
//               placeholder="article-title"
//             />
//           </label>
//         </div>

//         <label className="block text-xs font-medium text-[#475569]">
//           Short summary
//           <textarea
//             required
//             maxLength={500}
//             rows={2}
//             value={form.excerpt}
//             onChange={(event) =>
//               setForm((current) => ({
//                 ...current,
//                 excerpt: event.target.value,
//               }))
//             }
//             className={`${inputBase} resize-y`}
//             placeholder="A short introduction shown on the portfolio"
//           />
//         </label>

//         <div>
//           <span className="block text-xs font-medium text-[#475569]">
//             Article body
//           </span>
//           <RichTextEditor
//             value={form.body}
//             onChange={(html) =>
//               setForm((current) => ({ ...current, body: html }))
//             }
//           />
//         </div>

//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//           <label className="block text-xs font-medium text-[#475569]">
//             Category
//             <input
//               value={form.category}
//               onChange={(event) =>
//                 setForm((current) => ({
//                   ...current,
//                   category: event.target.value,
//                 }))
//               }
//               className={inputBase}
//               placeholder="Research Notes"
//             />
//           </label>
//           <label className="block text-xs font-medium text-[#475569]">
//             Tags
//             <input
//               value={
//                 Array.isArray(form.tags) ? form.tags.join(", ") : form.tags
//               }
//               onChange={(event) =>
//                 setForm((current) => ({ ...current, tags: event.target.value }))
//               }
//               className={inputBase}
//               placeholder="media, health, trust"
//             />
//           </label>
//         </div>

//         <label className="block text-xs font-medium text-[#475569]">
//           Cover image URL (optional)
//           <input
//             type="url"
//             value={form.coverImage}
//             onChange={(event) =>
//               setForm((current) => ({
//                 ...current,
//                 coverImage: event.target.value,
//               }))
//             }
//             className={inputBase}
//             placeholder="https://…"
//           />
//         </label>

//         <label className="flex cursor-pointer items-center gap-2 text-sm text-[#334155]">
//           <input
//             type="checkbox"
//             checked={form.isPublished}
//             onChange={(event) =>
//               setForm((current) => ({
//                 ...current,
//                 isPublished: event.target.checked,
//               }))
//             }
//             className="h-4 w-4 accent-[#8C1D24]"
//           />
//           Publish this article on the public site
//         </label>

//         {error && (
//           <p
//             role="alert"
//             className="rounded-lg border border-[#8C1D24]/20 bg-[#8C1D24]/10 px-3 py-2 text-sm text-[#8C1D24]"
//           >
//             {error}
//           </p>
//         )}

//         <button
//           type="submit"
//           disabled={saving}
//           className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8C1D24] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#72151B] disabled:opacity-60"
//         >
//           {saving ? (
//             <Loader2 className="h-4 w-4 animate-spin" />
//           ) : editingId ? (
//             <Save className="h-4 w-4" />
//           ) : (
//             <Plus className="h-4 w-4" />
//           )}
//           {saving
//             ? "Saving…"
//             : form.isPublished
//               ? "Save and publish"
//               : "Save draft"}
//         </button>
//       </form>

//       <section
//         aria-label="Existing articles"
//         className="mx-auto max-w-4xl space-y-3"
//       >
//         {articles.length === 0 && (
//           <div className="rounded-2xl border border-dashed border-[#E6E2DA] bg-white p-8 text-center text-sm text-[#64748B]">
//             Your articles will appear here. Drafts stay private until published.
//           </div>
//         )}

//         {articles.map((article) => (
//           <article
//             key={article.id}
//             className="flex flex-col gap-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:flex-row sm:items-start sm:justify-between"
//           >
//             <div className="min-w-0">
//               <div className="mb-2 flex flex-wrap items-center gap-2">
//                 <span className="font-mono text-[11px] uppercase tracking-wider text-[#0F5C6E]">
//                   {article.category}
//                 </span>
//                 <span
//                   className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
//                     article.isPublished
//                       ? "bg-[#0F5C6E]/10 text-[#0F5C6E]"
//                       : "bg-[#FAF9F6] text-[#64748B]"
//                   }`}
//                 >
//                   {article.isPublished ? "Published" : "Draft"}
//                 </span>
//               </div>
//               <h3 className="font-serif text-lg font-medium leading-snug text-[#111827]">
//                 {article.title}
//               </h3>
//               <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#475569]">
//                 {article.excerpt}
//               </p>
//               <p className="mt-1 font-mono text-[11px] text-[#94A3B8]">
//                 /articles/{article.slug}
//               </p>
//             </div>
//             <div className="flex shrink-0 items-center gap-2">
//               <button
//                 type="button"
//                 onClick={() => startEdit(article)}
//                 aria-label={`Edit ${article.title}`}
//                 className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#334155] hover:bg-[#FAF9F6]"
//               >
//                 <Pencil className="h-4 w-4" />
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleDelete(article.id)}
//                 aria-label={`Delete ${article.title}`}
//                 className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#8C1D24] hover:bg-[#8C1D24]/10"
//               >
//                 <Trash2 className="h-4 w-4" />
//               </button>
//             </div>
//           </article>
//         ))}

//         <div className="flex items-start gap-3 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#475569]">
//           <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C6E]" />
//           <p>
//             Drafts are visible only after dashboard sign-in. Published articles
//             are available in the website&apos;s Articles section.
//           </p>
//         </div>
//       </section>
//     </div>
//   );
// }

import { useState } from "react";
import type { FormEvent } from "react";
import { FileText, Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import {
  createArticle,
  deleteArticle,
  updateArticle,
} from "../../services/supabaseApi";
import type { Article, ArticleForm } from "../../services/supabaseApi";
import RichTextEditor from "./RichTextEditor";
import { isBodyEmpty } from "../../lib/richText";

const emptyArticle: ArticleForm = {
  title: "",
  slug: "",
  excerpt: "",
  body: "",
  category: "Research Notes",
  tags: "",
  coverImage: "",
  isPublished: false,
};

const slugify = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

function articleToForm(article: Article): ArticleForm {
  return {
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt || "",
    body: article.body || "",
    category: article.category || "Research Notes",
    tags: (article.tags || []).join(", "),
    coverImage: article.coverImage || "",
    isPublished: Boolean(article.isPublished),
  };
}

interface ArticlesManagerProps {
  articles: Article[];
  onChanged: () => void | Promise<void>;
}

export default function ArticlesManager({
  articles,
  onChanged,
}: ArticlesManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ArticleForm>(emptyArticle);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyArticle);
    setSlugTouched(false);
    setError("");
  };

  const startEdit = (article: Article) => {
    setEditingId(article.id);
    setForm(articleToForm(article));
    setSlugTouched(true);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isBodyEmpty(form.body)) {
      setError("Please write the article body before saving.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      if (editingId) await updateArticle(editingId, form);
      else await createArticle(form);
      resetForm();
      await onChanged();
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Could not save this article.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this article? This cannot be undone.")) return;
    setError("");
    try {
      await deleteArticle(id);
      if (editingId === id) resetForm();
      await onChanged();
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Could not delete this article.",
      );
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-lg border border-[#E6E2DA] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#111827] focus:border-[#8C1D24] focus:outline-none";

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-4xl space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-6"
      >
        <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#0F5C6E]">
              Editorial desk
            </p>
            <h2 className="mt-1 font-serif text-xl font-medium text-[#111827]">
              {editingId ? "Edit article" : "Write an article"}
            </h2>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              aria-label="Cancel editing"
              className="rounded-lg p-2 text-[#475569] hover:bg-[#FAF9F6]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block text-xs font-medium text-[#475569]">
            Title
            <input
              required
              maxLength={180}
              value={form.title}
              onChange={(event) => {
                const title = event.target.value;
                setForm((current) => ({
                  ...current,
                  title,
                  slug: slugTouched ? current.slug : slugify(title),
                }));
              }}
              className={inputBase}
              placeholder="A clear, descriptive title"
            />
          </label>
          <label className="block text-xs font-medium text-[#475569]">
            URL slug
            <input
              required
              maxLength={200}
              value={form.slug}
              onChange={(event) => {
                setSlugTouched(true);
                setForm((current) => ({
                  ...current,
                  slug: event.target.value,
                }));
              }}
              className={`${inputBase} font-mono text-xs`}
              placeholder="article-title"
            />
          </label>
        </div>

        <label className="block text-xs font-medium text-[#475569]">
          Short summary
          <textarea
            required
            maxLength={500}
            rows={2}
            value={form.excerpt}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                excerpt: event.target.value,
              }))
            }
            className={`${inputBase} resize-y`}
            placeholder="A short introduction shown on the portfolio"
          />
        </label>

        <div>
          <span className="block text-xs font-medium text-[#475569]">
            Article body
          </span>
          <RichTextEditor
            value={form.body}
            onChange={(html) =>
              setForm((current) => ({ ...current, body: html }))
            }
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block text-xs font-medium text-[#475569]">
            Category
            <input
              value={form.category}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  category: event.target.value,
                }))
              }
              className={inputBase}
              placeholder="Research Notes"
            />
          </label>
          <label className="block text-xs font-medium text-[#475569]">
            Tags
            <input
              value={
                Array.isArray(form.tags) ? form.tags.join(", ") : form.tags
              }
              onChange={(event) =>
                setForm((current) => ({ ...current, tags: event.target.value }))
              }
              className={inputBase}
              placeholder="media, health, trust"
            />
          </label>
        </div>

        <label className="block text-xs font-medium text-[#475569]">
          Cover image URL (optional)
          <input
            type="url"
            value={form.coverImage}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                coverImage: event.target.value,
              }))
            }
            className={inputBase}
            placeholder="https://…"
          />
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-sm text-[#334155]">
          <input
            type="checkbox"
            checked={form.isPublished}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                isPublished: event.target.checked,
              }))
            }
            className="h-4 w-4 accent-[#8C1D24]"
          />
          Publish this article on the public site
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-[#8C1D24]/20 bg-[#8C1D24]/10 px-3 py-2 text-sm text-[#8C1D24]"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8C1D24] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#72151B] disabled:opacity-60"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : editingId ? (
            <Save className="h-4 w-4" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          {saving
            ? "Saving…"
            : form.isPublished
              ? "Save and publish"
              : "Save draft"}
        </button>
      </form>

      <section
        aria-label="Existing articles"
        className="mx-auto max-w-4xl space-y-3"
      >
        {articles.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#E6E2DA] bg-white p-8 text-center text-sm text-[#64748B]">
            Your articles will appear here. Drafts stay private until published.
          </div>
        )}

        {articles.map((article) => (
          <article
            key={article.id}
            className="flex flex-col gap-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#0F5C6E]">
                  {article.category}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                    article.isPublished
                      ? "bg-[#0F5C6E]/10 text-[#0F5C6E]"
                      : "bg-[#FAF9F6] text-[#64748B]"
                  }`}
                >
                  {article.isPublished ? "Published" : "Draft"}
                </span>
              </div>
              <h3 className="font-serif text-lg font-medium leading-snug text-[#111827]">
                {article.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#475569]">
                {article.excerpt}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#94A3B8]">
                /articles/{article.slug}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => startEdit(article)}
                aria-label={`Edit ${article.title}`}
                className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#334155] hover:bg-[#FAF9F6]"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(article.id)}
                aria-label={`Delete ${article.title}`}
                className="rounded-lg border border-[#E6E2DA] p-2.5 text-[#8C1D24] hover:bg-[#8C1D24]/10"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </article>
        ))}

        <div className="flex items-start gap-3 rounded-xl border border-[#E6E2DA] bg-[#FAF9F6] p-4 text-xs leading-relaxed text-[#475569]">
          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C6E]" />
          <p>
            Drafts are visible only after dashboard sign-in. Published articles
            are available in the website&apos;s Articles section.
          </p>
        </div>
      </section>
    </div>
  );
}
