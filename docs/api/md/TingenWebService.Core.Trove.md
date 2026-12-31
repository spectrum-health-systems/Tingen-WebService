[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService.Core.Trove

Built-in content: log and blueprint templates, preset lists, translations, and system messages.

| Type | Access | Meaning |
| --- | --- | --- |
| [Blueprint](#blueprint) | internal (static) | Templates for log files, exported to disk. |
| [Catalog](#catalog) | internal (static) | Preset lists of folders and file names. |
| [ErrorMessage](#errormessage) | internal | Generic error message text. |
| [Redprint](#redprint) | internal (static) | Templates for system log content. |
| [RunningLog](#runninglog) | public | Running log entry text. |
| [SysMsg](#sysmsg) | internal | Numbered system messages. |
| [Translation](#translation) | internal | Translation tables, such as form ID to form name. |

## Blueprint

[Source](../../../src/Core/Trove/Blueprint.cs)

`internal static class Blueprint`

Templates use `~TOKEN~` placeholders that `LogEvent` replaces when it writes a log.

| Member | Meaning |
| --- | --- |
| `static string ErrorLogTxt()` | The error log template (text). |
| `static string SessLogTxt()` | The session log template (text). |
| `static string SessLogMd()` | The session log template (Markdown). |
| `static void ExportBlueprints(string blueprintRoot)` | Writes the blueprint files to `blueprintRoot` with [`DuFile.DeadDrop`](TingenWebService.Du.md#dufile), skipping files that already exist. Only `SessLogTxt` and `SessLogMd` have an export entry; `ErrorLogTxt` is listed in the catalog but is not exported by this method. [`LogEvent.Error`](TingenWebService.Core.Logger.md#logevent) reads `ErrorLogTxt.blueprint`, so that file must be supplied by hand. |

Because existing blueprint files are never overwritten, edit a template on disk to customize it. Delete the file to get the default back.

## Catalog

[Source](../../../src/Core/Trove/Catalog.cs)

`internal static class Catalog`

| Member | Meaning |
| --- | --- |
| `static string[] RequiredFolders(FrameworkSetting frameworkSetting)` | The eight framework folders: `AvatarGeneratedDataRoot`, `ConfigRoot`, `ExportRoot`, `ImportRoot`, `SysLogRoot`, `BlueprintRoot`, `SessionRoot`, `TranslationRoot`. |
| `static List<string> PreSystemLogFileNames()` | `Runtime`, `Framework`. |
| `static List<string> PostSystemLogFileNames()` | `Configuration`, `OpenIncident`. |
| `static List<string> BlueprintNames()` | `ErrorLogTxt`, `SessLogTxt`, `SessLogMd`. |
| `static List<string> TranslationNames()` | `FormIdToName`. |
| `static string TranslationFilesExported()` | The message `[Translation files built]` followed by a new line. |

## ErrorMessage

[Source](../../../src/Core/Trove/ErrorMessage.cs)

`internal class ErrorMessage`

| Member | Meaning |
| --- | --- |
| `static string ERR1000(string errorMessage)` | Returns `Error message: {errorMessage}`. |

## Redprint

[Source](../../../src/Core/Trove/Redprint.cs)

`internal static class Redprint`

| Member | Meaning |
| --- | --- |
| `static string DailyLog()` | The daily log template. |
| `static string RuntimeDetails(RuntimeSetting runtimeSetting)` | The content of `Runtime.details`. |
| `static string FrameworkSettings(FrameworkSetting frameworkSetting)` | The content of `Framework.settings`. |
| `static string BlueprintsExported()` | The message for exported blueprints. |

## RunningLog

[Source](../../../src/Core/Trove/RunningLog.cs)

`public class RunningLog`

The class is public, but both of its methods are `internal`.

| Member | Meaning |
| --- | --- |
| `static string ParseRequest(string request)` | Returns a Markdown entry: `**PARSE REQUEST**` followed by the request. |
| `static string TranslateFormId(string formId, string formName)` | Returns a Markdown entry: `**TRANSLATE FORM**` followed by ``Form ID: `{formId}` => Form Name: `{formName}` ``. |

```csharp
sess.RunningLog += RunningLog.TranslateFormId("INCIDENT1", "OpenIncident");
```

## SysMsg

[Source](../../../src/Core/Trove/SysMsg.cs)

`internal class SysMsg`

Messages are grouped by number: `0xxx` miscellaneous, `1xxx` web service, `2xxx` modules, `9xxx` critical. Methods that return `string[]` return `{ code, message }`.

| Member | Meaning |
| --- | --- |
| `static string PretraceStartMessage(string sentScriptParam)` | `RunScript called with script parameter: {sentScriptParam}.` |
| `static string[] ERR1120(string errorMessage)` | Failed to load framework configuration. |
| `static string[] ERR1130()` | Missing Tingen Web Service configuration file. |
| `static string[] ERR1140(string path, string errorMessage)` | Framework verification failed: a path could not be created. |
| `static string[] ERR1210(string avatarUser, string sessionDurationMilliseconds)` | The user's session exceeded the timeout setting. |
| `static string Error7516(string path, string errorMessage)` | Maintenance failure message (marked *TODO ??* in the source). |

## Translation

[Source](../../../src/Core/Trove/Translation.cs)

`internal class Translation`

| Member | Meaning |
| --- | --- |
| `Translation.FormId` (nested class) | Has a public `ToFormName` dictionary. The default maps `INCIDENT1` to `OpenIncident`. |
| `static void ExportTranslations(string translationRoot)` | Writes each translation as `{name}.translation` JSON with [`DuJson.ExportFile`](TingenWebService.Du.md#dujson). |

**Known gap:** the exported file is a plain `{ "INCIDENT1": "OpenIncident" }` object, but [`AvatarForm.GetTranslatedName`](TingenWebService.Core.Utility.md#avatarform) reads it back into `Translation.FormId`, whose `ToFormName` is a field. `System.Text.Json` does not populate fields by default, so editing the file may have no effect and the built-in default applies. This was found by reading the source and has not been confirmed at run time.
