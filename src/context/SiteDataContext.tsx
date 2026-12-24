import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import {
  researchProjects as fallbackProjects,
  publications as fallbackPublications,
  researchDesigns as fallbackDesigns,
} from "../data/researcherData";
import { isSupabaseConfigured } from "../lib/supabase";
import {
  fetchProjects,
  fetchPublications,
  fetchDesigns,
  fetchArticles,
} from "../services/supabaseApi";
import type {
  Article,
  ResearchProject,
  Publication,
  ResearchDesign,
} from "../types";

interface SiteDataContextValue {
  projects: ResearchProject[];
  publications: Publication[];
  designs: ResearchDesign[];
  articles: Article[];
  loading: boolean;
  dataSource: "supabase" | "local-fallback" | "partial";
  error: string | null;
  refreshData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<ResearchProject[]>(
    fallbackProjects as ResearchProject[],
  );
  const [publications, setPublications] = useState<Publication[]>(
    fallbackPublications as Publication[],
  );
  const [designs, setDesigns] = useState<ResearchDesign[]>(
    fallbackDesigns as ResearchDesign[],
  );
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [dataSource, setDataSource] = useState<
    SiteDataContextValue["dataSource"]
  >(isSupabaseConfigured ? "supabase" : "local-fallback");
  const [error, setError] = useState<string | null>(null);

  const refreshData = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setProjects(fallbackProjects as ResearchProject[]);
      setPublications(fallbackPublications as Publication[]);
      setDesigns(fallbackDesigns as ResearchDesign[]);
      setArticles([]);
      setDataSource("local-fallback");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    const results = await Promise.allSettled([
      fetchProjects(),
      fetchPublications(),
      fetchDesigns(),
      fetchArticles(),
    ]);
    let firstError: unknown = null;
    if (results[0].status === "fulfilled") setProjects(results[0].value);
    else firstError = results[0].reason;
    if (results[1].status === "fulfilled") setPublications(results[1].value);
    else firstError ??= results[1].reason;
    if (results[2].status === "fulfilled") setDesigns(results[2].value);
    else firstError ??= results[2].reason;
    if (results[3].status === "fulfilled") setArticles(results[3].value);
    else firstError ??= results[3].reason;

    if (firstError) {
      const message =
        firstError instanceof Error
          ? firstError.message
          : "Some live portfolio content could not be loaded.";
      setError(message);
      setDataSource("partial");
    } else {
      setDataSource("supabase");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return (
    <SiteDataContext.Provider
      value={{
        projects,
        publications,
        designs,
        articles,
        loading,
        dataSource,
        error,
        refreshData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error("useSiteData must be used inside SiteDataProvider");
  }
  return ctx;
}
