❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Development manual](../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ RuntimeSetting.cs

# RuntimeSetting.cs

This diagram shows the structure of the `RuntimeSetting` class in [RuntimeSetting.cs](../../../../../src/Core/RuntimeSetting.cs). The class captures per-request runtime values (date, time, version, Avatar system, and data root) and is built by `Load()` at the start of each session.

```mermaid
classDiagram
    class RuntimeSetting {
        +string CurrentDate
        +string CurrentTime
        +string CurrentMs
        +string VersionBuild
        +string AvatarSystem
        +string DataRoot
        +Load(string appVersion)$ RuntimeSetting
        +Build(string appVersion)$ RuntimeSetting
    }

    class Settings {
        <<Properties>>
        +Build
        +AvatarSystem
        +HostDataRoot
    }

    class LogEvent {
        +Primeval(string, string)$ void
    }

    class ErrorMessage {
        +ERR1000(string)$ string
    }

    RuntimeSetting ..> Settings : reads Settings.Default
    RuntimeSetting ..> LogEvent : logs ERR1000 on failure
    RuntimeSetting ..> ErrorMessage : builds error message
```

## Notes

- `Load()` wraps `Build()` in a `try`/`catch`. On failure it writes an `ERR1000` primeval log entry and rethrows the exception.
- `CurrentDate`, `CurrentTime`, and `CurrentMs` are read from `DateTime.Now` each time `Build()` runs.
- `VersionBuild` combines the `appVersion` argument with `Settings.Default.Build`, for example `26.12.0.0 (b<build>)`.
- `AvatarSystem` and `DataRoot` come from `Settings.Default.AvatarSystem` and `Settings.Default.HostDataRoot`.

***

❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Development manual](../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ RuntimeSetting.cs
