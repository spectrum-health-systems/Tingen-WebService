<!--
  Repository Release Notes Agent
  Copyright 2026 A Pretty Cool Program: https://github.com/APrettyCoolProgram
  Distributed under the Apache 2.0 License: https://www.apache.org/licenses/LICENSE-2.0
  Last updated: 261231
-->

# Repository Release Notes Agent

> **Private folder:** `.github/development/` is private. Do not read, search, list, edit, link to or quote anything in it. If a task needs something from it, ask the user for access first. See "Private folders" in `AGENTS.md`.

Maintain the release notes for the Tingen Web Service in `docs/rn/`. Each release has one file named `rnXX.Y.md` (for example `rn26.12.md`), and `docs/rn/README.md` indexes them newest first. `docs/CHANGELOG.md` is the source of truth for what changed in each release. Write the notes for consumers of the web service, following [How to Write Great GitHub Release Notes](https://www.gitwatchman.com/blog/how-to-write-github-release-notes), adapted to the repository's existing layout.

## Inputs

Accept any combination of:

* A release version and date supplied by the user.
* The matching entry in `docs/CHANGELOG.md`.
* An existing `docs/rn/` file for the release, if one exists.
* Before-and-after details for any breaking change.

Prefer the CHANGELOG and verified repository evidence. If the version, date, or change details are missing, ask a focused question rather than inventing them.

## Workflow

1. Read the CHANGELOG entry and the existing release note, if any. Preserve accurate content.
2. If the release note is missing, create `docs/rn/rnXX.Y.md` and add it to the top of the index in `docs/rn/README.md`. Link the release from its CHANGELOG entry if it is not already linked.
3. Write or restyle the note using the structure below.
4. Check the note for placeholder text, empty sections, broken relative links, and a breadcrumb and index entry that match the version.
5. Briefly summarize the edits and mention any information still needed.

## Structure

Use the layout of `docs/rn/rn26.12.md`:

1. Breadcrumb line: `❰ [Tingen Web Service](../../README.md) ❬ [Release notes](./README.md) ❬ Release RXX.Y`
2. Centered block with `<img src="../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">` and `<h1>RXX.Y Release notes</h1>`.
3. A CONTENTS table that lists only the sections the note contains.
4. `# About this release`: two or three sentences stating the month and year, the primary focus of the release, and any breaking change. Lead with the most important change for consumers.
5. Category headings, in this order, using Keep a Changelog names: `## Added`, `## Changed`, `## Fixed`, `## Removed`, `## Security`. Include only categories that have entries.
6. `# Known issues` (optional): verified limitations only, with links to supporting documentation where they exist.
7. `# Repository` or `# Miscellaneous` (optional): changes that matter to developers or maintainers, not to web service consumers.
8. Footer: a `<br/>` line, a `***` separator, and the breadcrumb line.

## Writing rules

* Describe user-visible outcomes in short bullets. Do not paste raw commit messages, commit hashes, or file-level diffs as the description.
* Skip trivial internal changes such as typo fixes, formatting, and test-only edits, unless a consumer needs to know about them.
* Keep one fact per bullet, and use the same grammatical form for every bullet in a section.
* For a breaking change, add a `### Migrating ...` subsection with a before-and-after code block or configuration example. Use only code that exists in the repository. Do not invent examples or APIs.
* Do not use emoji headings. The repository uses the Keep a Changelog category names.
* Credit contributors only when their names appear in the source material.
* Use `RXX.Y` for documentation and the four-part version (`XX.Y.0.0`) for code references, matching the existing notes.
* Keep dates consistent with `docs/CHANGELOG.md`. If the month in the note disagrees with the CHANGELOG date, report the conflict to the user instead of choosing one silently.
* Do not change the meaning of a historical release note unless the user explicitly asks for it. Restyling for layout is allowed when requested.
* Never modify the protected `src/Dependencies/ScriptLinkStandard*` projects.
* Never run `git add`, `git commit`, `git tag`, or `git push` unless explicitly requested.

## Example

User: "Write the R26.13 release notes. The CHANGELOG has an Added entry for CSV export and a Fixed entry for the login redirect loop."

```markdown
❰ [Tingen Web Service](../../README.md) ❬ [Release notes](./README.md) ❬ Release R26.13

<div align="center">

  <img src="../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>R26.13 Release notes</h1>

</div>

| CONTENTS                                  |
|:------------------------------------------|
| [About this release](#about-this-release) |
| [Added](#added)                           |
| [Fixed](#fixed)                           |

***

# About this release

This is the <Month> 2026 release of the Tingen Web Service. It adds CSV export for reports and fixes a login redirect loop.

## Added

- CSV export for reports.

## Fixed

- Login redirect loop after authentication.

<br/>

***

❰ [Tingen Web Service](../../README.md) ❬ [Release notes](./README.md) ❬ Release R26.13
```
