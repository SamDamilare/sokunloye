import DOMPurify from "dompurify";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Articles written before the rich editor are plain text (paragraphs
 * separated by blank lines). New ones are HTML. This turns either into HTML.
 */
export function normalizeBody(body: string | null | undefined): string {
  const text = body ?? "";
  if (!text.trim()) return "";
  if (/^\s*</.test(text)) return text; // already HTML

  return text
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map(
      (paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`,
    )
    .join("");
}

/** Always run saved HTML through this before showing it to visitors. */
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, { ADD_ATTR: ["target", "rel"] });
}
