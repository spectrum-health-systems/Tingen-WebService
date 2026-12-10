❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ LogUtility.cs

# LogUtility.cs

This diagram shows the structure of the `LogUtility` class in [LogUtility.cs](../../../../../../src/Core/Logger/LogUtility.cs). The class provides the file-writing helpers that the other logger classes use, and it recreates the system log files.

```mermaid
classDiagram
    class LogUtility {
        +GetClassName(string classPath)$ string
        +WriteLocal(string fileFolder, string fileName, string fileContent)$ void
        +AppendLocal(string fileFolder, string fileName, string fileContent)$ void
        +RecreateSystemLogs(FrameworkSetting frameworkSetting, RuntimeSetting runtimeSetting)$ void
    }

    class LogEvent {
        +SystemLog(string logFolder, string logName, string logContent)$ void
    }

    class FrameworkSetting {
        +string SysLogRoot
    }

    class RuntimeSetting {
        +string VersionBuild
    }

    class Redprint {
        +RuntimeDetails(RuntimeSetting)$ string
        +FrameworkSettings(FrameworkSetting)$ string
    }

    class DuDirectory {
        +ForceExist(string)$ void
    }

    LogUtility ..> LogEvent : RecreateSystemLogs() writes via SystemLog()
    LogUtility ..> FrameworkSetting : reads SysLogRoot
    LogUtility ..> RuntimeSetting : reads runtime details
    LogUtility ..> Redprint : builds system log text
    LogUtility ..> DuDirectory : creates folders
```

## Notes

- `WriteLocal()` overwrites the file. `AppendLocal()` adds to it, creating the file if it does not exist.
- `GetClassName()` takes the file name from a full path and removes the `.cs` extension. `LogEvent.Trace()` uses it to name trace files.
- `RecreateSystemLogs()` rewrites `Runtime.details` and `Framework.settings` in `SysLogRoot` on each daily validation.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ LogUtility.cs
