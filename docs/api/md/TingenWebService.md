[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService

The root namespace. It contains the ASMX web service that Avatar calls, and a project information class.

| Type | Access | Meaning |
| --- | --- | --- |
| [TingenWebService](#tingenwebservice-class) | public | The web service class exposing `GetVersion` and `RunScript`. |
| [ProjectInfo](#projectinfo) | public | Informational only; has no members. |

## TingenWebService (class)

[Source](../../../src/TingenWebService.asmx.cs)

`public class TingenWebService : WebService`

The ASMX web service called by Avatar. This is the only entry point into the application.

| Member | Meaning |
| --- | --- |
| `[WebMethod] public string GetVersion()` | Returns `VERSION {version}`, for example `VERSION 27.1.0.0`. |
| `[WebMethod] public OptionObject2015 RunScript(OptionObject2015 sentOptObj, string sentScriptParam)` | Runs a script request. Returns the option object Avatar should continue with. |
| `internal void StartApp(OptionObject2015 sentOptionObject, string sentScriptParameter)` | Starts the application for a request. Called by `RunScript`. |

### RunScript

1. If the option object or the script parameter was not sent, it returns `sentOptObj.ToReturnOptionObject(0, "")` and does nothing else.
2. Otherwise it calls `StartApp`, writes a trace entry (level 9), and calls [`AvatarScriptParameter.Parse`](TingenWebService.Core.Avatar.md#avatarscriptparameter).
3. It logs the session with [`LogEvent.Session`](TingenWebService.Core.Logger.md#logevent) and returns the session's worker option object with `ToReturnOptionObject(0, "")`.

### StartApp

Runs, in order:

1. [`RuntimeSetting.Load`](TingenWebService.Core.md#runtimesetting)
2. [`FrameworkSetting.Load`](TingenWebService.Core.Framework.md#frameworksetting)
3. [`FrameworkUtility.DailyValidation`](TingenWebService.Core.Framework.md#frameworkutility)
4. [`SessUtility.InitializeNewSession`](TingenWebService.Core.Session.md#sessutility)
5. [`Sess.StartSession`](TingenWebService.Core.Session.md#sess)

```csharp
// Called by Avatar through the ASMX endpoint, not directly from code.
var service = new TingenWebService();

string version = service.GetVersion(); // "VERSION 27.1.0.0"
```

## ProjectInfo

[Source](../../../src/ProjectInfo.cs)

`public class ProjectInfo`

Provides information about the Tingen Web Service project. It is used only for informational purposes and contains no executable code.
