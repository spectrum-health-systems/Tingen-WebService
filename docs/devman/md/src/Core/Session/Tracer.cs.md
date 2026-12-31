❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ Tracer

# Tracer.cs

`Tracer` stores the trace-level limit and destination folder for one session. `Build()` copies those values into a new instance; `LogEvent.Trace()` uses them to decide whether and where to write trace entries. See the `Tracer` declaration in [Sess.cs](../../../../../../src/Core/Session/Sess.cs).

```mermaid
classDiagram
    class Tracer {
        +int Lmt
        +string Fld
        +Build(int traceLimit, string sessionFolder)$ Tracer
    }
```

## Notes

- `Tracer` is an internal supporting class declared in `Sess.cs`.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Diagrams and flowcharts](../../README.md) ❬ Tracer
