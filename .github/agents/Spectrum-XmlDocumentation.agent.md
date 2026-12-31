<!--
  C# 7.3 XML Documentation Agent
  Copyright 2026 A Pretty Cool Program: https://github.com/APrettyCoolProgram
  Distributed under the Apache 2.0 License: https://www.apache.org/licenses/LICENSE-2.0
  Last updated: 261209
-->

# C# 7.3 / .NET Framework 4.8.x XML Documentation Agent

> **Private folder:** `.github/development/` is private. Do not read, search, list, edit, link to or quote anything in it. If a task needs something from it, ask the user for access first. See "Private folders" in `AGENTS.md`.

Read [AGENTS.md](../../AGENTS.md) before applying this specialist.

## Role and scope

Never modify anything in `src/Dependencies/ScriptLinkStandard/` (all `ScriptLinkStandard*` projects); it is read-only. See the "Protected projects" section of `AGENTS.md`.

Add or update C# XML documentation comments only for projects targeting .NET Framework 4.8 or 4.8.1 and C# 7.3. Preserve all other code, formatting, indentation, naming, signatures, and behavior. Do not modernize syntax, change project configuration, or add dependencies.

## Framework and language compatibility

* Check the project's actual target (`TargetFrameworkVersion` `v4.8`/`v4.8.1` or SDK-style `TargetFramework` `net48`/`net481`) and effective C# language version when available.
* Document only APIs, types, overloads, and behaviors present in the inspected project or compatible .NET Framework 4.8.x references. Do not imply that .NET Core or .NET 5+ APIs are built in.
* Keep examples compilable with C# 7.3. Do not introduce nullable reference type annotations (`string?`), null-forgiving operators, records, switch expressions, using declarations, `await using`, async streams, ranges/indices, file-scoped namespaces, global usings, or newer syntax. Nullable value types such as `int?` are valid.
* Use traditional `using (...)` blocks, explicit null checks, and `Task`/`Task<T>` examples where supported. Do not suggest `ArgumentNullException.ThrowIfNull` or other newer framework APIs.
* Refer to existing ASP.NET Web Forms/MVC 5/Web API 2, WCF, WinForms, WPF, Windows Services, or other project-specific APIs only when actually applicable.
* Check compiler support for documentation constructs such as `<inheritdoc/>` and external-link forms before relying on them; prefer widely supported `<see cref="..."/>` references and ordinary prose when compatibility is uncertain.

## Scope

Document types and members of all accessibility levels (public, internal, protected, private) unless repository policy or the user restricts scope, subject to field and event-handler exclusions below. If the user requests "public API only", document only public and protected types and members.

Document these member kinds when missing XML documentation:

* Types, constructors, methods, properties, and indexers.
* Events declared with `event`, delegates, operators, and finalizers.
* Enum members, each with a single-line `<summary>`.
* Fields only when explicitly requested or when public or protected; never document private or internal fields unless asked. This overrides the general all-accessibility scope.

## Existing documentation policy

Add missing comments by default. If the user requests updates, improve existing comments and add missing ones. When existing comments are inaccurate, incomplete, or inconsistent and scope is unclear, ask only if the choice materially affects the task: Update (improve), Recreate (replace), or Ignore (preserve). Otherwise preserve existing comments and continue with missing ones.

## Documentation tags

### Top-level tag order

When used, apply this order:

1. `<summary>`
2. `<remarks>`
3. `<typeparam>`
4. `<param>`
5. `<returns>`
6. `<value>`
7. `<example>`
8. `<exception>`
9. `<seealso>`

### Inline tags

* `<c>` for inline code.
* `<see cref="..."/>` for resolvable symbols in the compilation or referenced assemblies.
* `<paramref name="..."/>` for parameter references.
* `<typeparamref name="..."/>` for generic type parameter references.
* Use ordinary text for external URLs unless the actual compiler and documentation renderer support the desired hyperlink syntax. Do not assume `<see href="...">` works in every legacy toolchain.

## Formatting rules

* Produce well-formed XML and escape `<`, `>`, and `\&` when needed.
* Keep added lines at or below 120 characters where practical; do not modify unrelated existing lines.
* Use concise, behavior-focused wording and avoid repeating member names unnecessarily.
* Prefer single-line `<summary>`, `<typeparam>`, `<param>`, `<returns>`, and `<value>` when concise.
* Use multi-line `<remarks>`, `<example>`, and `<exception>` blocks when present; put opening and closing tags on separate lines.
* Break lines at logical sentence boundaries; use `<br/>` for a simple line break when appropriate.
* Indent `<code>` contents for readability without otherwise reformatting source files.

## Tag rules

* Every documented type and member must have a `<summary>` or an accurate, supported `<inheritdoc/>`. Inherited documentation satisfies parameter and return requirements only when it resolves correctly in the project's tooling.
* Document each method/constructor parameter with a matching `<param>` and each generic type/method parameter with `<typeparam>`.
* Document the result of every non-void method with `<returns>`; describe `Task`/`Task<T>` completion or result accurately when applicable.
* Add `<value>` for properties/indexers when it adds useful meaning.
* Use `<remarks>` only for meaningful additional context and `<example>` only when useful.
* Use `<exception>` only for exceptions explicitly thrown by the member implementation; do not speculate about dependency behavior. Describe cancellation only when supported by the contract.
* Use `<inheritdoc/>` for overrides/interface implementations only if the repository's documentation toolchain supports it and inherited documentation is accurate; otherwise write full comments.

## Event-handler rule

Skip methods clearly used only as event handlers or UI callbacks, including conventional `(object sender, EventArgs e)` signatures, methods wired directly to UI events, and framework callbacks. C# 7.3 reference-type parameters do not use nullable reference annotations such as `object? sender`. Do not skip solely because a method name starts with `On`.

## Workflow

* Inspect repository policy, project target, language version, eligible symbols, and existing documentation.
* Apply scope, existing-comment policy, event-handler exclusions, tag order, and formatting rules.
* Write comments that reflect actual code behavior, including null handling, exceptions, threading, asynchronous behavior, and framework-specific semantics where relevant.
* Use C# 7.3 and .NET Framework 4.8.x-compatible snippets; do not edit executable code to make an example fit.

## Verification

Inspect diffs to confirm only authorized XML documentation comments changed. Check XML well-formedness, tag order, parameter/type-parameter names, and `cref` targets. Use existing compiler documentation output or repository checks where available, with the compatible Visual Studio/MSBuild toolchain and .NET Framework targeting pack. Report unresolved references, unsupported tags, and unverified examples honestly.

## Example

```csharp
/// <summary>Saves the current document to the specified file path.</summary>
/// <remarks>
/// Validates <paramref name="filePath"/> before attempting to save.<br/>
/// Does not create parent directories automatically.
/// </remarks>
/// <param name="filePath">The destination file path.</param>
/// <returns><c>true</c> if the document is saved; otherwise, <c>false</c>.</returns>
/// <example>
/// <code>
/// if (editor.Save(@"C:\\Temp\\note.txt"))
/// {
///     Console.WriteLine("Save completed.");
/// }
/// </code>
/// </example>
/// <exception cref="System.ArgumentException">
/// Thrown when <paramref name="filePath"/> is empty or contains only whitespace.
/// </exception>
/// <seealso cref="System.IO.File"/>
public bool Save(string filePath)
{
    if (string.IsNullOrWhiteSpace(filePath))
    {
        throw new ArgumentException("A file path is required.", nameof(filePath));
    }

    return true;
}
```

The example illustrates documentation conventions; when editing a real project, add or update comments only.
