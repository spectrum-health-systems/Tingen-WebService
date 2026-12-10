❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ ErrorMessage.cs

# ErrorMessage.cs

This diagram shows the structure of the `ErrorMessage` class in [ErrorMessage.cs](../../../../../../src/Core/Trove/ErrorMessage.cs). The class builds the standard error text that is written to the logs.

```mermaid
classDiagram
    class ErrorMessage {
        +ERR1000(string errorMessage)$ string
    }

    class LogEvent {
        +Primeval(string logName, string logContent)$ void
    }

    class FrameworkUtility {
        +DailyValidation(RuntimeSetting, FrameworkSetting)$ void
    }

    class AvatarForm {
        +GetTranslatedName(string translationPath, string formId, Tracer trc)$ string
    }

    FrameworkUtility ..> ErrorMessage : builds ERR1000 text
    AvatarForm ..> ErrorMessage : builds ERR1000 text
    ErrorMessage ..> LogEvent : text is written with Primeval()
```

## Notes

- `ERR1000()` is the generic error text. `AvatarForm.GetTranslatedName()` uses it when a form ID cannot be translated.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ ErrorMessage.cs
