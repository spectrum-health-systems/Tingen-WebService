❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Development manual](../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ AppSetting.cs

# AppSetting.cs

This diagram shows the structure of the `AppSetting` class in [AppSetting.cs](../../../../../src/Core/AppSetting.cs). The class maps to `TingenWebService.config` in the Avatar `Config` folder. `Sess.StartSession()` loads it for each session.

```mermaid
classDiagram
    class AppSetting {
        +string Mode
        +int TraceLimit
        +int LogDelay
        +int SessionLogDetailLevel
        +bool SessionLogTextFormat
        +bool SessionLogMarkdownFormat
        +string SessionTimeout
        +bool ErrorLogTextFormat
        +bool ErrorLogMarkdownFormat
        +bool ErrorLogHtmlFormat
        +string FromEmailAddress
        +string FromEmailPassword
        +List~string~ ToEmailAddress
        +string EmailFormat
        +string NtstWsvcUserName
        +string NtstWsvcPassword
        +Load(string configPath)$ AppSetting
        -Build(string configPath)$ void
    }

    class Sess {
        +StartSession(...)$ Sess
    }

    class DuJson {
        +ImportFile~T~(string path)$ T
        +ExportFile~T~(T obj, string path, bool overwrite)$ void
    }

    Sess ..> AppSetting : loads TingenWebService.config
    AppSetting ..> DuJson : imports and exports JSON
```

## Notes

- `Load()` calls `Build()` only when the config file is missing. An existing file is never rewritten, so a property added to `AppSetting` later does not appear in an older file until someone edits it by hand.
- `Build()` writes the defaults used by the class: `Mode` is `enabled`, `SessionTimeout` is `05`, email values are `unassigned`, and `ErrorLogHtmlFormat` is `false`.
- Properties missing from the JSON deserialize to their CLR defaults (`false`, `0`, or `null`).
- `Mode` documents three values: `enabled`, `disabled`, and `passthrough`.

***

❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Development manual](../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ AppSetting.cs
