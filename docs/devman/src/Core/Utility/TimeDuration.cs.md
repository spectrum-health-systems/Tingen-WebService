❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ TimeDuration.cs

# TimeDuration.cs

This diagram shows the structure of the `TimeDuration` class in [TimeDuration.cs](../../../../../../src/Core/Utility/TimeDuration.cs). The class calculates the elapsed time between two timestamps for the framework.

```mermaid
classDiagram
    class TimeDuration {
        +GetDuration(string start, string startMs, string end, string endMs)$ string
    }

    class FrameworkUtility {
        +DailyValidation(RuntimeSetting, FrameworkSetting)$ void
    }

    FrameworkUtility ..> TimeDuration : calculates the validation duration
```

## Notes

- `GetDuration()` takes `hhmmss` and `fffffff` values and returns the elapsed time as `hh:mm:ss.fffffff`.
- `GetDuration()` throws a `FormatException` when a time value is not valid.

***

❰ [Tingen Web Service](../../../../../../README.md) ❬ [Documentation](../../../../../README.md) ❬ [Development resources](../../../../../dev/README.md) ❬ [Development manual](../../../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../../../README.md) ❬ TimeDuration.cs
