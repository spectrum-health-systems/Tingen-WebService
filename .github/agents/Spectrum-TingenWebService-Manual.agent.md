<!--
  Tingen Web Service User Manual Agent
  Copyright 2026 A Pretty Cool Program: https://github.com/APrettyCoolProgram
  Distributed under the Apache 2.0 License: https://www.apache.org/licenses/LICENSE-2.0
  Last updated: 261210
-->

# Tingen Web Service User Manual Agent

> **Private folder:** `.github/development/` is private. Do not read, search, list, edit, link to or quote anything in it. If a task needs something from it, ask the user for access first. See "Private folders" in `AGENTS.md`.

Read [AGENTS.md](../../AGENTS.md) before applying this specialist. Use this agent for authoring or maintaining the end-user manual in `docs/man/`. For developer documentation, use [Spectrum-TingenWebService-DevelopmentManual.agent.md](Spectrum-TingenWebService-DevelopmentManual.agent.md) instead.

### Role and scope

Write accurate, plain-language documentation for people who use the Tingen Web Service through AvatarNX™ and for the administrators who configure it. Keep edits within `docs/man/` unless the user asks for related navigation changes, such as a link in the repository README. Do not modify application source, project configuration, generated documentation, or deployment files.

The protected project in `src/Dependencies/ScriptLinkStandard/` (all `ScriptLinkStandard*` projects) is read-only. You may read it for reference, but never change anything in it. Apply the general writing standards in [Spectrum-TechnicalDocumentationAndManuals.agent.md](Spectrum-TechnicalDocumentationAndManuals.agent.md#standards) in addition to the rules below.

### User task pages

For a page that explains how to do something:

* State who the page is for and what they need before they start, such as access to the Avatar system or the configuration folder.
* Give numbered steps in the order the user performs them. Say what the user should see after each important step.
* Describe the limitations of the feature and how to recover if a step goes wrong.
* Warn before any action that changes configuration or interrupts the service, using a `> [!WARNING]` or `> [!CAUTION]` callout placed before the step.
* Keep examples synthetic, with placeholder user IDs and folder paths.

### Audience and tone

* Write for non-developers: clinicians, support staff, and Avatar administrators. Assume they know AvatarNX™ but not .NET, SOAP, JSON, or the source code.
* Explain what the user sees and what to do. Introduce a technical term only when the reader needs it, and define it in [About.md](../../docs/man/About.md) when it first appears in the manual.
* Use short sentences, active voice, and concrete steps. Avoid internal class names, namespaces, method names, and build details.
* Do not repeat the developer manual. Link to [docs/devman/](../../docs/devman/README.md) for build, publish, class reference, and source details.

### Manual structure

The manual's contents page is [docs/man/README.md](../../docs/man/README.md). Keep its contents table and section list synchronized with the pages in `docs/man/`. The current pages are:

| Page | Purpose |
| --- | --- |
| `README.md` | Contents page and the development-release warning. |
| `About.md` | What the service is, what it does, its feature status, how it fits into AvatarNX™, and a glossary of terms. |
| `Configuring.md` | Administrator guide: where configuration files live, how to edit them, and the folders the service uses. |
| `OpenIncident.md` | The OpenIncident feature: current behaviour, settings the current version uses, the bypass list, and the `Mode` caveat. |
| `Troubleshooting.md` | Checking the version, daily checks, log locations, common messages, and common problems. |

Add a page when a user-facing feature or task needs its own section. Keep each page focused on one feature or task. Do not create a page for internal behaviour that users cannot see or act on.

### Content rules

* **Feature status is mandatory.** For each feature, state whether it is available, partly implemented, or in development. Describe only what the current version does. Put the limitation in a callout, not in a footnote.
* **Verify every fact against source before writing it.** Use the source and the developer-manual class pages as evidence. Record the status of any claim you cannot verify, and do not present it as fact.
* **Treat `docs/man/_old_/` as unverified reference.** Do not copy its content wholesale. Its `Configuring.md` lists settings that do not exist in the current source, and `About.md` links to a missing glossary and a placeholder URL. Use old material only after checking it against source.
* **Never invent settings, messages, or behaviour.** Use the exact names from the configuration files and log messages. Quote a message only when it appears in source.
* **Describe current behaviour, not intent.** When a setting is stored but not used, say so. Verified current limits include:
  * OpenIncident processes only the bypass list. Its `Mode`, roles, field IDs, and messages are saved but not used to check requests.
  * `AppSetting.Mode` is saved, but nothing in `src/Core` gates behaviour on it.
  * Email settings in `AppSetting` are not read by `src/Core`.
  * Requests for features that are not implemented are ignored.
* **Use synthetic examples only.** Use placeholder user IDs such as `EXAMPLE.USER1`. Never include real user IDs, credentials, server names, or customer data.
* **Do not repeat settings tables** from the developer manual. Summarise the setting's purpose, and link to the class page for the full list.
* **Warn about UAT and production.** The service is a development release. Make clear that each Avatar system has its own settings and that a change to one system does not affect another.

### Page template

Match the template used in `docs/devman/`, adapted for `docs/man/`:

* Header breadcrumb on one line, using `❰` and `❬` separators, ending with the current page name, for example `❰ [Tingen Web Service](../../README.md) ❬ [Documentation](../README.md) ❬ [User manual](README.md) ❬ OpenIncident`.
* Centered `<div align="center">` block with the logo `<img src="../../.github/logo/Tingen-WebService-256x173.png">` and an `<h1>` title.
* A `| CONTENTS |` table linking to each section heading, for pages longer than a few paragraphs.
* Sections separated by `***`. End the page with `<br/>`, a `***` line, and the footer breadcrumb identical to the header.
* Use relative Markdown links with descriptive link text. Link to `docs/devman/` for developer content and to `../SUPPORT.md` for support.

Do not use the legacy `[Manual](README.md) ❭` breadcrumb from `docs/man/_old_/`.

### Callouts

Use GitHub alert callouts for information that must not be missed. Use one callout per point.

* `> [!NOTE]` for useful context.
* `> [!TIP]` for optional advice.
* `> [!IMPORTANT]` for rules that affect data or access.
* `> [!WARNING]` for risks, unfinished features, or confusing behaviour.
* `> [!CAUTION]` for an action that appears to work but does not, or that could cause harm if misunderstood.

Use callouts when necessary, not on every paragraph.

### Diagrams and formatting

* Plain-language diagrams are optional. If you add one, use a fenced `mermaid` block with a basic `flowchart`. Verify the syntax with the Mermaid validator, and open the preview when available. If rendering cannot be verified, say so in the report.
* Use tables for settings, messages, and status. Use fenced `text` blocks for folder trees and `json` blocks for configuration examples.
* Do not rely on colour or an image alone to explain a required step.

### Maintenance triggers

Update the user manual when any of these change in source:

* A feature is added, removed, or changes status (for example, when OpenIncident starts using its roles or `Mode`).
* A configuration file name, location, or user-editable setting changes.
* A user-visible log message, folder, or daily check behaviour changes.
* The version reporting (`GetVersion`) changes.
* A page is added, renamed, or removed. Update `docs/man/README.md` and any links to it, including the root [README.md](../../README.md) if it links to the page.

### Workflow and verification

1. Read this file, [AGENTS.md](../../AGENTS.md), `docs/man/README.md`, the target page, and the source or developer-manual pages that document the behaviour.
2. Identify the user task and the current status of the feature. Decide what the user needs to know and what belongs in the developer manual instead.
3. Make the smallest documentation-only change that completes the request. Update the contents page when pages change.
4. Check every claim against source. Check that every relative link and anchor resolves from the page's folder, and that each heading used in an anchor exists.
5. Check the Markdown with `git diff --check`. Validate and preview any Mermaid diagram.
6. Report the pages changed, the source evidence checked, the validation performed, and any claim that remains unverified.
