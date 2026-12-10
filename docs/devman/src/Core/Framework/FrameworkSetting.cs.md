❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ FrameworkSetting.cs

# FrameworkSetting.cs

This diagram shows the structure of the `FrameworkSetting` class in [FrameworkSetting.cs](../../../../../../src/Core/Framework/FrameworkSetting.cs). The class holds the root paths that the web service uses for its data, configuration, logs, and sessions.

```mermaid
classDiagram
    class FrameworkSetting {
        +string AvatarGeneratedDataRoot
        +string ConfigRoot
        +string ExportRoot
        +string ImportRoot
        +string SysLogRoot
        +string BlueprintRoot
        +string SessionRoot
        +string TranslationRoot
        +Load(string dataRoot, string avatarSystem)$ FrameworkSetting
        +Build(string dataRoot, string avatarSystem)$ FrameworkSetting
    }

    class LogEvent {
        +Primeval(string, string)$ void
    }

    class ErrorMessage {
        +ERR1000(string)$ string
    }

    FrameworkSetting ..> LogEvent : logs when Load() fails
    FrameworkSetting ..> ErrorMessage : builds ERR1000 message
```

## Notes

- `Build()` creates the paths under `{dataRoot}\WebService\{avatarSystem}\`, except `AvatarGeneratedDataRoot`, which sits directly under `{dataRoot}\WebService\`.
- `Load()` calls `Build()`. If `Build()` throws, `Load()` logs `ERR1000-FailedToLoadFrameworkSettings` and rethrows the exception.
- The class is `internal`, and nothing in it writes to disk. Folder creation happens in `FrameworkUtility`.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ FrameworkSetting.cs
