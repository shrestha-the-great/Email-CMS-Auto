export type DocumentMeta = {
  title: string;
  lang: string;
  charset: string;
  viewport: string;
  description: string;
  contentType: string;
  xUaCompatible: string;
};

const emptyMeta = (): DocumentMeta => ({
  title: "",
  lang: "en",
  charset: "utf-8",
  viewport: "width=device-width, initial-scale=1.0",
  description: "",
  contentType: "text/html; charset=UTF-8",
  xUaCompatible: "IE=edge",
});

export function parseDocumentMeta(html: string): DocumentMeta {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const meta = emptyMeta();
  meta.title = doc.querySelector("title")?.textContent ?? "";
  meta.lang = doc.documentElement.getAttribute("lang") ?? meta.lang;
  meta.charset =
    doc.querySelector("meta[charset]")?.getAttribute("charset") ??
    meta.charset;
  meta.viewport =
    doc
      .querySelector('meta[name="viewport"]')
      ?.getAttribute("content") ?? "";
  meta.description =
    doc
      .querySelector('meta[name="description"]')
      ?.getAttribute("content") ?? "";
  meta.contentType =
    doc
      .querySelector('meta[http-equiv="Content-Type"]')
      ?.getAttribute("content") ?? "";
  meta.xUaCompatible =
    doc
      .querySelector('meta[http-equiv="X-UA-Compatible"]')
      ?.getAttribute("content") ?? "";
  return meta;
}

function ensureMeta(
  head: HTMLHeadElement,
  selector: string,
  create: () => HTMLMetaElement,
): HTMLMetaElement {
  const found = head.querySelector(selector);
  if (found instanceof HTMLMetaElement) {
    return found;
  }
  const el = create();
  head.appendChild(el);
  return el;
}

export function applyDocumentMeta(
  html: string,
  patch: Partial<DocumentMeta>,
): string {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const head = doc.head;
  if (!head) {
    return html;
  }

  if (patch.title !== undefined) {
    let titleEl = doc.querySelector("title");
    if (!titleEl) {
      titleEl = doc.createElement("title");
      head.appendChild(titleEl);
    }
    titleEl.textContent = patch.title;
  }

  if (patch.lang !== undefined) {
    doc.documentElement.setAttribute("lang", patch.lang);
  }

  if (patch.charset !== undefined) {
    const charsetEl = ensureMeta(head, "meta[charset]", () => {
      const m = doc.createElement("meta");
      m.setAttribute("charset", patch.charset ?? "utf-8");
      return m;
    });
    charsetEl.setAttribute("charset", patch.charset);
  }

  if (patch.viewport !== undefined) {
    const el = ensureMeta(head, 'meta[name="viewport"]', () => {
      const m = doc.createElement("meta");
      m.setAttribute("name", "viewport");
      return m;
    });
    el.setAttribute("content", patch.viewport);
  }

  if (patch.description !== undefined) {
    const el = ensureMeta(head, 'meta[name="description"]', () => {
      const m = doc.createElement("meta");
      m.setAttribute("name", "description");
      return m;
    });
    el.setAttribute("content", patch.description);
  }

  if (patch.contentType !== undefined) {
    const el = ensureMeta(head, 'meta[http-equiv="Content-Type"]', () => {
      const m = doc.createElement("meta");
      m.setAttribute("http-equiv", "Content-Type");
      return m;
    });
    el.setAttribute("content", patch.contentType);
  }

  if (patch.xUaCompatible !== undefined) {
    const el = ensureMeta(head, 'meta[http-equiv="X-UA-Compatible"]', () => {
      const m = doc.createElement("meta");
      m.setAttribute("http-equiv", "X-UA-Compatible");
      return m;
    });
    el.setAttribute("content", patch.xUaCompatible);
  }

  const doctype = html.trimStart().toLowerCase().startsWith("<!doctype")
    ? "<!DOCTYPE html>\n"
    : "";
  return doctype + doc.documentElement.outerHTML;
}
