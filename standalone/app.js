const TEMPLATE_URL = "./email-template.html";

const PREVIEW_SAMPLES = {
  vehicle_name: "Honda City",
  registration_number: "KA01AB1234",
  claim_number: "CLM-882910",
  customer_name: "Priya",
  vehicle_type: "PRIVATE_CAR",
  pickup_date: "12 Apr 2026",
  pickup_time: "10:00 AM",
  pickup_address: "12 MG Road, Bengaluru",
  claim_customer_timeline_link: "https://example.com/claim",
  cta_url: "https://example.com/action",
};

const PALETTE_SNIPPETS = [
  {
    id: "header-logo",
    label: "Header bar",
    description: "Logo row (table, centered)",
    html: `<!-- Block: header -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin-bottom:16px;">
  <tr>
    <td align="center" style="padding:12px 0;">
      <a href="#" target="_blank" style="display:inline-block;text-decoration:none;">
        <img src="https://via.placeholder.com/120x32?text=Logo" alt="Logo" width="120" height="32" style="display:block;border:0;outline:none;">
      </a>
    </td>
  </tr>
</table>`,
  },
  {
    id: "heading",
    label: "Heading",
    description: "H1-style title cell",
    html: `<!-- Block: heading -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
  <tr>
    <td style="font-family:Inter, Arial, sans-serif;font-size:24px;font-weight:700;line-height:1.25;color:#040222;padding:8px 0;">
      Your headline here
    </td>
  </tr>
</table>`,
  },
  {
    id: "paragraph",
    label: "Paragraph",
    description: "Body copy",
    html: `<!-- Block: paragraph -->
<p style="margin:0 0 12px 0;font-family:Inter, Arial, sans-serif;font-size:14px;line-height:1.55;color:#434F5A;">
  Add your message. Use merge tags like <strong>{{customer_name}}</strong> when needed.
</p>`,
  },
  {
    id: "button",
    label: "Button (CTA)",
    description: "Bulletproof-style button",
    html: `<!-- Block: button -->
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:16px auto;">
  <tr>
    <td align="center" bgcolor="#3EB753" style="border-radius:5px;">
      <a href="{{cta_url}}" target="_blank" style="display:inline-block;padding:12px 24px;font-family:Inter, Arial, sans-serif;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:5px;">
        Call to action
      </a>
    </td>
  </tr>
</table>`,
  },
  {
    id: "divider",
    label: "Divider",
    description: "Horizontal rule",
    html: `<!-- Block: divider -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:16px 0;">
  <tr>
    <td style="border-top:1px solid #E6E8EF;line-height:0;font-size:0;">&nbsp;</td>
  </tr>
</table>`,
  },
  {
    id: "two-col",
    label: "Two columns",
    description: "Simple 50/50 row",
    html: `<!-- Block: two columns -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
  <tr>
    <td width="50%" valign="top" style="padding:8px 8px 8px 0;font-family:Inter, Arial, sans-serif;font-size:14px;line-height:1.5;color:#434F5A;">
      Left column
    </td>
    <td width="50%" valign="top" style="padding:8px 0 8px 8px;font-family:Inter, Arial, sans-serif;font-size:14px;line-height:1.5;color:#434F5A;">
      Right column
    </td>
  </tr>
</table>`,
  },
  {
    id: "image",
    label: "Image",
    description: "Responsive image block",
    html: `<!-- Block: image -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;margin:12px 0;">
  <tr>
    <td align="center">
      <img src="https://via.placeholder.com/560x200" alt="" width="560" style="max-width:100%;height:auto;display:block;border:0;">
    </td>
  </tr>
</table>`,
  },
  {
    id: "footer-mini",
    label: "Footer text",
    description: "Small legal / address lines",
    html: `<!-- Block: footer -->
<p style="margin:16px 0 0 0;font-family:Inter, Arial, sans-serif;font-size:10px;line-height:1.5;color:#5C5D66;">
  <strong>Company name</strong><br>
  Address line &middot; <a href="mailto:hello@example.com" style="color:#4A90E2;text-decoration:none;">hello@example.com</a>
</p>`,
  },
  {
    id: "spacer",
    label: "Spacer",
    description: "Vertical space",
    html: `<!-- Block: spacer -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="24" style="line-height:24px;font-size:0;">&nbsp;</td></tr></table>`,
  },
];

const SNIPPET_BY_ID = Object.fromEntries(
  PALETTE_SNIPPETS.map((s) => [s.id, s]),
);

function emptyMeta() {
  return {
    title: "",
    lang: "en",
    charset: "utf-8",
    viewport: "width=device-width, initial-scale=1.0",
    description: "",
    contentType: "text/html; charset=UTF-8",
    xUaCompatible: "IE=edge",
  };
}

function parseDocumentMeta(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const meta = emptyMeta();
  meta.title = doc.querySelector("title")?.textContent ?? "";
  meta.lang = doc.documentElement.getAttribute("lang") ?? meta.lang;
  meta.charset =
    doc.querySelector("meta[charset]")?.getAttribute("charset") ??
    meta.charset;
  meta.viewport =
    doc.querySelector('meta[name="viewport"]')?.getAttribute("content") ?? "";
  meta.description =
    doc.querySelector('meta[name="description"]')?.getAttribute("content") ??
    "";
  meta.contentType =
    doc.querySelector('meta[http-equiv="Content-Type"]')?.getAttribute(
      "content",
    ) ?? "";
  meta.xUaCompatible =
    doc.querySelector('meta[http-equiv="X-UA-Compatible"]')?.getAttribute(
      "content",
    ) ?? "";
  return meta;
}

function ensureMeta(head, selector, create) {
  const found = head.querySelector(selector);
  if (found instanceof HTMLMetaElement) {
    return found;
  }
  const el = create();
  head.appendChild(el);
  return el;
}

function applyDocumentMeta(html, patch) {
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

function insertBeforeClosingBody(html, fragment) {
  const lower = html.toLowerCase();
  const idx = lower.lastIndexOf("</body>");
  if (idx === -1) {
    return `${html}\n${fragment}\n`;
  }
  return `${html.slice(0, idx)}\n${fragment}\n${html.slice(idx)}`;
}

function htmlForPreview(source) {
  return source.replace(
    /\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g,
    (_m, key) => PREVIEW_SAMPLES[key] ?? `[${key}]`,
  );
}

let htmlState = "";
let activeTab = "preview";

const els = {
  loading: document.getElementById("loading"),
  loadError: document.getElementById("load-error"),
  palette: document.getElementById("palette"),
  previewFrame: document.getElementById("preview-frame"),
  codeArea: document.getElementById("code-area"),
  htmlSource: document.getElementById("html-source"),
  canvasDrop: document.getElementById("canvas-drop"),
  btnReset: document.getElementById("btn-reset"),
  btnCopy: document.getElementById("btn-copy"),
};

function syncMetaInputs() {
  const m = parseDocumentMeta(htmlState);
  document.querySelectorAll("[data-meta]").forEach((input) => {
    const key = input.getAttribute("data-meta");
    if (key && Object.prototype.hasOwnProperty.call(m, key)) {
      input.value = m[key];
    }
  });
}

function applyViews() {
  els.htmlSource.value = htmlState;
  els.previewFrame.srcdoc = htmlForPreview(htmlState);
}

function setHtml(next) {
  htmlState = next;
  syncMetaInputs();
  if (activeTab === "preview") {
    els.previewFrame.srcdoc = htmlForPreview(htmlState);
  } else {
    els.htmlSource.value = htmlState;
  }
}

function setTab(tab) {
  activeTab = tab;
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-tab") === tab);
  });
  const isCode = tab === "code";
  els.previewFrame.style.display = isCode ? "none" : "block";
  els.codeArea.classList.toggle("visible", isCode);
  if (isCode) {
    els.htmlSource.value = htmlState;
    els.htmlSource.focus();
  } else {
    els.previewFrame.srcdoc = htmlForPreview(htmlState);
  }
}

async function loadTemplate() {
  const res = await fetch(TEMPLATE_URL);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.text();
}

function buildPalette() {
  els.palette.innerHTML = "";
  for (const s of PALETTE_SNIPPETS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "palette-item";
    btn.draggable = true;
    btn.dataset.snippetId = s.id;
    btn.innerHTML = `<strong>${escapeHtml(s.label)}</strong><small>${escapeHtml(s.description)}</small>`;
    btn.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/snippet-id", s.id);
      e.dataTransfer.effectAllowed = "copy";
    });
    els.palette.appendChild(btn);
  }
}

function escapeHtml(text) {
  const d = document.createElement("div");
  d.textContent = text;
  return d.innerHTML;
}

function wireMeta() {
  document.querySelectorAll("[data-meta]").forEach((input) => {
    input.addEventListener("input", () => {
      const key = input.getAttribute("data-meta");
      if (!key) {
        return;
      }
      htmlState = applyDocumentMeta(htmlState, { [key]: input.value });
      if (activeTab === "code") {
        els.htmlSource.value = htmlState;
      }
      if (activeTab === "preview") {
        els.previewFrame.srcdoc = htmlForPreview(htmlState);
      }
    });
  });
}

function wireDrop() {
  const zone = els.canvasDrop;
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    zone.classList.add("drop-hover");
  });
  zone.addEventListener("dragleave", (e) => {
    if (e.target === zone) {
      zone.classList.remove("drop-hover");
    }
  });
  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    zone.classList.remove("drop-hover");
    const id = e.dataTransfer.getData("text/snippet-id");
    const snippet = SNIPPET_BY_ID[id];
    if (!snippet) {
      return;
    }
    htmlState = insertBeforeClosingBody(htmlState, snippet.html);
    syncMetaInputs();
    setTab("code");
    applyViews();
  });
  document.addEventListener("dragend", () => {
    zone.classList.remove("drop-hover");
  });
}

function main() {
  buildPalette();
  wireMeta();
  wireDrop();

  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () =>
      setTab(btn.getAttribute("data-tab") || "preview"),
    );
  });

  els.htmlSource.addEventListener("input", () => {
    htmlState = els.htmlSource.value;
    syncMetaInputs();
  });

  els.btnReset.addEventListener("click", () => {
    void loadTemplate()
      .then((t) => {
        htmlState = t;
        els.loadError.hidden = true;
        syncMetaInputs();
        applyViews();
      })
      .catch(() => {
        els.loadError.textContent = `Could not load ${TEMPLATE_URL}. Run the server from the standalone folder.`;
        els.loadError.hidden = false;
      });
  });

  els.btnCopy.addEventListener("click", () => {
    void navigator.clipboard.writeText(htmlState);
  });

  void loadTemplate()
    .then((t) => {
      htmlState = t;
      els.loading.style.display = "none";
      els.loadError.hidden = true;
      syncMetaInputs();
      applyViews();
    })
    .catch(() => {
      els.loading.style.display = "none";
      els.loadError.hidden = false;
      els.loadError.innerHTML = `Could not load <code>email-template.html</code>. From the project folder run <code>./run-standalone.sh</code> (or <code>cd standalone &amp;&amp; python3 -m http.server 8765</code>) then open <code>http://localhost:8765</code>.`;
    });
}

main();
