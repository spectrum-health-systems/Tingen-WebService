❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ Translation.cs

# Translation.cs

`Translation` exports the form ID mappings as JSON translation files. Its nested [FormId](./FormId.cs.md) class initializes the mapping, and `ExportTranslations()` chooses the corresponding catalog name and writes the mapping with `DuJson`. Both classes are declared in [Translation.cs](../../../../../../src/Core/Trove/Translation.cs).

```mermaid
classDiagram
    class Translation {
        +ExportTranslations(string translationRoot)$ void
    }

    class FormId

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

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ Translation.cs
