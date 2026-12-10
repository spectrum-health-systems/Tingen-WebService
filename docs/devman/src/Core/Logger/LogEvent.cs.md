❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ LogEvent.cs

# LogEvent.cs

This diagram shows the structure of the `LogEvent` class in [LogEvent.cs](../../../../../../src/Core/Logger/LogEvent.cs). The class exposes one method for each kind of log the web service writes.

```mermaid
classDiagram
    class LogEvent {
        +Daily(string, string, string, string, string, string)$ void
        +Error(string, string, string, string, string)$ void
        +Primeval(string, string)$ void
        +Session(Sess)$ void
        +SystemLog(string, string, string)$ void
        +Trace(int, int, string, string, string, int)$ void
    }

    class LogUtility {
        +WriteLocal(string, string, string)$ void
    }

    class Sess {
        +RuntimeSetting RuntimeSetting
        +FrameworkSetting FrameworkSetting
        +AppSetting AppSetting
        +Tracer Trc
        +string SessionFolder
        +string RunningDetail
    }

    class Redprint {
        +DailyLog()$ string
    }

    class SysMsg {
        +ERR1210(string, string)$ string[]
    }

    class DuDirectory {
        +ForceExist(string)$ void
    }

    LogEvent ..> LogUtility : writes every log file
    LogEvent ..> Sess : Session() reads session details
    LogEvent ..> Redprint : Daily() builds log text
    LogEvent ..> SysMsg : Session() builds timeout error
    LogEvent ..> DuDirectory : creates log folders
```

## Notes

- Every method writes through `LogUtility.WriteLocal()`, except `Trace()`, which writes an empty file whose name encodes the caller's class, method, and line number.
- `Trace()` only writes when `levelLimit` is not `0` and `traceLevel` is less than or equal to `levelLimit`. It then calls `Thread.Sleep(levelLimit)`, so a higher trace limit slows the request.
- `Primeval()` writes to the hard-coded path `C:\Tingen_Data\Development\PrimevalLog`, not to the configured data root. It sleeps for 5 ms first, so that file names stay unique.
- `Session()` contains a placeholder line, `sess.RunningDetail = "Blah blah blah..." // TESTING`. This overwrites the running detail on every session, so it should be removed before release.
- `Session()` compares the session duration against `SessionTimeout` by string prefix (`StartsWith("00:00:...")`). This is fragile, and it only works for timeouts of 0 minutes.
- `Session()` writes the `.session` text log when `SessionLogTextFormat` is set, and the `.session.md` Markdown log when `SessionLogMarkdownFormat` is set.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ LogEvent.cs
