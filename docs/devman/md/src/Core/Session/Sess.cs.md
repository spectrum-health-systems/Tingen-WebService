❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ Sess.cs

# Sess.cs

`Sess` is the per-request context passed through the service. `StartSession()` loads application settings, builds the Avatar OptionObject wrapper and tracer, and initializes the running log fields. The supporting [Tracer](./Tracer.cs.md) and [ModuleSetting](./ModuleSetting.cs.md) classes are documented separately; all three are declared in [Sess.cs](../../../../../../src/Core/Session/Sess.cs).

```mermaid
classDiagram
    class Sess {
        +RuntimeSetting RuntimeSetting
        +FrameworkSetting FrameworkSetting
        +AppSetting AppSetting
        +ModuleSetting ModuleSetting
        +string SentScriptParameter
        +AvatarOptionObject OptionObject
        +Tracer Trc
        +string SessionFolder
        +string RunningLog
        +string RunningDetail
        +StartSession(OptionObject2015, string, RuntimeSetting, FrameworkSetting)$ Sess
    }

    class Tracer {
        +int Lmt
        +string Fld
        +Build(int traceLimit, string sessionFolder)$ Tracer
    }

    class ModuleSetting {
        +OpenIncidentSetting OpenIncidentConfig
    }

    class AvatarOptionObject {
        +OptionObject2015 SentOptionObject
        +Build(OptionObject2015 sentOptionObject)$ AvatarOptionObject
    }

    class RuntimeSetting {
        +string CurrentDate
        +string CurrentTime
        +string CurrentMs
    }

    class FrameworkSetting {
        +string ConfigRoot
        +string SessionRoot
    }

    class AppSetting {
        +int TraceLimit
        +Load(string)$ AppSetting
    }

    class OpenIncidentSetting {
        <<OpenIncident module>>
    }

    Sess *-- Tracer : Trc
    Sess *-- ModuleSetting : ModuleSetting
    Sess *-- AvatarOptionObject : OptionObject
    Sess o-- RuntimeSetting
    Sess o-- FrameworkSetting
    Sess o-- AppSetting
    ModuleSetting *-- OpenIncidentSetting
    Sess ..> AppSetting : StartSession() loads TingenWebService.config
    Sess ..> AvatarOptionObject : StartSession() calls Build()
```

## Notes

- `StartSession()` loads `AppSetting` from `ConfigRoot\TingenWebService.config`. Its session folder is `SessionRoot\{userId}\{date}\{time}`.
- `Tracer.Build()` copies `TraceLimit` from `AppSetting` and the session folder. `LogEvent.Trace()` reads these two values.
- `ModuleSetting` is declared `public`, while the other classes in this file are `internal`.
- `RunningLog` and `RunningDetail` start as empty strings. They are written to the session log files.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ Sess.cs
