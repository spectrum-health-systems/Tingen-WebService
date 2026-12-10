❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ AvatarOptionObject.cs

# AvatarOptionObject.cs

This diagram shows the structure of the `AvatarOptionObject` class in [AvatarOptionObject.cs](../../../../../../src/Core/AvatarData/AvatarOptionObject.cs). The class bundles the OptionObjects that Avatar sends and that the web service returns.

```mermaid
classDiagram
    class AvatarOptionObject {
        +OptionObject2015 SentOptionObject
        +OptionObject2015 WorkerOptionObject
        +OptionObject2015 CompleteOptionObject
        +Build(OptionObject2015 sentOptionObject)$ AvatarOptionObject
        +WasSent(OptionObject2015 sentOptionObject)$ bool
        +ExportOptionObject(OptionObject2015 sentOptionObject, string exportPath, Tracer trc)$ void
    }

    class OptionObject2015 {
        <<ScriptLinkStandard>>
        +Clone() OptionObject2015
        +ToReturnOptionObject(int, string) OptionObject2015
        +ToHtmlString(bool) string
        +ToJson() string
    }

    class LogEvent {
        +Primeval(string)$ void
        +Trace(int, string, string)$ void
    }

    AvatarOptionObject --> OptionObject2015 : holds three instances
    AvatarOptionObject ..> LogEvent : logs when missing
```

## Notes

- `Build()` stores the sent OptionObject as `SentOptionObject`, sets `WorkerOptionObject` to a clone of it, and leaves `CompleteOptionObject` as `null`.
- `WasSent()` logs `ERROR-MissingScriptParameter` when the OptionObject is `null`, and returns `false`. The log name refers to a Script Parameter, not an OptionObject, so it may be worth renaming.
- `ExportOptionObject()` is for troubleshooting. It writes the OptionObject as HTML and JSON to an `OptionObject` subfolder of the export path.
- The `FinalizeOptionObject()` helper is commented out in source, so the complete OptionObject is currently not built by this class.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ AvatarOptionObject.cs
