❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ Translation.cs

# Translation.cs

This diagram shows the structure of the `Translation` class and its nested `FormId` class in [Translation.cs](../../../../../../src/Core/Trove/Translation.cs). The nested class maps form IDs to form names, and the outer class exports that map as a translation file.

```mermaid
classDiagram
    class Translation {
        +ExportTranslations(string translationRoot)$ void
    }

    class FormId {
        +Dictionary~string, string~ ToFormName
    }

    class DuJson {
        +ExportFile(object jsonObject, string filePath, bool prettyJson)$ void
    }

    class AvatarForm {
        +GetTranslatedName(string translationPath, string formId, Tracer trc)$ string
    }

    Translation *-- FormId : nested class
    Translation ..> DuJson : exports the translation file
    AvatarForm ..> FormId : imports FormIdToName.translation
```

## Notes

- `FormId.ToFormName` maps a form ID to its form name. For example, `INCIDENT1` maps to `OpenIncident`.
- `AvatarForm.GetTranslatedName()` reads the exported file to find a form name.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ Translation.cs
