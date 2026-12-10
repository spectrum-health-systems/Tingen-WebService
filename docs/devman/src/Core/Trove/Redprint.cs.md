❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ Redprint.cs

# Redprint.cs

This diagram shows the structure of the `Redprint` class in [Redprint.cs](../../../../../../src/Core/Trove/Redprint.cs). The class builds the text for the system log files that describe the runtime and framework settings.

```mermaid
classDiagram
    class Redprint {
        +DailyLog()$ string
        +RuntimeDetails(RuntimeSetting runtimeSetting)$ string
        +FrameworkSettings(FrameworkSetting frameworkSetting)$ string
        +BlueprintsExported()$ string
    }

    class RuntimeSetting {
        +string VersionBuild
    }

    class FrameworkSetting {
        +string SysLogRoot
    }

    class LogUtility {
        +RecreateSystemLogs(FrameworkSetting, RuntimeSetting)$ void
    }

    class LogEvent {
        +Daily(string sysLogRoot, string todayDate, string startTime, string versionBuild, string runningLog, string duration)$ void
    }

    Redprint ..> RuntimeSetting : reads runtime details
    Redprint ..> FrameworkSetting : reads framework settings
    LogUtility ..> Redprint : builds system log text
    LogEvent ..> Redprint : DailyLog() template
```

## Notes

- `RuntimeDetails()` and `FrameworkSettings()` are used by `LogUtility.RecreateSystemLogs()`. `DailyLog()` is used by `LogEvent.Daily()`.
- `BlueprintsExported()` has no callers in `src`.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ Redprint.cs
