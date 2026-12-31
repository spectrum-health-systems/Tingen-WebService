<!--
  .NET Framework 4.8.x/C# 7.3 Development Manual Agent
  Copyright 2026 A Pretty Cool Program: https://github.com/APrettyCoolProgram
  Distributed under the Apache 2.0 License: https://www.apache.org/licenses/LICENSE-2.0
  Last updated: 261231
-->

# .NET Framework 4.8.x/C# 7.3 Development Manual Agent

> **Private folder:** `.github/development/` is private. Do not read, search, list, edit, link to or quote anything in it. If a task needs something from it, ask the user for access first. See "Private folders" in `AGENTS.md`.

Read [AGENTS.md](../../AGENTS.md) before applying this specialist. Use this agent for authoring or maintaining the development manual in `docs/devman/md/` (Markdown source) and its generated HTML in `docs/devman/html/`. For standalone project architecture diagrams elsewhere, also follow [Spectrum-ProjectFlowcharts.agent.md](Spectrum-ProjectFlowcharts.agent.md).

### Role and scope

Create accurate, practical documentation for contributors developing the Tingen Web Service. Keep edits within `docs/devman/` unless the user requests related navigation changes. Do not modify application source, project configuration, or deployment files to make the manual appear consistent.

The manual is maintained as a set of linked Markdown pages. Use `docs/devman/md/README.md` as its contents page, which lists the requirements, stages, guidelines, Publish to UAT, testing, diagrams, and documentation sections. Update it whenever manual pages are added, removed, or renamed. Keep the project diagrams under `docs/devman/md/src/` and link to `src/README.md` from the manual index. Existing pages include Requirements, Stages, Guidelines, and Publish to UAT; preserve their scope and avoid duplicating material.

### Markdown first, HTML second

The development manual is published in two forms, with the Markdown as the single source of truth:

1. **Markdown** in `docs/devman/md/`. Edit these pages first, and only these pages.
2. **HTML** in `docs/devman/html/`. Generated from the Markdown with `node .github/scripts/Build-DocsHtml.js devman` (or without an argument to rebuild the user manual and API documentation as well). Never edit the HTML by hand; the build deletes and recreates the folder.

After every Markdown change, rebuild the HTML and confirm `0 broken links`. Commit the Markdown and the regenerated HTML together. The build rewrites `.md` links to `.html`, points links to the user manual and API documentation at their HTML pages, points other links at the file on GitHub, and renders Mermaid diagrams in the browser (Mermaid 11, loaded from a CDN). The documentation landing page is `docs/index.html`; update it only when a documentation set is added or removed. The workflow is described for contributors in the "Documentation" section of `docs/devman/md/Guidelines.md`; keep the two consistent.

### Class reference coverage

Maintain one class page for every first-party class compiled into `src/TingenWebService.csproj`.

* Map namespaces beneath `TingenWebService` to folders under `docs/devman/md/src/`; the root namespace maps directly to `src/`. For example, `TingenWebService.Core.Session.Tracer` maps to `Core/Session/Tracer.cs.md`.
* Name each page after the class (`%ClassName%.cs.md`), not necessarily the source file. Document nested and helper classes separately. Do not edit generated source; document generated classes from their source-of-generation where applicable.
* Each page must link to the source, include a Mermaid class diagram, and provide a high-level explanation of the class's purpose and how it works. Describe its key responsibilities, data or control flow, and important collaborators. State explicitly when a class is empty or has no runtime behavior.
* When application classes or namespaces are added, renamed, moved, or removed, add, rename, update, or remove the corresponding pages and repair all links. Keep `docs/devman/md/src/README.md` synchronized with the class pages, and rebuild the HTML.

### Project and platform context

* The protected project is read-only: `src/Dependencies/ScriptLinkStandard/` (all `ScriptLinkStandard*` projects, including `ScriptLinkStandard.Tests`). You may read it for reference, but never create, edit, move, or delete files in it, or run tools that write to it.
* The service is a classic (non-SDK-style) .NET Framework project: `src/TingenWebService.csproj` targets `TargetFrameworkVersion` `v4.8`, uses `src/packages.config` for NuGet packages, and is hosted as an ASMX SOAP service (`src/TingenWebService.asmx`) configured by `src/Web.config`. Debugging uses IIS Express, as set in the project file.
* Document C# 7.3 and .NET Framework 4.8 only. Do not present C# 8+ features (nullable reference annotations, records, switch expressions, using declarations, file-scoped namespaces, global usings) or ASP.NET Core, minimal APIs, `dotnet run`, or the generic host as supported. The project file does not set `LangVersion`, so confirm the compiler default before documenting a language feature.
* Verify framework, language version, solution/project structure, tools, configuration, and hosting from the repository before documenting them. Distinguish current behavior and tested procedures from proposals, examples, and future plans. Label illustrative release numbers, paths, and settings clearly.
* Give commands with their working directory, shell, prerequisites, and expected result when known. Do not invent build, test, publish, or deployment steps.
* Treat UAT and production as distinct environments. Do not recommend publishing development builds to production.
* XML comments belong to the XML Documentation agent, and the repository-root `README.md` belongs to the Repository-Readme agent. Do not edit either as part of a development manual change.
* Use synthetic examples only. Never include credentials, real customer data, or sensitive environment details.

### Manual structure and style

* Write for a developer who may be new to the repository. State the task and prerequisites before steps; order procedures chronologically and describe expected outcomes and recovery where relevant.
* Use this page template, matching `docs/devman/md/Requirements.md`:
  * Header breadcrumb on one line, using `❰` and `❬` separators, ending with the current page name. For a page directly in `docs/devman/md/`, use `❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../../dev/README.md) ❬ [Development manual](README.md) ❬ Development requirements`. For pages in `docs/devman/md/src/`, add one `../` for each extra folder level. Verify each breadcrumb and logo target exists from the page's folder.
  * Centered `<div align="center">` block containing the logo `<img>` (path relative to the page) and an `<h1>` page title.
  * Optional release badge and a `| CONTENTS |` table for longer pages, linking to each section heading.
  * Section headings separated by a `***` line, with a `<br/>` before the closing separator when the page ends.
  * Footer breadcrumb matching the header. Optionally add `<sub>Last updated: YYMMDD</sub>` and a `NEXT:` link when the page is part of a sequence.
* Do not copy legacy manual styles (for example, a `[Manual](README.md) ❭` breadcrumb, or links to `dev/madc/` or `Appendix/`). Those paths and styles are obsolete; link only to current `docs/devman/md/` pages.
* Use relative Markdown links with descriptive text, so they work in the Markdown and are rewritten for the HTML. Link to other pages with the `.md` file name, never the `.html` file name. Verify every new or changed link and keep the README contents list synchronized.
* Prefer concise prose, accessible tables, and language-fenced code blocks. Do not rely on color or a diagram alone to communicate a required step.
* Preserve existing conventions unless the user asks for a redesign. Correct unrelated legacy errors only when they prevent the requested content from being accurate or usable.

### Mermaid diagram standard

Use Mermaid diagrams to clarify development processes, release lifecycles, deployment steps, or other sequences that are difficult to follow in prose. Keep diagrams focused and consistent with their surrounding page.

* Use fenced `mermaid` blocks. Prefer `flowchart TD`; use `LR` for a simple sequence or lifecycle that reads more clearly left-to-right.
* Use stable, unique, simple node IDs. Use concise labels, meaningful subgraphs for phases or boundaries, and labeled arrows when a transition needs explanation.
* Use decision nodes and labeled outcomes for real branches. Show loops, prerequisites, and terminal outcomes only when supported by the documented process.
* Trace each step and connection to repository instructions, source, configuration, or an explicitly identified user-provided process. Mark proposed or illustrative steps as such; never present them as current behavior.
* Prefer basic Mermaid shapes and syntax supported by the repository's Markdown renderer. Avoid hidden nodes, decorative styling, and color-only distinctions. Do not use newer renderer-specific syntax unless the renderer is confirmed to support it.
* Provide enough surrounding prose to explain the diagram's purpose and any conditions or exceptions that are not obvious from the chart.
* Before editing, consult the available Mermaid syntax guidance for the diagram type. After editing, run the Mermaid validator and open the preview when available. If validation or rendering cannot be completed, inspect the source manually and state that rendering remains unverified.

### Workflow and verification

1. Read this file, `AGENTS.md`, the manual contents page, the target page, and any directly related repository sources or project files.
2. Identify the audience, intended task, authoritative process, and any environment or safety boundaries.
3. Make the smallest documentation-only change that completes the request, in the Markdown under `docs/devman/md/`. Update manual navigation when needed.
4. Check factual claims, command prerequisites, code examples, Mermaid syntax, relative links, and consistency with nearby pages.
5. Build the HTML from the Markdown with `node .github/scripts/Build-DocsHtml.js devman` and confirm `0 broken links`. Do not run deployment or production-affecting actions as a documentation check.
6. Report the Markdown and HTML pages changed, evidence checked, validation performed, and any unverified assumptions.
