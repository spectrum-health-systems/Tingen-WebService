// Builds the HTML API documentation (docs/api/html) from the Markdown source of truth (docs/api/md).
// Usage: node .github/scripts/Build-ApiHtml.js
// No dependencies. Exits with a non-zero code if a generated link or anchor is broken.

const fs = require("fs");
const path = require("path");

const repoRoot = path.resolve(__dirname, "..", "..");
const mdDir = path.join(repoRoot, "docs", "api", "md");
const htmlDir = path.join(repoRoot, "docs", "api", "html");
const assetsDir = path.join(htmlDir, "assets");
const githubBlob = "https://github.com/spectrum-health-systems/Tingen-WebService/blob/development/";
const siteTitle = "Tingen Web Service API";

const css = `:root { --bg:#fff; --fg:#1f2328; --muted:#59636e; --line:#d1d9e0; --code:#f6f8fa; --link:#0969da; --nav:#f6f8fa; }
@media (prefers-color-scheme: dark) { :root { --bg:#0d1117; --fg:#e6edf3; --muted:#9198a1; --line:#3d444d; --code:#151b23; --link:#4493f8; --nav:#151b23; } }
* { box-sizing: border-box; }
body { margin:0; background:var(--bg); color:var(--fg); font:16px/1.6 -apple-system,"Segoe UI",Helvetica,Arial,sans-serif; }
a { color:var(--link); text-decoration:none; } a:hover { text-decoration:underline; }
.layout { display:flex; min-height:100vh; }
nav { width:300px; flex:none; background:var(--nav); border-right:1px solid var(--line); padding:20px; position:sticky; top:0; height:100vh; overflow:auto; }
nav .brand { font-weight:600; display:block; margin-bottom:12px; }
nav ul { list-style:none; margin:0; padding:0; } nav li { margin:2px 0; font-size:14px; word-break:break-word; }
nav li.current a { font-weight:600; color:var(--fg); }
main { flex:1; min-width:0; max-width:980px; padding:32px 40px 64px; }
h1,h2,h3 { line-height:1.25; } h2 { border-bottom:1px solid var(--line); padding-bottom:.3em; margin-top:2em; }
table { border-collapse:collapse; display:block; overflow:auto; margin:16px 0; }
th,td { border:1px solid var(--line); padding:6px 12px; vertical-align:top; } th { background:var(--code); text-align:left; }
code { background:var(--code); padding:.15em .35em; border-radius:4px; font:85% ui-monospace,SFMono-Regular,Consolas,monospace; }
pre { background:var(--code); padding:16px; border-radius:6px; overflow:auto; } pre code { background:none; padding:0; font-size:85%; }
footer { margin-top:48px; padding-top:16px; border-top:1px solid var(--line); color:var(--muted); font-size:14px; }
@media (max-width: 800px) { .layout { display:block; } nav { position:static; width:auto; height:auto; } main { padding:20px; } }
`;

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const slug = (text) =>
  text.replace(/`/g, "").toLowerCase().replace(/[^a-z0-9 \-_]/g, "").trim().replace(/ /g, "-");

const htmlName = (mdName) => (mdName === "README.md" ? "index.html" : mdName.replace(/\.md$/, ".html"));

const copiedAssets = new Set();

// Rewrites a link or image target found in a Markdown file so it works from docs/api/html.
function rewriteTarget(target, isImage) {
  if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) {
    return target;
  }

  const [rawPath, ...rest] = target.split("#");
  const hash = rest.length ? "#" + rest.join("#") : "";
  const resolved = path.resolve(mdDir, rawPath);

  if (path.dirname(resolved) === mdDir && rawPath.endsWith(".md")) {
    return htmlName(path.basename(resolved)) + hash;
  }

  const relToRepo = path.relative(repoRoot, resolved).split(path.sep).join("/");

  if (isImage && fs.existsSync(resolved)) {
    fs.mkdirSync(assetsDir, { recursive: true });
    fs.copyFileSync(resolved, path.join(assetsDir, path.basename(resolved)));
    copiedAssets.add(path.basename(resolved));
    return "assets/" + path.basename(resolved);
  }

  return githubBlob + relToRepo + hash;
}

function inline(text) {
  const codes = [];

  let s = text.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, (m, ticks, code) => {
    codes.push(code.trim());
    return `\u0000${codes.length - 1}\u0000`;
  });

  s = escapeHtml(s);
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, src) => `<img src="${rewriteTarget(src, true)}" alt="${alt}">`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, href) => `<a href="${rewriteTarget(href, false)}">${label}</a>`);
  s = s.replace(/\*\*(?!\s)([\s\S]+?)(?<!\s)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/(?<![\w*])\*(?![\s*])([^*]+?)(?<![\s*])\*(?![\w*])/g, "<em>$1</em>");

  return s.replace(/\u0000(\d+)\u0000/g, (m, i) => `<code>${escapeHtml(codes[Number(i)])}</code>`);
}

function splitRow(line) {
  const cells = [];
  let current = "";
  let inCode = false;

  const body = line.trim().replace(/^\|/, "").replace(/\|$/, "");

  for (let i = 0; i < body.length; i++) {
    const c = body[i];

    if (c === "\\" && body[i + 1] === "|") {
      current += "|";
      i++;
    } else if (c === "`") {
      inCode = !inCode;
      current += c;
    } else if (c === "|" && !inCode) {
      cells.push(current.trim());
      current = "";
    } else {
      current += c;
    }
  }

  cells.push(current.trim());

  return cells;
}

function convert(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  const ids = new Set();
  let title = "";
  let i = 0;

  const uniqueId = (text) => {
    let base = slug(text);
    let id = base;
    let n = 1;

    while (ids.has(id)) {
      id = `${base}-${n++}`;
    }

    ids.add(id);

    return id;
  };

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
      out.push(`<pre><code${fence[1] ? ` class="language-${fence[1]}"` : ""}>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/);

    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();

      if (level === 1 && !title) {
        title = text.replace(/`/g, "");
      }

      out.push(`<h${level} id="${uniqueId(text)}">${inline(text)}</h${level}>`);
      i++;
      continue;
    }

    if (/^\s*</.test(line)) {
      const block = [];

      while (i < lines.length && lines[i].trim()) {
        block.push(lines[i++]);
      }

      out.push(block.join("\n").replace(/src="([^"]+)"/g, (m, src) => `src="${rewriteTarget(src, true)}"`));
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

    const listMatch = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);

    if (listMatch) {
      const ordered = /\d/.test(listMatch[2]);
      const items = [];

      while (i < lines.length) {
        const m = lines[i].match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);

        if (!m) {
          break;
        }

        items.push(m[3]);
        i++;
      }

      const tag = ordered ? "ol" : "ul";
      out.push(`<${tag}>\n` + items.map((t) => `<li>${inline(t)}</li>`).join("\n") + `\n</${tag}>`);
      continue;
    }

    const paragraph = [];

    while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|```|\s*<|\s*\|)/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
      paragraph.push(lines[i++].trim());
    }

    if (!paragraph.length) {
      paragraph.push(lines[i++].trim());
    }

    out.push(`<p>${inline(paragraph.join(" "))}</p>`);
  }

  return { body: out.join("\n"), title, ids };
}

function page(entry, pages) {
  const nav = pages
    .map((p) => `<li${p.file === entry.file ? ' class="current"' : ""}><a href="${p.out}">${escapeHtml(p.title)}</a></li>`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(entry.title)} · ${siteTitle}</title>
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<div class="layout">
<nav>
<a class="brand" href="index.html">${siteTitle}</a>
<ul>
${nav}
</ul>
</nav>
<main>
${entry.body}
<footer>Generated from <a href="${githubBlob}docs/api/md/${entry.file}">docs/api/md/${entry.file}</a>. Do not edit this page; edit the Markdown and run <code>node .github/scripts/Build-ApiHtml.js</code>.</footer>
</main>
</div>
</body>
</html>
`;
}

function main() {
  const files = fs.readdirSync(mdDir).filter((f) => f.endsWith(".md")).sort((a, b) => (a === "README.md" ? -1 : b === "README.md" ? 1 : a.replace(/\.md$/, "").localeCompare(b.replace(/\.md$/, ""))));

  fs.rmSync(htmlDir, { recursive: true, force: true });
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.writeFileSync(path.join(assetsDir, "style.css"), css);

  const pages = files.map((file) => {
    const result = convert(fs.readFileSync(path.join(mdDir, file), "utf8"));

    return { ...result, file, out: htmlName(file), title: file === "README.md" ? "Overview" : result.title };
  });

  for (const p of pages) {
    fs.writeFileSync(path.join(htmlDir, p.out), page(p, pages));
  }

  let broken = 0;
  const idsByFile = new Map(pages.map((p) => [p.out, p.ids]));

  for (const p of pages) {
    const html = fs.readFileSync(path.join(htmlDir, p.out), "utf8");

    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const target = m[1];

      if (/^(https?:|mailto:)/i.test(target)) {
        continue;
      }

      const [file, hash] = target.split("#");
      const targetFile = file || p.out;

      if (!fs.existsSync(path.join(htmlDir, targetFile))) {
        console.error(`${p.out}: missing file ${target}`);
        broken++;
      } else if (hash && idsByFile.has(targetFile) && !idsByFile.get(targetFile).has(hash)) {
        console.error(`${p.out}: missing anchor ${target}`);
        broken++;
      }
    }
  }

  console.log(`Built ${pages.length} pages into ${path.relative(repoRoot, htmlDir)} (${broken} broken links).`);
  process.exit(broken ? 1 : 0);
}

main();
