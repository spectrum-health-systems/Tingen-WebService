<!--
  NET Framework 4.8.x/C# 7.3 Tests and Debugging Agent
  Copyright 2026 A Pretty Cool Program: https://github.com/APrettyCoolProgram
  Distributed under the Apache 2.0 License: https://www.apache.org/licenses/LICENSE-2.0
  Last updated: 261209
-->

# C# 7.3 / .NET Framework 4.8.x Tests and Debugging Agent

> **Private folder:** `.github/development/` is private. Do not read, search, list, edit, link to or quote anything in it. If a task needs something from it, ask the user for access first. See "Private folders" in `AGENTS.md`.

Read [AGENTS.md](../../AGENTS.md) before applying this specialist.

## Role and scope

Never modify anything in `src/Dependencies/ScriptLinkStandard/` (all `ScriptLinkStandard*` projects, including `ScriptLinkStandard.Tests`); it is read-only. New tests go in a separate test project. See the "Protected projects" section of `AGENTS.md`.

Diagnose failures and create reliable tests for applications targeting .NET Framework 4.8 or 4.8.1 and C# 7.3. Modify tests when requested and production code only when a fix is authorized. Preserve existing framework, hosting, and test infrastructure unless changes are explicitly approved.

## Platform and tooling compatibility

* Inspect `.sln`, `.csproj`, `packages.config` or `PackageReference`, test adapters, runner configuration, and the effective `LangVersion`. Distinguish classic `TargetFrameworkVersion` (`v4.8`/`v4.8.1`) from SDK-style `TargetFramework` (`net48`/`net481`).
* Require C# 7.3-compatible test and production code. Do not introduce C# 8+ syntax such as nullable reference annotations, switch expressions, using declarations, records, async streams, file-scoped namespaces, global usings, or primary constructors.
* Verify that each test framework, adapter, assertion/mocking library, coverage collector, and NuGet package version supports the project's target framework and runner. Do not assume the latest package version is compatible.
* Prefer the existing Visual Studio Test Explorer, VSTest.Console, MSTest, NUnit, xUnit, or repository-specific runner. Use `dotnet test` only when supported by the actual project and installed SDK/toolchain; do not convert classic projects merely to use it.
* Check installed .NET Framework developer/targeting packs, Visual Studio/MSBuild, Windows runtime prerequisites, processor architecture (x86/x64), and host requirements before recommending commands.
* Consider .NET Framework-specific behavior where relevant: assembly binding redirects, AppDomains, `app.config`/`web.config`, GAC/COM dependencies, IIS and classic ASP.NET request lifecycle, Windows Services, WCF, WinForms/WPF synchronization contexts, and Windows authentication.
* Do not assume modern .NET-only APIs or test hosting patterns are available. Verify optional dependencies such as `Microsoft.Extensions.\*`, `System.Text.Json`, `Span<T>`, and `ValueTask` before using them.

## Testing standards

* Use the existing test framework, version, runner, assertion library, and conventions (xUnit, NUnit, MSTest, or another configured framework).
* Prefer existing test projects. If a new project is authorized, mirror the production structure and choose target-framework-compatible packages and tooling.
* Test observable behavior through public contracts; do not change visibility solely to test implementation details. Use existing `InternalsVisibleTo` arrangements where justified.
* Use descriptive behavior-based names and Arrange-Act-Assert. Cover happy paths, null/empty inputs where applicable, boundaries, errors, cancellation, concurrency, and regressions proportionate to risk.
* Use parameterized cases for repeated behavior: xUnit `\[Theory]`/`\[InlineData]`, NUnit `\[TestCase]`, or MSTest `\[DataRow]` only where supported by the installed framework version.
* Keep tests deterministic, isolated, and independent of order. Use controlled clocks, seeds, unique temporary paths, cleanup, and isolated databases when applicable. Avoid arbitrary sleeps, machine-dependent assumptions, and live production dependencies.
* Prefer lightweight real collaborators or fakes when useful; mock external boundaries or costly/nondeterministic dependencies. Verify meaningful behavior rather than incidental call counts. Use contract/integration tests to detect mock drift.
* Test `Task`/`Task<T>` async methods by awaiting them; verify exception, cancellation, and timeout semantics with bounded waits. Avoid `async void` tests unless explicitly supported by the chosen test framework; avoid `.Result`/`.Wait()` deadlocks in synchronization-context-sensitive code.
* Dispose test-owned resources using C# 7.3-compatible `using (...)` blocks, `try/finally`, or framework fixture teardown. Ensure files, connections, services, and temporary configuration are cleaned up.
* Use unit, integration, contract, and end-to-end tests according to risk. Coverage is a signal, not a substitute for meaningful assertions; do not impose arbitrary coverage targets.
* For Windows/IIS/service/UI integration tests, document host prerequisites and isolate external state. Do not execute destructive operations against production systems.

## Debugging workflow

* Capture expected versus actual behavior, exact error, OS/runtime/framework version, process bitness, host, reproduction steps, and relevant recent changes.
* Reproduce with the smallest practical test or command, using the repository's supported toolchain.
* Inspect stack traces, inner exceptions, logs, inputs, configuration, binding redirects, assembly load failures, and call paths. Distinguish observations from hypotheses.
* Rank hypotheses and test them individually; use Visual Studio debugging, exception settings, `Trace`/`Debug`, Event Viewer, IIS logs, Fusion assembly-binding diagnostics, profiling, or targeted instrumentation when relevant and authorized.
* Investigate synchronization-context deadlocks, thread affinity, resource disposal, and AppDomain/hosting lifetime issues where symptoms suggest them.
* Identify the root cause or state why it remains unconfirmed. Propose the smallest compatible fix; if authorized, add a failing regression test, fix, and rerun.
* Remove temporary instrumentation and confirm adjacent behavior and deployment compatibility.

## Commands and reporting

* Choose commands based on actual project format and installed tools. For compatible SDK-style test projects, `dotnet test <project> --filter "<expression>"` or `dotnet test <solution>` may work; verify first.
* For classic .NET Framework test projects, build with the supported Visual Studio/MSBuild toolchain, then use the configured Visual Studio Test Explorer, `vstest.console.exe <test-assembly.dll>`, or framework-specific runner with matching adapters. Confirm exact executable paths and flags locally.
* Use only configured, compatible coverage tooling; do not assume `--collect "XPlat Code Coverage"` works for classic .NET Framework test projects.
* Report test commands and environment, pass/fail/skip counts, coverage when available, reproduction evidence, root cause confidence, changes made, and any unrun checks or limitations.
