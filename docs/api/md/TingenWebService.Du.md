[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService.Du

General-purpose utilities. The `Du` classes are `public` with `static` methods and do not log.

| Type | Access | Meaning |
| --- | --- | --- |
| [DuDirectory](#dudirectory) | public | Directory operations. |
| [DuFile](#dufile) | public | File operations. |
| [DuJson](#dujson) | public | JSON import and export. |

## DuDirectory

[Source](../../../src/Du/DuDirectory.cs)

`public class DuDirectory`

| Member | Meaning |
| --- | --- |
| `static void ForceExist(string dir)` | Creates `dir` if it does not exist. Does nothing if it does. |

The source has a TODO to verify that a sub-directory of a missing directory creates both.

```csharp
DuDirectory.ForceExist(@"C:\directory\name");
```

## DuFile

[Source](../../../src/Du/DuFile.cs)

`public class DuFile`

| Member | Meaning |
| --- | --- |
| `static void DeadDrop(string filePath, string fileContent = "")` | Writes `fileContent` to `filePath`, overwriting any existing file. |
| `static void DeadDropAppend(string filePath, string fileContent = "")` | Appends `fileContent` to `filePath`, creating the file if needed. |

The containing folder must already exist; use [`DuDirectory.ForceExist`](#dudirectory) first.

```csharp
DuFile.DeadDrop(@"C:\Path\to\file.txt", "Hello, World!");
DuFile.DeadDropAppend(@"C:\Path\to\file.txt", "More text.");
```

## DuJson

[Source](../../../src/Du/DuJson.cs)

`public class DuJson`

Uses `System.Text.Json`.

| Member | Meaning |
| --- | --- |
| `static void ExportFile<JsonObject>(JsonObject jsonObject, string filePath, bool prettyJson = true)` | Serializes the object and writes it to `filePath`. Indented unless `prettyJson` is `false`. |
| `static JsonObject ImportFile<JsonObject>(string filePath)` | Reads `filePath` and deserializes it to `JsonObject`. |

The type parameter is named `JsonObject`; it is not a specific type. Public properties are serialized; public fields are not (default `System.Text.Json` behavior).

```csharp
DuJson.ExportFile(appSetting, @"C:\Path\to\file.json");

var imported = DuJson.ImportFile<AppSetting>(@"C:\Path\to\file.json");
```
