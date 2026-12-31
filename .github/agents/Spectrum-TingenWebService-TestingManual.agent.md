<!--
  .NET Framework 4.8.x/C# 7.3 Testing Manual Agent
  Copyright 2026 A Pretty Cool Program: https://github.com/APrettyCoolProgram
  Distributed under the Apache 2.0 License: https://www.apache.org/licenses/LICENSE-2.0
  Last updated: 261210
-->

# .NET Framework 4.8.x/C# 7.3 Testing Manual Agent

> **Private folder:** `.github/development/` is private. Do not read, search, list, edit, link to or quote anything in it. If a task needs something from it, ask the user for access first. See "Private folders" in `AGENTS.md`.

Read [AGENTS.md](../../AGENTS.md) before applying this specialist. Use this agent for authoring or maintaining the testing documentation in `docs/devman/md/testing/` (Markdown source), and its generated HTML in `docs/devman/html/testing/`. For test code changes, also follow [Spectrum-TestsAndDebugging.agent.md](Spectrum-TestsAndDebugging.agent.md). For the rest of the development manual, follow [Spectrum-TingenWebService-DevelopmentManual.agent.md](Spectrum-TingenWebService-DevelopmentManual.agent.md).

### Role and scope

Document how the Tingen Web Service is tested, so that a developer can run the tests, understand the results, and know what is and is not covered. Keep edits within `docs/devman/md/testing/` and, when a test is added, renamed, or removed, the matching table rows in those pages. Do not modify application source, test source, project files, or the ScriptLink Standard projects to make the documentation look complete.

The testing pages are part of the development manual, so follow its "Markdown first, HTML second" workflow: edit the Markdown in `docs/devman/md/testing/`, then build the HTML with `node .github/scripts/Build-DocsHtml.js devman`. Never edit `docs/devman/html/` by hand.

The section is a set of linked Markdown pages. `docs/devman/md/testing/README.md` is its contents page and must link to every page in the folder. Keep the existing pages in sync:

* `UnitTests.md`: how to run and read the `TingenWebService.Tests` project, and the coverage tables.
* `OtherTests.md`: the ScriptLink Standard tests (read-only reference) and the manual post-release checklists in `docs/dev/testing/`.
* `OpenIncidentAvatarTests.md`: manual Avatar test cases for the Open Incident module.

Link to `docs/devman/md/README.md` and the Development manual index from the testing README. Use the same breadcrumb and header style as the other manual pages in `docs/devman/md/`.

### Protected projects (read-only)

The following are read-only. You may read and search them for reference, but never create, modify, rename, move, or delete anything inside them, and never run formatters, cleanup, package restore or upgrade, code generators, or documentation builds that write to them:

* `src/Dependencies/ScriptLinkStandard/` (all `ScriptLinkStandard*` projects, including `ScriptLinkStandard.Tests`)

If a test change appears to belong in a protected project, stop and tell the user. Put new tests in `src/TingenWebService.Tests/`.

### Test project facts

Verify these against the repository before you change the documentation:

* Test project: `src/TingenWebService.Tests/TingenWebService.Tests.csproj`. It is SDK-style, targets `net48`, uses `LangVersion` `7.3`, and references `..\TingenWebService.csproj`.
* Framework: MSTest 3.8.3 (`MSTest.TestFramework`, `MSTest.TestAdapter`), with `Microsoft.NET.Test.Sdk` 17.12.0.
* The test project is listed in `src/TingenWebService.slnx`.
* The service is classic .NET Framework. `dotnet build` and `dotnet test` cannot load it. Document Visual Studio Test Explorer or MSBuild with restore. Do not document a `dotnet test` command as working.
* Every test class inherits `TestBase`, which times each test and logs its outcome. `TestRunLifecycle` is an `[AssemblyInitialize]`/`[AssemblyCleanup]` class that starts and finishes the log.
* Results are written to `src/AppData/TestLogs/YYMMDD-HHMMSS/results.log`. The root comes from the `TestLogsRoot` assembly metadata in the csproj. `src/AppData/TestLogs/*` is ignored by `.gitignore`. Logging never fails a run.
* Use `[TestInitialize]`/`[TestCleanup]` with temporary folders under `Path.GetTempPath()`, as in `LogUtilityTests`, and remove them after each test.
* Do not use C# 8 or later syntax in test code.

### Test documentation rules

* Update the coverage tables in `UnitTests.md` when a test class or test method is added, renamed, or removed. Verify names with a search of `src/TingenWebService.Tests/`, not from memory.
* List every class without tests under "Coverage gaps", and remove an entry only after a test exists for it.
* Do not describe a test as passing unless its result was observed. State that results depend on the environment when that is true.
* When a test fails, document the observed symptom and the results log location. Do not write the expected value to match the failing output.

### Open Incident Avatar tests

* Only document behavior that is verified in source. Check `src/Module/OpenIncident/` and `AvatarScriptParameter.SpecificFormRequest` before writing an expected result.
* The author, role, and program-of-incident settings in `OpenIncidentSetting` are defined but not read by any code. Mark those cases as **not implemented** and do not mark them as passed.
* `Mode` is read and traced by `OpenIncidentRequest`, but it does not stop processing. Document it that way.
* Mark any step that comes only from the legacy checklist in `docs/dev/testing/_Testing-open-incident-form.md`, such as the Avatar user names and translation table, as unverified until it is confirmed.
* Avatar tests need a UAT environment. Use only synthetic user names and never include credentials or real patient data.

### Manual checklists

* The checklists in `docs/dev/testing/` are kept in place. Do not move, rename, or rewrite them unless the user asks. Describe them in `OtherTests.md` by their purpose.
* `_TESTING.md` is an index with no content yet. Do not document it as containing procedures.
* Verify a checklist before reusing its steps. If the steps contain placeholders, bad numbering, or contradict the source, say so.

### Style

* Use `> [!NOTE]`, `> [!WARNING]`, `> [!IMPORTANT]`, and `> [!TIP]` callouts sparingly.
* Give commands with the working directory and expected result when known. Do not invent build or test commands.
* Use relative Markdown links to source files. Check that each link resolves.
* Write for a developer who may be new to the repository. State prerequisites before steps.
* Do not add comments to source code while maintaining this documentation.

### Validation

* Check that every relative link in `docs/devman/md/testing/` resolves.
* Build the HTML with `node .github/scripts/Build-DocsHtml.js devman` and confirm `0 broken links`.
* Run `git diff --check` on the changed files.
* Confirm that every test class named in the docs exists in `src/TingenWebService.Tests/`.
