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

/**
 * Word / Google Docs often paste "● item" lines separated by line breaks.
 * This turns those lines into real bullet lists.
 */
const LEAD = /^((?:\s|<[^>]+>)*)[●•▪◦‣]\s*/;

export function fixBullets(html: string): string {
  if (typeof DOMParser === "undefined") return html;
  const doc = new DOMParser().parseFromString(
    `<div id="root">${html}</div>`,
    "text/html",
  );
  const root = doc.getElementById("root");
  if (!root) return html;

  root.querySelectorAll("p").forEach((p) => {
    if (p.closest("li")) return;
    const parts = p.innerHTML.split(/<br\s*\/?>/i);
    if (!parts.some((part) => LEAD.test(part))) return;

    const style = p.getAttribute("style");
    const out: HTMLElement[] = [];
    let list: HTMLUListElement | null = null;

    for (const part of parts) {
      const isBullet = LEAD.test(part);
      const content = isBullet ? part.replace(LEAD, "$1") : part;
      if (!content.replace(/<[^>]+>|&nbsp;|\s/g, "")) continue; // blank line

      if (isBullet) {
        if (!list) {
          list = doc.createElement("ul");
          out.push(list);
        }
        const li = doc.createElement("li");
        const para = doc.createElement("p");
        para.innerHTML = content.trim();
        li.appendChild(para);
        list.appendChild(li);
      } else {
        list = null;
        const para = doc.createElement("p");
        if (style) para.setAttribute("style", style);
        para.innerHTML = content.trim();
        out.push(para);
      }
    }
    p.replaceWith(...out);
  });

  return root.innerHTML;
}

/** True when the editor has no visible text, image or table. */
export function isBodyEmpty(html: string | null | undefined): boolean {
  const value = html ?? "";
  if (/<(img|table|hr)\b/i.test(value)) return false;
  return value.replace(/<[^>]*>|&nbsp;/g, "").trim().length === 0;
}
