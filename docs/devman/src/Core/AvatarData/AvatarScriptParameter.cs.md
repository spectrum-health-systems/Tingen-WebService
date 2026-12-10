❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ AvatarScriptParameter.cs

# AvatarScriptParameter.cs

This diagram shows the structure of the `AvatarScriptParameter` class in [AvatarScriptParameter.cs](../../../../../../src/Core/AvatarData/AvatarScriptParameter.cs). The class validates the Avatar Script Parameter, then routes the request. Requests that start with `_` are treated as form requests.

```mermaid
classDiagram
    class AvatarScriptParameter {
        +string SentScriptParameter
        +WasSent(string sentScriptParameter)$ bool
        +Parse(Sess sess)$ void
        +SpecificFormRequest(string formName, Sess sess)$ void
    }

    class TingenWebService {
        +RunScript(OptionObject2015 sentOptObj, string sentScriptParam) OptionObject2015
    }

    class OpenIncidentRequest {
        +Parse(Sess sess)$ void
    }

    class LogEvent {
        +Primeval(string)$ void
        +Trace(int, string, string)$ void
    }

    TingenWebService ..> AvatarScriptParameter : RunScript() calls WasSent() and Parse()
    AvatarScriptParameter ..> LogEvent : logs ERR1020 when missing
    AvatarScriptParameter ..> OpenIncidentRequest : routes "OpenIncident" form
```

## Notes

- `WasSent()` logs `ERR1020_MissingScriptParameter` when the parameter is null or whitespace, and returns `false`. It intentionally has no trace logs.
- `Parse()` appends the request to the running log. If the parameter starts with `_`, it translates the form name from the form ID and calls `SpecificFormRequest()`. Otherwise it treats the request as stand-alone, and that branch currently does nothing.
- `SpecificFormRequest()` dispatches only `OpenIncident`. Any other form name is a no-op, and the matching case is marked `TODO`.
- The stand-alone request handler is commented out in source, so stand-alone requests currently have no behavior.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ AvatarScriptParameter.cs
