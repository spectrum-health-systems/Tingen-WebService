❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ SessUtility.cs

# SessUtility.cs

This diagram shows the structure of the `SessUtility` class in [SessUtility.cs](../../../../../../src/Core/Session/SessUtility.cs). The class is meant to run session maintenance, but it currently does nothing.

```mermaid
classDiagram
    class SessUtility {
        +InitializeNewSession(RuntimeSetting runtimeSetting, FrameworkSetting frameworkSetting)$ void
    }

    class RuntimeSetting {
    }

    class FrameworkSetting {
    }

    SessUtility ..> RuntimeSetting : parameter (unused)
    SessUtility ..> FrameworkSetting : parameter (unused)
```

## Notes

- `InitializeNewSession()` has an empty body. The daily validation check it used to run is commented out in source, so the method currently does nothing.
- Its parameters are not used.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ SessUtility.cs
