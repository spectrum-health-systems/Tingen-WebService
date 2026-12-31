❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ DuFile

# DuFile.cs

`DuFile` wraps the basic text-file write operations used by the service. `DeadDrop()` overwrites or creates a file, while `DeadDropAppend()` appends text and creates the file when it is absent. See [DuFile.cs](../../../../../src/Du/DuFile.cs).

```mermaid
classDiagram
    class DuFile {
        +DeadDrop(string filePath, string fileContent)$ void
        +DeadDropAppend(string filePath, string fileContent)$ void
    }

    class File {
        +WriteAllText(string path, string content)$ void
        +AppendAllText(string path, string content)$ void
    }

    DuFile ..> File : writes or appends text
```

## Notes

- Both methods delegate directly to `System.IO.File`.

***

❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ DuFile
