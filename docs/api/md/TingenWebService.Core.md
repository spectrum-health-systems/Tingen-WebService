[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService.Core

Application-wide settings. `AppSetting` is read from a config file; `RuntimeSetting` is built from the assembly and `Settings.settings` each request.

| Type | Access | Meaning |
| --- | --- | --- |
| [AppSetting](#appsetting) | internal | User-editable settings loaded from `TingenWebService.config`. |
| [RuntimeSetting](#runtimesetting) | internal | Values determined when a request starts. |

## AppSetting

[Source](../../../src/Core/AppSetting.cs)

`internal class AppSetting`

Settings loaded from `{ConfigRoot}\TingenWebService.config` (JSON). If the file is missing, it is created with the defaults below, then imported.

| Member | Meaning | Default |
| --- | --- | --- |
| `string Mode` | Operating mode: `enabled`, `disabled`, or `passthrough`. | `enabled` |
| `int TraceLimit` | Highest trace level written. `0` disables tracing. | `0` |
| `int LogDelay` | Milliseconds to wait between log events so each gets a unique timestamp. The source documents `10`, but the generated config uses `0`. | `0` |
| `int SessionLogDetailLevel` | Amount of detail in session logs. | `0` |
| `bool SessionLogTextFormat` | Write the `.session` text log. | `true` |
| `bool SessionLogMarkdownFormat` | Write the `.session.md` log. | `true` |
| `string SessionTimeout` | Two-digit seconds value (for example `"05"`), matched against the seconds portion of the session duration. A match is logged as `ERR1210`. | `"05"` |
| `bool ErrorLogTextFormat` | Write the error log as text. | `true` |
| `bool ErrorLogMarkdownFormat` | Write the error log as Markdown. | `false` |
| `bool ErrorLogHtmlFormat` | Write the error log as HTML. | `false` |
| `string FromEmailAddress` | Sender address for notifications. | `unassigned` |
| `string FromEmailPassword` | Sender password. Stored in plain text in the config file, so protect that file. | `unassigned` |
| `List<string> ToEmailAddress` | Recipient addresses. | `["unassigned"]` |
| `string EmailFormat` | Format of the email messages. | `html` |
| `string NtstWsvcUserName` | User name for NTST web services. | `unassigned` |
| `string NtstWsvcPassword` | Password for NTST web services. | `unassigned` |

| Method | Meaning |
| --- | --- |
| `static AppSetting Load(string configPath)` | Builds a default config file if `configPath` does not exist, then returns it deserialized with [`DuJson.ImportFile`](TingenWebService.Du.md#dujson). |

```csharp
var configPath = Path.Combine(frameworkSetting.ConfigRoot, "TingenWebService.config");
var appSetting = AppSetting.Load(configPath);
```

## RuntimeSetting

[Source](../../../src/Core/RuntimeSetting.cs)

`internal class RuntimeSetting`

Values captured when the request starts.

| Member | Meaning |
| --- | --- |
| `string CurrentDate` | Start date, `yyMMdd`. |
| `string CurrentTime` | Start time, `HHmmss`. |
| `string CurrentMs` | Start milliseconds, `fffffff`. |
| `string VersionBuild` | `{appVersion} (b{Build})`, where `Build` comes from `Settings.Default.Build`. |
| `string AvatarSystem` | The Avatar system (for example `UAT`), from `Settings.Default.AvatarSystem`. |
| `string DataRoot` | The host data root (`HostDataRoot`, for example `C:\Tingen_Data`). |
| `static RuntimeSetting Load(string appVersion)` | Calls `Build`. On failure it writes a Primeval log (`ERR1000-FailedToLoadRuntimeSettings`) and rethrows. |
| `static RuntimeSetting Build(string appVersion)` | Creates the settings from the current time and `Settings.Default`. |

**Exceptions:** `Load` rethrows whatever `Build` throws.

```csharp
var runtimeSetting = RuntimeSetting.Load("27.1.0.0");
// runtimeSetting.VersionBuild == "27.1.0.0 (b261231)"
```
