import { Marked, type Tokens } from "marked";

export interface TocItem {
  id: string;
  text: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href) && !/^https?:\/\/(www\.)?adoucisseuretconfort\.com/.test(href);
}

/**
 * Convertit le Markdown d'un article en HTML.
 * - ids sur les H2 (sommaire) ;
 * - liens internes dans le même onglet, liens externes dans un nouvel onglet ;
 * - tableaux enveloppés pour défiler sur mobile.
 */
export function markdownToHtml(markdown: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const marked = new Marked({ gfm: true });

  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
        const inner = this.parser.parseInline(token.tokens);
        const level = Math.min(Math.max(token.depth, 2), 4);
        if (level !== 2) return `<h${level}>${inner}</h${level}>\n`;
        let id = slugify(token.text) || "section";
        while (used.has(id)) id += "-2";
        used.add(id);
        toc.push({ id, text: token.text.replace(/\*\*/g, "") });
        return `<h2 id="${id}">${inner}</h2>\n`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Link) {
        const inner = this.parser.parseInline(token.tokens);
        const href = token.href.replace(/^https?:\/\/(www\.)?adoucisseuretconfort\.com/, "") || "/";
        const title = token.title ? ` title="${token.title}"` : "";
        if (isExternal(href)) {
          return `<a href="${href}"${title} target="_blank" rel="noopener">${inner}</a>`;
        }
        return `<a href="${href}"${title}>${inner}</a>`;
      },
    },
  });

  const html = (marked.parse(markdown, { async: false }) as string)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");
  return { html, toc };
}

export function countWords(markdown: string): number {
  return markdown.split(/\s+/).filter(Boolean).length;
}
