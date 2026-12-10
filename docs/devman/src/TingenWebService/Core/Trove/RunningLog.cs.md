❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ RunningLog.cs

# RunningLog.cs

This diagram shows the structure of the `RunningLog` class in [RunningLog.cs](../../../../../../src/Core/Trove/RunningLog.cs). The class formats the lines that are added to the running log during a request.

```mermaid
classDiagram
    class RunningLog {
        +ParseRequest(string request)$ string
        +TranslateFormId(string formId, string formName)$ string
    }

    class AvatarScriptParameter {
        +Parse(Sess sess)$ void
    }

    class AvatarForm {
        +GetTranslatedName(string translationPath, string formId, Tracer trc)$ string
    }

    AvatarScriptParameter ..> RunningLog : appends formatted lines to sess.RunningLog
    AvatarScriptParameter ..> AvatarForm : looks up the form name
```

## Notes

- `ParseRequest()` writes the request header line. `TranslateFormId()` adds the form ID and its name to the running log.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ RunningLog.cs
