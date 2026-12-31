[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService.Core.Session

The state for a single `RunScript` request. The sources are in `src/Core/Session/`; `Sess`, `Tracer`, and `ModuleSetting` are all defined in `Sess.cs`.

| Type | Access | Meaning |
| --- | --- | --- |
| [Sess](#sess) | internal | The session object passed through the whole request. |
| [Tracer](#tracer) | internal | Trace limit and trace folder. |
| [ModuleSetting](#modulesetting) | public | Per-module settings. |
| [SessUtility](#sessutility) | internal | Session start-up helper. |

## Sess

[Source](../../../src/Core/Session/Sess.cs)

`internal class Sess`

| Member | Meaning |
| --- | --- |
| `RuntimeSetting RuntimeSetting` | The [runtime settings](TingenWebService.Core.md#runtimesetting). |
| `FrameworkSetting FrameworkSetting` | The [framework paths](TingenWebService.Core.Framework.md#frameworksetting). |
| `AppSetting AppSetting` | The [application settings](TingenWebService.Core.md#appsetting). |
| `ModuleSetting ModuleSetting` | The module settings for the session. |
| `string SentScriptParameter` | The script parameter from Avatar. Written to the session log. |
| `AvatarOptionObject OptionObject` | The [option objects](TingenWebService.Core.Avatar.md#avataroptionobject). |
| `Tracer Trc` | The session's [tracer](#tracer). |
| `string SessionFolder` | Where session data is stored: `{SessionRoot}\{OptionUserId}\{CurrentDate}\{CurrentTime}`. |
| `string RunningLog` | Messages collected during the request. |
| `string RunningDetail` | Detailed messages collected during the request. |
| `static Sess StartSession(OptionObject2015 sentOptionObject, string sentScriptParameter, RuntimeSetting runtimeSetting, FrameworkSetting frameworkSetting)` | Loads `{ConfigRoot}\TingenWebService.config`, builds the session folder and tracer, and returns a new session with empty running logs. |

```csharp
var sess = Sess.StartSession(sentOptionObject, sentScriptParameter, runtimeSetting, frameworkSetting);

sess.RunningLog += "Something worth logging.\n";
```

## Tracer

[Source](../../../src/Core/Session/Sess.cs)

`internal class Tracer`

| Member | Meaning |
| --- | --- |
| `int Lmt` | The trace level limit. Levels above it are not written. |
| `string Fld` | The folder where trace logs are written. |
| `static Tracer Build(int traceLimit, string sessionFolder)` | Creates a tracer. |

## ModuleSetting

[Source](../../../src/Core/Session/Sess.cs)

`public class ModuleSetting`

| Member | Meaning |
| --- | --- |
| `OpenIncidentSetting OpenIncidentConfig` | The [OpenIncident module](TingenWebService.Module.OpenIncident.md#openincidentsetting) configuration. |

## SessUtility

[Source](../../../src/Core/Session/SessUtility.cs)

`internal class SessUtility`

| Member | Meaning |
| --- | --- |
| `static void InitializeNewSession(RuntimeSetting runtimeSetting, FrameworkSetting frameworkSetting)` | Called by `StartApp` before the session starts. The body currently has no active code. |
