❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ Blueprint.cs

# Blueprint.cs

This diagram shows the structure of the `Blueprint` class in [Blueprint.cs](../../../../../../src/Core/Trove/Blueprint.cs). The class builds the text for the error, session, and markdown log templates, and it exports those templates as files when they are missing.

```mermaid
classDiagram
    class Blueprint {
        +ErrorLogTxt()$ string
        +SessLogTxt()$ string
        +SessLogMd()$ string
        +ExportBlueprints(string blueprintRoot)$ void
    }

    class Catalog {
        +BlueprintNames()$ List~string~
    }

    class DuFile {
        +DeadDrop(string filePath, string fileContent)$ void
    }

    class FrameworkUtility {
        +DailyValidation(RuntimeSetting, FrameworkSetting)$ void
    }

    FrameworkUtility ..> Blueprint : ExportBlueprints(BlueprintRoot)
    Blueprint ..> Catalog : lists blueprint names
    Blueprint ..> DuFile : writes missing blueprint files
```

## Notes

- `ExportBlueprints()` writes a blueprint file only when it is missing. It does not overwrite existing files.
- `SessLogHtml()` is commented out in the source, so it is not part of the public surface.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ Blueprint.cs
