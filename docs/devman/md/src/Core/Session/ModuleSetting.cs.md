❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ ModuleSetting

# ModuleSetting.cs

`ModuleSetting` is a session-level container for settings that belong to service modules. Its `OpenIncidentConfig` property holds the OpenIncident module configuration. See the `ModuleSetting` declaration in [Sess.cs](../../../../../../src/Core/Session/Sess.cs).

```mermaid
classDiagram
    class ModuleSetting {
        +OpenIncidentSetting OpenIncidentConfig
    }

    class OpenIncidentSetting

    ModuleSetting o-- OpenIncidentSetting : module configuration
```

## Notes

- `ModuleSetting` is declared `public` and is a supporting type in `Sess.cs`.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ ModuleSetting
