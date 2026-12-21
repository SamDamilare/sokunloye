// import { useSiteData } from "../context/SiteDataContext";
// import { ArrowUpRight, BookOpenText } from "lucide-react";
// import { Link } from "react-router-dom";

// export default function ArticlesSection() {
//   const { articles } = useSiteData();

//   return (
//     <section id="articles" className="border-b border-[#E6E2DA] bg-white py-16 lg:py-24">
//       <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
//         <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//           <div className="max-w-2xl">
//             <span className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#8C1D24]">Ideas in progress</span>
//             <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#111827] sm:text-4xl">Articles &amp; Field Notes</h2>
//             <p className="mt-3 text-base leading-relaxed text-[#475569]">Perspectives on communication research, public trust, and the stories shaping our institutions.</p>
//           </div>
//           <span className="inline-flex items-center gap-2 text-sm font-medium text-[#0F5C6E]"><BookOpenText className="h-4 w-4" />{articles.length} published {articles.length === 1 ? "piece" : "pieces"}</span>
//         </div>

//         {articles.length === 0 ? (
//           <div className="rounded-2xl border border-dashed border-[#E6E2DA] bg-[#FAF9F6] px-6 py-10 text-center">
//             <p className="font-serif text-xl text-[#111827]">New writing is on its way.</p>
//             <p className="mt-2 text-sm text-[#64748B]">Articles and research notes will appear here when published.</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
//             {articles.map((article, index) => (
//               <article key={article.id} className={`group flex min-h-64 flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-[#FAF9F6] transition-shadow hover:shadow-lg ${index === 0 ? "md:col-span-2" : ""}`}>
//                 {article.coverImage && <img src={article.coverImage} alt="" loading="lazy" className="h-44 w-full object-cover" />}
//                 <div className="flex flex-1 flex-col p-5 sm:p-6">
//                   <div className="flex items-center justify-between gap-3">
//                     <span className="font-mono text-[11px] uppercase tracking-wider text-[#0F5C6E]">{article.category}</span>
//                     {article.publishedAt && <time className="text-xs text-[#64748B]" dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })}</time>}
//                   </div>
//                   <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-[#111827] sm:text-2xl">{article.title}</h3>
//                   <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">{article.excerpt}</p>
//                   <Link to={`/articles/${article.slug}`} className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#8C1D24] hover:underline">
//                     Read article <ArrowUpRight className="h-4 w-4" />
//                   </Link>
//                 </div>
//               </article>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import { fetchArticleBySlug } from "../services/supabaseApi";
import type { Article } from "../services/supabaseApi";

type Status = "loading" | "ready" | "notfound" | "error";

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let cancelled = false;
    window.scrollTo(0, 0);

    if (!slug) {
      setStatus("notfound");
      return;
    }

    setStatus("loading");
    fetchArticleBySlug(slug)
      .then((result) => {
        if (cancelled) return;
        if (result) {
          setArticle(result);
          setStatus("ready");
          document.title = `${result.title} | Dr. Sayo Okunloye`;
        } else {
          setStatus("notfound");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const backLink = (
    <Link
      to="/#articles"
      className="inline-flex items-center gap-2 text-sm font-medium text-[#8C1D24] hover:underline"
    >
      <ArrowLeft className="h-4 w-4" />
      Back to articles
    </Link>
  );

  if (status === "loading") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-sm text-[#64748B]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Loading article…
      </main>
    );
  }

  if (status === "notfound" || status === "error" || !article) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4">
        <div className="max-w-md text-center">
          <h1 className="font-serif text-3xl font-medium text-[#111827]">
            {status === "error"
              ? "Could not load this article"
              : "Article not found"}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
            {status === "error"
              ? "Something went wrong while loading it. Please try again in a moment."
              : "This article may have been unpublished or the link may be incorrect."}
          </p>
          <div className="mt-6">{backLink}</div>
        </div>
      </main>
    );
  }

  const paragraphs = article.body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#111827]">
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-20">
        <div className="mb-8">{backLink}</div>

        <header>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F5C6E]">
              {article.category}
            </span>
            {article.publishedAt && (
              <time
                className="text-xs text-[#64748B]"
                dateTime={article.publishedAt}
              >
                {new Date(article.publishedAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            )}
          </div>
          <h1 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="mt-4 text-lg leading-relaxed text-[#475569]">
              {article.excerpt}
            </p>
          )}
        </header>

        {article.coverImage && (
          <img
            src={article.coverImage}
            alt=""
            className="mt-8 max-h-96 w-full rounded-2xl border border-[#E6E2DA] object-cover"
          />
        )}

        <div className="mt-10 space-y-5 text-base leading-8 text-[#334155]">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>

        {article.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2 border-t border-[#E6E2DA] pt-6">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#E6E2DA] bg-white px-3 py-1 font-mono text-[11px] text-[#64748B]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>
    </main>
  );
}
