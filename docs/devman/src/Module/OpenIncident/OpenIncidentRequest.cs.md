❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ OpenIncidentRequest.cs

# OpenIncidentRequest.cs

This diagram shows the structure of the `OpenIncidentRequest` class in [OpenIncidentRequest.cs](../../../../../../src/Module/OpenIncident/OpenIncidentRequest.cs). The class is the entry point for OpenIncident requests. It loads the module settings, checks the mode, and skips processing for users on the bypass list.

```mermaid
flowchart TD
    parse["OpenIncidentRequest.Parse(sess)"] --> load["OpenIncidentSetting.Load(configPath, trc)"]
    load --> mode["ModuleEnabled(Mode): trace only, no branch"]
    mode --> bypass{"BypassUser(userId, BypassList)?"}
    bypass -->|"Yes: add RunningLog line and return"| done["End"]
    bypass -->|"No"| done
```

The class members and their relationships:

```mermaid
classDiagram
    class OpenIncidentRequest {
        +Parse(Sess sess)$ void
        -ModuleEnabled(string mode, Tracer trc)$ bool
        -BypassUser(string userId, List~string~ bypassList, Tracer trc)$ bool
        -GetBypassList(List~string~ bypassList, Tracer trc)$ List~string~
    }

    class OpenIncidentSetting {
        +Load(string configPath, Tracer trc)$ OpenIncidentSetting
    }

    class Sess {
        +RunningLog string
    }

    class AvatarScriptParameter {
        +Parse(Sess sess)$ void
    }

    AvatarScriptParameter ..> OpenIncidentRequest : calls Parse() for OpenIncident forms
    OpenIncidentRequest ..> OpenIncidentSetting : loads OpenIncident.config
    OpenIncidentRequest ..> Sess : reads user ID and appends RunningLog
```

## Notes

- `ModuleEnabled()` only writes a trace. `Parse()` does not stop when the mode is not `enabled`, so the bypass check still runs.
- `BypassUser()` compares user IDs without regard to case. A bypassed user gets a `RunningLog` line, and processing stops.
- `GetBypassList()` returns an empty list when `BypassList` is `null`.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ OpenIncidentRequest.cs
