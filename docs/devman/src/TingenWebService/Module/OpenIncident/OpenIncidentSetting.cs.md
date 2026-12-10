❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ OpenIncidentSetting.cs

# OpenIncidentSetting.cs

This diagram shows the structure of the `OpenIncidentSetting` class in [OpenIncidentSetting.cs](../../../../../../src/Module/OpenIncident/OpenIncidentSetting.cs). The class holds the OpenIncident module settings, and it loads them from `OpenIncident.config`, creating the file with default values when it is missing.

```mermaid
classDiagram
    class OpenIncidentSetting {
        +string Mode
        +bool UseLocalTranslations
        +List~string~ BypassList
        +List~string~ AuthorizedUserRoles
        +string BriefIncidentDescriptionFieldId
        +string ProgramOfIncidentFieldId
        +string PersonCompletingIncidentFormFieldId
        +string NotMemberOfAuthorizedUserRoleMsg
        +int NotMemberOfAuthorizedUserRoleErrCode
        +string NotOriginalAuthorOpenMsg
        +int NotOriginalAuthorOpenErrCode
        +string NotOriginalAuthorSubmitMsg
        +int NotOriginalAuthorSubmitErrCode
        +string InvalidProgramOfIncidentMsg
        +int InvalidProgramOfIncidentErrCode
        +string UnknownUserDescriptionMsg
        +int UnknownUserDescriptionErrCode
        +Load(string configPath, Tracer trc)$ OpenIncidentSetting
        -Build(string configPath, Tracer trc)$ void
    }

    class DuJson {
        +ImportFile(string filePath)$ T
        +ExportFile(object jsonObject, string filePath, bool prettyJson)$ void
    }

    class LogEvent {
        +Trace(int traceLevel, int levelLimit, string sessionFolder)$ void
    }

    OpenIncidentSetting ..> DuJson : reads and writes OpenIncident.config
    OpenIncidentSetting ..> LogEvent : traces Load() and Build()
```

## Notes

- `Load()` calls `Build()` only when the config file does not exist. `Build()` writes the default values.
- `Mode` has no default value in `Build()`, so a new file has `"Mode": null` until it is edited.
- `OpenIncidentRequest.Parse()` calls `Load()` on every request.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ OpenIncidentSetting.cs
