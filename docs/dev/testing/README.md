❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../README.md) ❬ Testing

<div align="center">

  <img src="../../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>Testing procedures</h1>

---

| CONTENTS |
|:---------|
| [Unit tests](#unit-tests) |

---

</div>

## Unit tests

> [!NOTE]  
> The web service is a classic .NET Framework web project, so `dotnet build` and `dotnet test` cannot load it. Use Visual Studio, or Visual Studio's `MSBuild.exe` with the `-restore` option.

The unit tests are in [`src/TingenWebService.Tests`](src/TingenWebService.Tests), and use [MSTest](https://github.com/microsoft/testfx) on .NET Framework 4.8.

The tests call the web service's code directly (including the `GetVersion` web method), so you do not need IIS or a running SOAP endpoint. Currently they cover:

* The `TingenWebService` web methods (`GetVersion`, and that `GetVersion` and `RunScript` are exposed as `[WebMethod]`)
* Avatar data handling (`AvatarOptionObject`, `AvatarScriptParameter`)
* Utilities (`LogUtility`, `TimeDuration`, `RunningLog`, `DuJson`, `DuDirectory`)

To run the tests:

1. Open `src/TingenWebService.slnx` in Visual Studio.
2. Build the solution.
3. Run the tests from **Test Explorer** (**Test** > **Test Explorer**).

Each test run writes its results to `src/AppData/TestLogs/YYMMDD-HHMMSS/results.log` (for example, `261209-145220`), with one line per test and a summary at the end. These logs are ignored by Git.

> [!NOTE]  
> The "nothing was sent" branches of `AvatarOptionObject.WasSent` and `AvatarScriptParameter.WasSent` (and therefore the early return in `RunScript`) are not tested yet, because they write a log file to a fixed location (`C:\Tingen_Data\Development\PrimevalLog`). Tests that run the full `RunScript` pipeline are also not available yet.

The `ScriptLinkStandard` library has its own separate test project, `src/Dependencies/ScriptLinkStandard/ScriptLinkStandard.Tests`.

<br/>

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../README.md) ❬ Testing
