❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ SysMsg.cs

# SysMsg.cs

This diagram shows the structure of the `SysMsg` class in [SysMsg.cs](../../../../../../src/Core/Trove/SysMsg.cs). The class holds the numbered system messages (`ERR1120`, `ERR1130`, `ERR1140`, `ERR1210`, and `Error7516`) and the pre-trace start message.

```mermaid
classDiagram
    class SysMsg {
        +PretraceStartMessage(string sentScriptParam)$ string
        +ERR1120(string errorMessage)$ string[]
        +ERR1130()$ string[]
        +ERR1140(string path, string errorMessage)$ string[]
        +ERR1210(string avatarUser, string sessionDurationMilliseconds)$ string[]
        +Error7516(string path, string errorMessage)$ string
    }

    class LogEvent {
        +Session(Sess sess)$ void
    }

    LogEvent ..> SysMsg : ERR1210() for session timeouts
```

## Notes

- The header comment in the source lists the numeric codes. `ERR1110` and the header block are commented out.
- `PretraceStartMessage()` has no callers in `src`.
- `ERR1120()`, `ERR1130()`, `ERR1140()`, and `Error7516()` have no callers in `src`.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ SysMsg.cs
