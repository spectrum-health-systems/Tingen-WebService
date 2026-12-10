❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ AvatarForm.cs

# AvatarForm.cs

This diagram shows the structure of the `AvatarForm` class in [AvatarForm.cs](../../../../../../src/Core/Utility/AvatarForm.cs). The class translates an Avatar form ID to its form name.

```mermaid
classDiagram
    class AvatarForm {
        +GetTranslatedName(string translationPath, string formId, Tracer trc)$ string
    }

    class FormId {
        +Dictionary~string, string~ ToFormName
    }

    class DuJson {
        +ImportFile(string filePath)$ T
    }

    class LogEvent {
        +Primeval(string logName, string logContent)$ void
    }

    class ErrorMessage {
        +ERR1000(string errorMessage)$ string
    }

    AvatarForm ..> DuJson : reads FormIdToName.translation
    AvatarForm ..> FormId : uses ToFormName mapping
    AvatarForm ..> LogEvent : logs translation failures
    AvatarForm ..> ErrorMessage : builds ERR1000 text
```

## Notes

- `GetTranslatedName()` returns an empty string when the form ID cannot be translated, and it logs `ERR1000-FailedToTranslateFormId`.
- `AvatarScriptParameter.Parse()` calls this method to fill the running log.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ AvatarForm.cs
