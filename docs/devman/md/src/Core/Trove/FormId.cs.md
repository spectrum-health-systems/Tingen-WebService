❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ FormId

# FormId.cs

`FormId` is a nested data class inside `Translation`. Its `ToFormName` dictionary maps Avatar form IDs to display names; `Translation.ExportTranslations()` exports the map as a translation file. See the declaration in [Translation.cs](../../../../../../src/Core/Trove/Translation.cs).

```mermaid
classDiagram
    class Translation

    class FormId {
        +Dictionary ToFormName
    }

    Translation *-- FormId : nested mapping
```

## Notes

- The current source mapping includes `INCIDENT1` to `OpenIncident`.
- `FormId` is nested in `Translation`, but has its own class reference page because it is a distinct class.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ FormId
