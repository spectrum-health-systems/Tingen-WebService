// Builds the HTML documentation from the Markdown source of truth.
//
//   docs/api/md      -> docs/api/html      (API documentation)
//   docs/man/md      -> docs/man/html      (user manual)
//   docs/devman/md   -> docs/devman/html   (development manual)
//
// Usage: node .github/scripts/Build-DocsHtml.js [api|man|devman|all]   (default: all)
// No dependencies. Exits with a non-zero code if a link or anchor is broken.
// Mermaid diagrams are rendered in the browser by the Mermaid library loaded from a CDN.

const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..", "..");
const docsDir = path.join(repoRoot, "docs");
const githubBlob = "https://github.com/spectrum-health-systems/Tingen-WebService/blob/development/";
const githubTree = "https://github.com/spectrum-health-systems/Tingen-WebService/tree/development/";
const mermaidUrl = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";

const sites = {
  man: { label: "Manual", title: "Tingen Web Service Manual" },
  devman: { label: "Development manual", title: "Tingen Web Service Development Manual" },
  api: { label: "API documentation", title: "Tingen Web Service API" },
};

for (const [name, site] of Object.entries(sites)) {
  site.name = name;
  site.mdDir = path.join(docsDir, name, "md");
  site.htmlDir = path.join(docsDir, name, "html");
  site.assetsDir = path.join(site.htmlDir, "assets");
}

const css = `:root { --bg:#fff; --fg:#1f2328; --muted:#59636e; --line:#d1d9e0; --code:#f6f8fa; --link:#0969da; --nav:#f6f8fa; }
@media (prefers-color-scheme: dark) { :root { --bg:#0d1117; --fg:#e6edf3; --muted:#9198a1; --line:#3d444d; --code:#151b23; --link:#4493f8; --nav:#151b23; } }
* { box-sizing: border-box; }
body { margin:0; background:var(--bg); color:var(--fg); font:16px/1.6 -apple-system,"Segoe UI",Helvetica,Arial,sans-serif; }
a { color:var(--link); text-decoration:none; } a:hover { text-decoration:underline; }
.layout { display:flex; min-height:100vh; }
nav { width:300px; flex:none; background:var(--nav); border-right:1px solid var(--line); padding:20px; position:sticky; top:0; height:100vh; overflow:auto; }
nav .brand { font-weight:600; display:block; margin-bottom:8px; }
nav .sites { font-size:13px; color:var(--muted); margin-bottom:16px; padding-bottom:12px; border-bottom:1px solid var(--line); }
nav .sites a.current { font-weight:600; color:var(--fg); }
nav ul { list-style:none; margin:0; padding:0; } nav ul ul { margin-left:14px; }
nav li { margin:2px 0; font-size:14px; word-break:break-word; }
nav li.current > a { font-weight:600; color:var(--fg); }
nav summary { cursor:pointer; }
main { flex:1; min-width:0; max-width:980px; padding:32px 40px 64px; }
img { max-width:100%; height:auto; }
[align="center"] { text-align:center; }
h1,h2,h3 { line-height:1.25; } h2 { border-bottom:1px solid var(--line); padding-bottom:.3em; margin-top:2em; }
hr { border:0; border-top:1px solid var(--line); margin:24px 0; }
table { border-collapse:collapse; display:block; overflow:auto; margin:16px 0; }
th,td { border:1px solid var(--line); padding:6px 12px; vertical-align:top; } th { background:var(--code); text-align:left; }
code { background:var(--code); padding:.15em .35em; border-radius:4px; font:85% ui-monospace,SFMono-Regular,Consolas,monospace; }
pre { background:var(--code); padding:16px; border-radius:6px; overflow:auto; } pre code { background:none; padding:0; font-size:85%; }
pre.mermaid { background:none; text-align:center; }
blockquote { margin:16px 0; padding:4px 16px; border-left:4px solid var(--line); color:var(--muted); }
blockquote.alert-note { border-left-color:#0969da; } blockquote.alert-tip { border-left-color:#1a7f37; }
blockquote.alert-important { border-left-color:#8250df; } blockquote.alert-warning { border-left-color:#9a6700; } blockquote.alert-caution { border-left-color:#cf222e; }
.alert-title { font-weight:600; margin:8px 0 0; color:var(--fg); }
details { margin:12px 0; } summary { cursor:pointer; }
.todo { border-bottom:1px dotted var(--muted); cursor:help; }
footer { margin-top:48px; padding-top:16px; border-top:1px solid var(--line); color:var(--muted); font-size:14px; }
@media (max-width: 800px) { .layout { display:block; } nav { position:static; width:auto; height:auto; } main { padding:20px; } }
`;

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const slug = (text) =>
  text.replace(/`/g, "").toLowerCase().replace(/[^a-z0-9 \-_]/g, "").trim().replace(/ /g, "-");

const posix = (p) => p.split(path.sep).join("/");

const htmlFile = (mdRel) => {
  const dir = path.posix.dirname(mdRel);
  const base = path.posix.basename(mdRel);
  const name = base === "README.md" ? "index.html" : base.replace(/\.md$/, ".html");

  return dir === "." ? name : `${dir}/${name}`;
};

const siteOfMd = (abs) => Object.values(sites).find((s) => abs.startsWith(s.mdDir + path.sep));

const relFromPage = (page, targetAbs) => {
  const r = posix(path.relative(path.dirname(path.join(page.site.htmlDir, page.out)), targetAbs));

  return r || ".";
};

let current = null;
const broken = [];
const warnings = [];
const anchorChecks = [];
const assetSources = new Map();

// Rewrites a link or image target found in a Markdown file so it works from the generated HTML page.
// Returns null for the NEED-LINK placeholder, which is rendered as plain text.
function rewriteTarget(target, isImage) {
  if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) {
    return target;
  }

  if (target === "NEED-LINK") {
    warnings.push(`${current.site.name}/${current.file}: NEED-LINK placeholder`);

    return null;
  }

  const [rawPath, ...rest] = target.split("#");
  const hash = rest.length ? "#" + rest.join("#") : "";
  const resolved = path.resolve(path.dirname(current.mdPath), decodeURI(rawPath));

  if (!fs.existsSync(resolved)) {
    broken.push(`${current.site.name}/${current.file}: missing target ${target}`);

    return target;
  }

  const isFile = fs.statSync(resolved).isFile();
  const owner = siteOfMd(resolved);

  if (owner && isFile && resolved.endsWith(".md")) {
    const targetAbs = path.join(owner.htmlDir, htmlFile(posix(path.relative(owner.mdDir, resolved))));

    if (hash) {
      anchorChecks.push({ from: current, toMd: resolved, hash: decodeURIComponent(hash.slice(1)) });
    }

    return relFromPage(current, targetAbs) + hash;
  }

  if (isImage && isFile) {
    const name = path.basename(resolved);
    const key = `${current.site.name}/${name}`;

    if (assetSources.has(key) && assetSources.get(key) !== resolved) {
      broken.push(`${current.site.name}/${current.file}: asset name collision for ${name}`);
    }

    assetSources.set(key, resolved);
    fs.mkdirSync(current.site.assetsDir, { recursive: true });
    fs.copyFileSync(resolved, path.join(current.site.assetsDir, name));

    return relFromPage(current, path.join(current.site.assetsDir, name));
  }

  return (isFile ? githubBlob : githubTree) + posix(path.relative(repoRoot, resolved)) + hash;
}

function inline(text) {
  const codes = [];

  let s = text.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (m, ticks, code) => {
    codes.push(code.trim());
    return `\u0000${codes.length - 1}\u0000`;
  });

  s = escapeHtml(s);
  s = s.replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, src) => `<img src="${rewriteTarget(src, true)}" alt="${alt}">`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => {
    const target = rewriteTarget(href, false);

    return target === null ? `<span class="todo" title="This link is not available yet.">${label}</span>` : `<a href="${target}">${label}</a>`;
  });
  s = s.replace(/\*\*(?!\s)([\s\S]+?)(?<!\s)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(?<![\w*])\*(?![\s*])([^*]+?)(?<![\s*])\*(?![\w*])/g, "<em>$1</em>");

  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => `<code>${escapeHtml(codes[Number(i)])}</code>`);
}

function splitRow(line) {
  const cells = [];
  let currentCell = "";
  let inCode = false;

  const body = line.trim().replace(/^\|/, "").replace(/\|$/, "");

  for (let i = 0; i < body.length; i++) {
    const c = body[i];

    if (c === "\\" && body[i + 1] === "|") {
      currentCell += "|";
      i++;
    } else if (c === "`") {
      inCode = !inCode;
      currentCell += c;
    } else if (c === "|" && !inCode) {
      cells.push(currentCell.trim());
      currentCell = "";
    } else {
      currentCell += c;
    }
  }

  cells.push(currentCell.trim());

  return cells;
}

const LIST = /^(\s*)([-*+]|\d+\.)\s+(.*)$/;
const HR = /^\s{0,3}(\*{3,}|-{3,}|_{3,})\s*$/;
const ALERTS = { NOTE: "Note", TIP: "Tip", IMPORTANT: "Important", WARNING: "Warning", CAUTION: "Caution" };

function renderList(lines, start, state) {
  const base = lines[start].match(LIST)[1].length;
  const tag = /\d/.test(lines[start].match(LIST)[2]) ? "ol" : "ul";
  const items = [];
  let i = start;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      let j = i;

      while (j < lines.length && !lines[j].trim()) {
        j++;
      }

      const next = j < lines.length ? lines[j].match(LIST) : null;

      if (next && next[1].length >= base) {
        i = j;
        continue;
      }

      break;
    }

    const m = line.match(LIST);

    if (m) {
      if (m[1].length < base) {
        break;
      }

      if (m[1].length > base && items.length) {
        const [html, next] = renderList(lines, i, state);
        items[items.length - 1].sub += "\n" + html;
        i = next;
        continue;
      }

      items.push({ text: m[3].trim(), sub: "" });
      i++;
      continue;
    }

    if (/^\s+\S/.test(line) && items.length && !/^\s*(```|<|#|>|\|)/.test(line)) {
      items[items.length - 1].text += " " + line.trim();
      i++;
      continue;
    }

    break;
  }

  return [`<${tag}>\n` + items.map((it) => `<li>${inline(it.text)}${it.sub}</li>`).join("\n") + `\n</${tag}>`, i];
}

function blocks(lines, state) {
  const out = [];
  let i = 0;

  const startsBlock = (line) =>
    /^(#{1,6}\s|```|\s*<|\s*\||\s{0,3}>)/.test(line) || LIST.test(line) || HR.test(line);

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    const fence = line.match(/^```(\w*)\s*$/);

    if (fence) {
      const code = [];
      i++;

      while (i < lines.length && !/^```\s*$/.test(lines[i])) {
        code.push(lines[i++]);
      }

      i++;

      if (fence[1] === "mermaid") {
        state.mermaid = true;
        out.push(`<pre class="mermaid">${escapeHtml(code.join("\n"))}</pre>`);
      } else {
        out.push(`<pre><code${fence[1] ? ` class="language-${fence[1]}"` : ""}>${escapeHtml(code.join("\n"))}</code></pre>`);
      }

      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);

    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();

      if (level === 1 && !state.title) {
        state.title = text.replace(/`/g, "");
      }

      let base = slug(text);
      let id = base;
      let n = 1;

      while (state.ids.has(id)) {
        id = `${base}-${n++}`;
      }

      state.ids.add(id);
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      i++;
      continue;
    }

    if (HR.test(line)) {
      out.push("<hr>");
      i++;
      continue;
    }

    if (/^\s{0,3}>/.test(line)) {
      const inner = [];

      while (i < lines.length && /^\s{0,3}>/.test(lines[i])) {
        inner.push(lines[i++].replace(/^\s{0,3}> ?/, ""));
      }

      const alert = inner[0].trim().match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]$/);

      if (alert) {
        inner.shift();
        out.push(`<blockquote class="alert alert-${alert[1].toLowerCase()}">\n<p class="alert-title">${ALERTS[alert[1]]}</p>\n${blocks(inner, state)}\n</blockquote>`);
      } else {
        out.push(`<blockquote>\n${blocks(inner, state)}\n</blockquote>`);
      }

      continue;
    }

    if (/^\s*</.test(line)) {
      const block = [];

      while (i < lines.length && lines[i].trim()) {
        block.push(lines[i++]);
      }

      const raw = block.join("\n");
      const h1 = raw.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);

      if (h1 && !state.title) {
        state.title = h1[1].replace(/<[^>]+>/g, "").trim();
      }

      out.push(raw.replace(/src="([^"]+)"/g, (m, src) => `src="${rewriteTarget(src, true)}"`));
      continue;
    }

    if (line.trim().startsWith("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
      const header = splitRow(line);
      const rows = [];
      i += 2;

      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitRow(lines[i++]));
      }

      out.push(
        "<table>\n<thead><tr>" + header.map((h) => `<th>${inline(h)}</th>`).join("") + "</tr></thead>\n<tbody>\n" +
        rows.map((r) => "<tr>" + r.map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>").join("\n") +
        "\n</tbody>\n</table>"
      );
      continue;
    }

    if (LIST.test(line)) {
      const [html, next] = renderList(lines, i, state);
      out.push(html);
      i = next;
      continue;
    }

    const paragraph = [];

    while (i < lines.length && lines[i].trim() && !startsBlock(lines[i])) {
      paragraph.push(lines[i++]);
    }

    if (!paragraph.length) {
      paragraph.push(lines[i++]);
    }

    out.push(`<p>${paragraph.map((l, idx) => inline(l.trim()) + (idx < paragraph.length - 1 && /( {2,}|\\)$/.test(l) ? "<br>" : "")).join(" ")}</p>`);
  }

  return out.join("\n");
}

function buildTree(pages) {
  const root = { dirs: new Map(), pages: [], index: null };

  for (const p of pages) {
    const parts = p.file.split("/");
    const name = parts.pop();
    let node = root;

    for (const part of parts) {
      if (!node.dirs.has(part)) {
        node.dirs.set(part, { name: part, prefix: (node.prefix || "") + part + "/", dirs: new Map(), pages: [], index: null });
      }

      node = node.dirs.get(part);
    }

    if (name === "README.md") {
      node.index = p;
    } else {
      node.pages.push(p);
    }
  }

  return root;
}

function renderNode(node, page) {
  const link = (p, label) => `<a href="${relFromPage(page, path.join(page.site.htmlDir, p.out))}">${escapeHtml(label || p.title)}</a>`;
  const items = [];
  const byName = (a, b) => a.file.localeCompare(b.file, undefined, { sensitivity: "base" });

  if (!node.name && node.index) {
    items.push(`<li${node.index === page ? ' class="current"' : ""}>${link(node.index, "Overview")}</li>`);
  }

  for (const p of [...node.pages].sort(byName)) {
    items.push(`<li${p === page ? ' class="current"' : ""}>${link(p)}</li>`);
  }

  for (const dir of [...node.dirs.values()].sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }))) {
    const open = page.file.startsWith(dir.prefix) ? " open" : "";
    const summary = dir.index ? `<span${dir.index === page ? ' class="current"' : ""}>${link(dir.index)}</span>` : escapeHtml(dir.name);

    items.push(`<li><details${open}><summary>${summary}</summary>\n${renderNode(dir, page)}\n</details></li>`);
  }

  return `<ul>\n${items.join("\n")}\n</ul>`;
}

function renderPage(page, tree) {
  const site = page.site;
  const siteLinks = Object.values(sites)
    .map((s) => `<a${s === site ? ' class="current"' : ""} href="${relFromPage(page, path.join(s.htmlDir, "index.html"))}">${s.label}</a>`)
    .join(" &middot; ");
  const home = relFromPage(page, path.join(docsDir, "index.html"));
  const mermaid = page.mermaid
    ? `<script type="module">\nimport mermaid from "${mermaidUrl}";\nmermaid.initialize({ startOnLoad: true, theme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "default" });\n</script>\n`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(page.title)} · ${site.title}</title>
<link rel="stylesheet" href="${relFromPage(page, path.join(site.assetsDir, "style.css"))}">
</head>
<body>
<div class="layout">
<nav>
<a class="brand" href="${relFromPage(page, path.join(site.htmlDir, "index.html"))}">${site.title}</a>
<div class="sites"><a href="${home}">Home</a> &middot; ${siteLinks}</div>
${renderNode(tree, page)}
</nav>
<main>
${page.body}
<footer>Generated from <a href="${githubBlob}docs/${site.name}/md/${page.file}">docs/${site.name}/md/${page.file}</a>. Do not edit this page; edit the Markdown and run <code>node .github/scripts/Build-DocsHtml.js ${site.name}</code>.</footer>
</main>
</div>
${mermaid}</body>
</html>
`;
}

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

function buildSite(site) {
  const files = walk(site.mdDir).filter((f) => f.endsWith(".md")).map((f) => posix(path.relative(site.mdDir, f))).sort();

  fs.rmSync(site.htmlDir, { recursive: true, force: true });
  fs.mkdirSync(site.assetsDir, { recursive: true });
  fs.writeFileSync(path.join(site.assetsDir, "style.css"), css);

  const pages = files.map((file) => ({ site, file, mdPath: path.join(site.mdDir, file), out: htmlFile(file) }));

  for (const page of pages) {
    current = page;

    const state = { ids: new Set(), title: "", mermaid: false };

    page.body = blocks(fs.readFileSync(page.mdPath, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").split("\n"), state);
    page.ids = state.ids;
    page.mermaid = state.mermaid;
    page.title = state.title || path.posix.basename(page.file, ".md");
  }

  const tree = buildTree(pages);

  for (const page of pages) {
    const target = path.join(site.htmlDir, page.out);

    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, renderPage(page, tree));
  }

  return pages;
}

function main() {
  const arg = (process.argv[2] || "all").toLowerCase();
  const selected = arg === "all" ? Object.values(sites) : [sites[arg]];

  if (selected.some((s) => !s)) {
    console.error(`Unknown site "${arg}". Use api, man, devman, or all.`);
    process.exit(2);
  }

  const built = new Map();

  for (const site of selected) {
    built.set(site, buildSite(site));
  }

  const pagesByMd = new Map([...built.values()].flat().map((p) => [p.mdPath, p]));

  for (const check of anchorChecks) {
    const target = pagesByMd.get(check.toMd);

    if (target && !target.ids.has(check.hash)) {
      broken.push(`${check.from.site.name}/${check.from.file}: missing anchor #${check.hash} in ${target.site.name}/${target.file}`);
    }
  }

  for (const w of new Set(warnings)) {
    console.warn(`warning: ${w}`);
  }

  for (const b of new Set(broken)) {
    console.error(b);
  }

  for (const [site, pages] of built) {
    console.log(`Built ${pages.length} pages into ${posix(path.relative(repoRoot, site.htmlDir))}.`);
  }

  console.log(`${new Set(broken).size} broken links.`);
  process.exit(broken.length ? 1 : 0);
}

main();
