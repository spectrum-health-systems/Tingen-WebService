❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ Settings

# Settings.cs

`Settings` exposes the project's application-scoped settings through the generated `ApplicationSettingsBase` wrapper. Visual Studio generates this class from [Settings.settings](../../../../../src/Properties/Settings.settings); callers read the shared instance through `Default`. The generated implementation is [Settings.Designer.cs](../../../../../src/Properties/Settings.Designer.cs).

```mermaid
classDiagram
    class ApplicationSettingsBase

    class Settings {
        +Settings Default$
        +string Build
        +string AvatarSystem
        +string HostDataPath
        +string HostWwwPath
        +string HostDataRoot
        +string HostWwwRoot
    }

    ApplicationSettingsBase <|-- Settings
```

## Notes

- Do not edit `Settings.Designer.cs` directly; update the settings source and let Visual Studio regenerate the class.
- `Default` returns the synchronized shared settings instance.

***

❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ Settings
