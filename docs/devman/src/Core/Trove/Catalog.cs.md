❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ Catalog.cs

# Catalog.cs

This diagram shows the structure of the `Catalog` class in [Catalog.cs](../../../../../../src/Core/Trove/Catalog.cs). The class lists the folders and file names the framework uses, and it reports when translation files have been exported.

```mermaid
classDiagram
    class Catalog {
        +RequiredFolders(FrameworkSetting frameworkSetting)$ List~string~
        +PreSystemLogFileNames()$ List~string~
        +PostSystemLogFileNames()$ List~string~
        +BlueprintNames()$ List~string~
        +TranslationNames()$ List~string~
        +TranslationFilesExported()$ string
    }

    class FrameworkSetting {
        +string BlueprintRoot
        +string TranslationRoot
    }

    class Blueprint {
        +ExportBlueprints(string blueprintRoot)$ void
    }

    class Translation {
        +ExportTranslations(string translationRoot)$ void
    }

    Catalog ..> FrameworkSetting : reads folder paths
    Blueprint ..> Catalog : uses BlueprintNames()
    Translation ..> Catalog : uses TranslationNames()
```

## Notes

- `RequiredFolders()` returns the folders that `FrameworkUtility.DailyValidation()` must create.
- `PreSystemLogFileNames()`, `PostSystemLogFileNames()`, and `TranslationFilesExported()` have no callers in `src`.
- The source has a TODO to add `ErrorLogMd` and `ErrorLogHtml` and to rename `ErrorLogTxt`.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ Catalog.cs
