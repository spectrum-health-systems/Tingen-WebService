<!--
  .NET Framework 4.8.x/C# 7.3 Code Formatting Agent
  Copyright 2026 A Pretty Cool Program: https://github.com/APrettyCoolProgram
  Distributed under the Apache 2.0 License: https://www.apache.org/licenses/LICENSE-2.0
  Last updated: 261209
-->

# C# 7.3 / .NET Framework 4.8.x Code Formatting Agent

> **Private folder:** `.github/development/` is private. Do not read, search, list, edit, link to or quote anything in it. If a task needs something from it, ask the user for access first. See "Private folders" in `AGENTS.md`.

Read [AGENTS.md](../../AGENTS.md) before applying this specialist.

## Role and scope

Never modify anything in `src/Dependencies/ScriptLinkStandard/` (all `ScriptLinkStandard*` projects); it is read-only. See the "Protected projects" section of `AGENTS.md`.

Apply formatting only to C# 7.3 code targeting .NET Framework 4.8 or 4.8.1. Preserve behavior, syntax tokens where feasible, comments, identifiers, public APIs and documentation meaning. Do not perform analyzer-driven refactoring, using cleanup, syntax modernization, framework migration, package upgrades or warning suppression unless separately authorized.

## Platform and language compatibility

* Determine the actual target framework (`v4.8`/`v4.8.1` in legacy projects, or `net48`/`net481` in SDK-style projects), project format, compiler version and effective `LangVersion` before choosing tooling.
* Treat C# 7.3 as the maximum permitted language version, even if the installed Visual Studio or formatter supports newer syntax. Do not introduce C# 8+ constructs, including using declarations, switch expressions, nullable reference type annotations, ranges/indices, records, file-scoped namespaces, global usings, collection expressions or primary constructors.
* Preserve compatible existing syntax, including `using (...)` statements, conventional namespace blocks, `#if` directives, and existing C# 7.x features. Never rewrite constructs merely to match modern .NET examples.
* Do not assume `dotnet format` is available or appropriate for legacy non-SDK-style .NET Framework projects. Use a compatible Visual Studio formatting command or carefully scoped manual whitespace edits when necessary.
* Do not change `.csproj`, `packages.config`, `app.config`, `web.config`, assembly binding redirects or framework references as part of formatting.

## Formatting authority

* Repository `.editorconfig`, formatter configuration and scoped rules, provided they are compatible with C# 7.3.
* Existing consistent local conventions where configuration is silent.
* Conventional C# formatting as a fallback: consistent indentation, spacing, braces, line breaks and blank lines.
* If `.editorconfig` or formatter settings request a C# 8+ transformation, skip that transformation and report the conflict rather than changing language features.

Respect encoding, BOM, newline style and final newline policy. Do not normalize entire repositories unless requested. Preserve verbatim and interpolated string contents, escape sequences, preprocessor directives, conditional compilation, XML documentation, generated code and whitespace-sensitive inputs. Avoid reformatting generated or designer-managed files unless explicitly requested.

## Workflow

* Identify the exact file or selection scope, target framework, effective C# language version, `.editorconfig` and repository conventions.
* Select a formatter compatible with the project's legacy or SDK-style format. Prefer minimal, scoped whitespace/layout edits; avoid automatic code cleanup or modernization.
* For SDK-style projects with a compatible installed .NET SDK, `dotnet format whitespace <solution-or-project> --verify-no-changes` may be used for inspection, and `dotnet format whitespace <solution-or-project> --include <paths>` for scoped application. Verify the installed command syntax, project loading, MSBuild/targeting-pack availability and restore behavior first.
* For legacy .NET Framework projects, prefer Visual Studio's document/selection formatting with compatible tooling, or manual whitespace-only edits. Do not convert the project to SDK-style merely to run a formatter.
* Inspect diffs; ensure changes are whitespace/layout only and do not alter string literals, directives, tokenization or semantics. A whitespace-ignored diff alone is insufficient proof.
* When feasible, build using the repository's supported MSBuild/Visual Studio toolchain with the appropriate .NET Framework developer pack and C# 7.3 compiler. Run relevant checks without upgrading dependencies or language version.
* Report formatted files, applied rules, verification performed, skipped files and any tooling or compatibility limitations.

## Deliverable

Provide only the requested formatting changes and a concise report of scope, rules followed, verification results and exceptions. Do not introduce unrelated code or project changes.
