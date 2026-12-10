❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ FrameworkUtility.cs

# FrameworkUtility.cs

This diagram shows the structure of the `FrameworkUtility` class in [FrameworkUtility.cs](../../../../../../src/Core/Framework/FrameworkUtility.cs). The class runs the daily check that confirms the framework folders, system logs, blueprints, and translation files are in place.

```mermaid
classDiagram
    class FrameworkUtility {
        +DailyValidation(RuntimeSetting, FrameworkSetting)$ void
        -VerifyComponents(string, RuntimeSetting, FrameworkSetting)$ void
        -VerifyStructure(FrameworkSetting)$ void
    }

    class FrameworkSetting {
        +string SysLogRoot
        +string BlueprintRoot
        +string TranslationRoot
    }

    class RuntimeSetting {
        +string VersionBuild
    }

    class Catalog {
        +RequiredFolders(FrameworkSetting)$ IEnumerable~string~
    }

    class DuDirectory {
        +ForceExist(string)$ void
    }

    class LogUtility {
        +RecreateSystemLogs(FrameworkSetting, RuntimeSetting)$ void
    }

    class Blueprint {
        +ExportBlueprints(string)$ void
    }

    class Translation {
        +ExportTranslations(string)$ void
    }

    class LogEvent {
        +Primeval(string, string)$ void
        +Daily(string, string, string, string, string, string)$ void
    }

    FrameworkUtility ..> FrameworkSetting : reads paths
    FrameworkUtility ..> RuntimeSetting : reads VersionBuild
    FrameworkUtility ..> Catalog : VerifyStructure()
    FrameworkUtility ..> DuDirectory : VerifyStructure()
    FrameworkUtility ..> LogUtility : VerifyComponents()
    FrameworkUtility ..> Blueprint : VerifyComponents()
    FrameworkUtility ..> Translation : VerifyComponents()
    FrameworkUtility ..> LogEvent : writes daily log
```

## Notes

- `DailyValidation()` runs the checks only once per day. It skips them when `{yyyyMMdd}.daily` already exists in `SysLogRoot`.
- `VerifyStructure()` catches each folder error, logs it as `ERR1000-FrameworkValidationFailed`, and continues. Because of this, the daily log still records `Framework: OK` even when a folder could not be created.
- `VerifyComponents()` runs these steps in order: folder structure, system logs, blueprints, translation files. It then writes the daily log with the measured duration.
- A `TODO` in `VerifyStructure()` notes that an email notification should probably be sent on failure. This is not implemented.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ FrameworkUtility.cs
