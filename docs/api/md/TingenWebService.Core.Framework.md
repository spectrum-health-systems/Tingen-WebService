[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService.Core.Framework

The data folder layout the service uses on the host, and the once-a-day validation that keeps it in place.

| Type | Access | Meaning |
| --- | --- | --- |
| [FrameworkSetting](#frameworksetting) | internal | Root paths for the data folders. |
| [FrameworkUtility](#frameworkutility) | internal (static) | Daily validation of the folder structure and generated files. |

## FrameworkSetting

[Source](../../../src/Core/Framework/FrameworkSetting.cs)

`internal class FrameworkSetting`

Paths are built from the host data root and the Avatar system name.

| Member | Meaning |
| --- | --- |
| `string AvatarGeneratedDataRoot` | `{dataRoot}\WebService\AvatarGeneratedData` |
| `string ConfigRoot` | `{dataRoot}\WebService\{avatarSystem}\Config` |
| `string ExportRoot` | `{dataRoot}\WebService\{avatarSystem}\Export` |
| `string ImportRoot` | `{dataRoot}\WebService\{avatarSystem}\Import` |
| `string SysLogRoot` | `{dataRoot}\WebService\{avatarSystem}\SysLog` |
| `string BlueprintRoot` | `{dataRoot}\WebService\{avatarSystem}\Blueprint` |
| `string SessionRoot` | `{dataRoot}\WebService\{avatarSystem}\Session` |
| `string TranslationRoot` | `{dataRoot}\WebService\{avatarSystem}\Translation` |
| `static FrameworkSetting Load(string dataRoot, string avatarSystem)` | Calls `Build`. On failure it logs `ERR1000-FailedToLoadFrameworkSettings` to the Primeval log and rethrows. |
| `static FrameworkSetting Build(string dataRoot, string avatarSystem)` | Creates the paths. Does not touch the disk. |

```csharp
var frameworkSetting = FrameworkSetting.Load(@"C:\Tingen_Data", "UAT");
// frameworkSetting.ConfigRoot == @"C:\Tingen_Data\WebService\UAT\Config"
```

## FrameworkUtility

[Source](../../../src/Core/Framework/FrameworkUtility.cs)

`internal static class FrameworkUtility`

| Member | Meaning |
| --- | --- |
| `static void DailyValidation(RuntimeSetting runtimeSetting, FrameworkSetting frameworkSetting)` | Runs only if `{SysLogRoot}\{yyyyMMdd}.daily` does not exist yet. Then it verifies the folder structure, recreates the system logs, exports the blueprints and translations, and writes the daily log. |

The validation steps are private:

1. Create every folder in [`Catalog.RequiredFolders`](TingenWebService.Core.Trove.md#catalog) with [`DuDirectory.ForceExist`](TingenWebService.Du.md#dudirectory).
2. [`LogUtility.RecreateSystemLogs`](TingenWebService.Core.Logger.md#logutility)
3. [`Blueprint.ExportBlueprints`](TingenWebService.Core.Trove.md#blueprint)
4. [`Translation.ExportTranslations`](TingenWebService.Core.Trove.md#translation)
5. [`LogEvent.Daily`](TingenWebService.Core.Logger.md#logevent)

```csharp
FrameworkUtility.DailyValidation(runtimeSetting, frameworkSetting);
```
