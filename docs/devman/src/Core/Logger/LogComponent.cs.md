❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ LogComponent.cs

# LogComponent.cs

This diagram shows the structure of the `LogComponents` class in [LogComponent.cs](../../../../../../src/Core/Logger/LogComponent.cs). The class holds two formatting helpers for log output.

```mermaid
classDiagram
    class LogComponents {
        +GetCallerInfo(string className, string methodName, int lineNumber)$ string
        +FormatXml(string rawXml)$ string
    }

    class XDocument {
        +Parse(string)$ XDocument
    }

    class CallerInfo {
        <<compiler attributes>>
        CallerFilePath
        CallerMemberName
        CallerLineNumber
    }

    LogComponents ..> CallerInfo : GetCallerInfo() parameters
    LogComponents ..> XDocument : FormatXml() parses XML
```

## Notes

- `GetCallerInfo()` returns `{file}-{method}-{line}`, using the file name without its extension. The compiler supplies all three values.
- `FormatXml()` parses the XML and returns it as an indented Markdown `xml` code block.
- The file is named `LogComponent.cs`, but the class is named `LogComponents`.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ LogComponent.cs
