❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ DuDirectory

# DuDirectory.cs

`DuDirectory` provides a single helper for ensuring a directory exists. `ForceExist()` checks with `Directory.Exists()` and calls `Directory.CreateDirectory()` only when needed. See [DuDirectory.cs](../../../../../src/Du/DuDirectory.cs).

```mermaid
classDiagram
    class DuDirectory {
        +ForceExist(string dir)$ void
    }

    class Directory {
        +Exists(string path)$ bool
        +CreateDirectory(string path)$ DirectoryInfo
    }

    DuDirectory ..> Directory : checks and creates directories
```

## Notes

- The helper delegates directory creation to `System.IO.Directory`.

***

❰ [Tingen Web Service](../../../../../README.md) ❬ [Documentation](../../../../README.md) ❬ [Development resources](../../../../dev/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ DuDirectory
