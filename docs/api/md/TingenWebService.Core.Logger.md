[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService.Core.Logger

Everything that writes a log. All log files are plain files under the framework folders; there is no logging framework.

| Type | Access | Meaning |
| --- | --- | --- |
| [LogComponents](#logcomponents) | internal (static) | Helpers used while building log content. |
| [LogEvent](#logevent) | internal (static) | One method per kind of log. |
| [LogUtility](#logutility) | internal | Low-level file writers and system log recreation. |

## LogComponents

[Source](../../../src/Core/Logger/LogComponent.cs)

`internal static class LogComponents`

| Member | Meaning |
| --- | --- |
| `static string GetCallerInfo([CallerFilePath] string className = "", [CallerMemberName] string methodName = "", [CallerLineNumber] int lineNumber = 0)` | Returns `{class}-{method}-{line}` for the calling code. Leave the arguments empty so the compiler fills them in. |
| `static string FormatXml(string rawXml)` | Returns the XML wrapped in a Markdown `xml` code block. |

## LogEvent

[Source](../../../src/Core/Logger/LogEvent.cs)

`internal static class LogEvent`

| Member | Meaning |
| --- | --- |
| `static void Daily(string sysLogRoot, string todayDate, string startTime, string versionBuild, string runningLog, string duration)` | Writes `{sysLogRoot}\{todayDate}.daily` from the `Redprint.DailyLog` template. |
| `static void Error(string sysLogRoot, string blueprintRoot, string sessStartDateTime, string errCode, string errMsg)` | Writes `{sessStartDateTime}-[{errCode}].error` using the `ErrorLogTxt.blueprint` file in `blueprintRoot`. |
| `static void Primeval(string logName, string logContent = "")` | Writes a `.primeval` log before the framework folders exist. Sleeps 5 ms first so file names stay unique. The folder is hard-coded to `C:\Tingen_Data\Development\PrimevalLog`. Must not call other loggers. |
| `static void Session(Sess sess)` | Writes the session logs: `{OptionUserId}.session` (text) and `{OptionUserId}.session.md`, each controlled by its `AppSetting` flag and built from the `SessLogTxt` and `SessLogMd` blueprints. Logs `ERR1210` (through `Error`) if the session duration starts with `00:00:{SessionTimeout}`. Reads the blueprint files from `BlueprintRoot`, so they must exist. The source currently sets `RunningDetail` to placeholder text (`Blah blah blah`, marked *TESTING*) before writing. |
| `static void SystemLog(string logFolder, string logName, string logContent)` | Writes a system log file with `WriteLocal`. |
| `static void Trace(int traceLevel, int levelLimit, string sessionFolder, [CallerFilePath] string classPath = "", [CallerMemberName] string methodName = "", [CallerLineNumber] int lineNumber = 0)` | Writes an empty `{ssfffffff}-{class}-{method}-{line}.trace` file in `sessionFolder` only when `levelLimit != 0` and `traceLevel <= levelLimit`. Sleeps `levelLimit` ms when it writes. |

```csharp
// Trace level 1 is written when TraceLimit is 1 or higher; with TraceLimit 0 nothing is written.
LogEvent.Trace(1, sess.Trc.Lmt, sess.Trc.Fld);

LogEvent.Session(sess);
```

## LogUtility

[Source](../../../src/Core/Logger/LogUtility.cs)

`internal class LogUtility`

| Member | Meaning |
| --- | --- |
| `static string GetClassName(string classPath)` | Returns the file name of a source path without `.cs`, for example `AvatarOptionObject`. |
| `static void WriteLocal(string fileFolder, string fileName, string fileContent = null)` | Writes a file, overwriting any existing one. Creates the folder if needed. |
| `static void AppendLocal(string fileFolder, string fileName, string fileContent)` | Appends to a file, creating it and the folder if needed. |
| `static void RecreateSystemLogs(FrameworkSetting frameworkSetting, RuntimeSetting runtimeSetting)` | Rewrites `Runtime.details` and `Framework.settings` in `SysLogRoot`. Called by the daily validation. |
