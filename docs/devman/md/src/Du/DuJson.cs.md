❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ DuJson

# DuJson.cs

`DuJson` provides file-based JSON serialization helpers. `ExportFile<T>()` serializes an object with `System.Text.Json` and writes it to disk, optionally formatting the output; `ImportFile<T>()` reads a file and deserializes its contents. See [DuJson.cs](../../../../../src/Du/DuJson.cs).

```mermaid
classDiagram
    class DuJson {
        +ExportFile(object jsonObject, string filePath, bool prettyJson)$ void
        +ImportFile(string filePath)$ JsonObject
    }

    class JsonSerializer {
        +Serialize(object value, JsonSerializerOptions options)$ string
        +Deserialize(string json)$ JsonObject
    }

    class File {
        +WriteAllText(string path, string contents)$ void
        +ReadAllText(string path)$ string
    }

    DuJson ..> JsonSerializer : converts objects to and from JSON
    DuJson ..> File : reads and writes JSON files
```

## Notes

- `ExportFile<T>()` defaults to indented JSON.
- The generic type parameter determines the object type serialized or returned after deserialization.

***

❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ DuJson
