❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../README.md) ❬ Diagrams and flowcharts

<div align="center">

  <img src="../../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>Diagrams and flowcharts</h1>

</div>

<br/>

## Overview

```mermaid
flowchart LR
    asmx["TingenWebService.asmx.cs<br/>(entry class)"] -->|"StartApp()"| runtime["RuntimeSetting<br/>(runtime values)"]
    asmx -->|"Sess.StartSession()"| sess["Sess<br/>(session)"]
    sess -->|"loads TingenWebService.config"| app["AppSetting<br/>(application settings)"]

    click asmx "./TingenWebService/TingenWebService.asmx.cs.md" "View TingenWebService.asmx.cs diagram"
    click runtime "./TingenWebService/Core/RuntimeSetting.cs.md" "View RuntimeSetting.cs diagram"
    click app "./TingenWebService/Core/AppSetting.cs.md" "View AppSetting.cs diagram"
```

## Tingen Web Service

- [TingenWebService.asmx.cs](./TingenWebService/TingenWebService.asmx.cs.md): Control flow for the `GetVersion()`, `RunScript()`, and `StartApp()` methods.

### Core

- [AppSetting.cs](./TingenWebService/Core/AppSetting.cs.md): Structure of the `TingenWebService.config` settings class.
- [RuntimeSetting.cs](./TingenWebService/Core/RuntimeSetting.cs.md): Structure of the runtime settings class and its dependencies.

#### AvatarData

- [AvatarOptionObject.cs](./TingenWebService/Core/AvatarData/AvatarOptionObject.cs.md): Structure of the Avatar OptionObject bundle and its helpers.
- [AvatarScriptParameter.cs](./TingenWebService/Core/AvatarData/AvatarScriptParameter.cs.md): Structure of the Avatar Script Parameter validation and routing class.

#### Framework

- [FrameworkSetting.cs](./TingenWebService/Core/Framework/FrameworkSetting.cs.md): Structure of the framework root path settings class.
- [FrameworkUtility.cs](./TingenWebService/Core/Framework/FrameworkUtility.cs.md): Structure of the daily framework validation logic.

#### Logger

- [LogComponent.cs](./TingenWebService/Core/Logger/LogComponent.cs.md): Structure of the log caller-info and XML formatting helpers.
- [LogEvent.cs](./TingenWebService/Core/Logger/LogEvent.cs.md): Structure of the logging methods for each log type.
- [LogUtility.cs](./TingenWebService/Core/Logger/LogUtility.cs.md): Structure of the log file writing and system log helpers.

#### Session

- [Sess.cs](./TingenWebService/Core/Session/Sess.cs.md): Structure of the session object and its supporting classes.
- [SessUtility.cs](./TingenWebService/Core/Session/SessUtility.cs.md): Structure of the session maintenance class (currently empty).

#### Trove

- [Blueprint.cs](./TingenWebService/Core/Trove/Blueprint.cs.md): Structure of the blueprint template builders and exporter.
- [Catalog.cs](./TingenWebService/Core/Trove/Catalog.cs.md): Structure of the folder and file name lists.
- [ErrorMessage.cs](./TingenWebService/Core/Trove/ErrorMessage.cs.md): Structure of the generic error message builder.
- [Redprint.cs](./TingenWebService/Core/Trove/Redprint.cs.md): Structure of the system log text builders.
- [RunningLog.cs](./TingenWebService/Core/Trove/RunningLog.cs.md): Structure of the running log line formatters.
- [SysMsg.cs](./TingenWebService/Core/Trove/SysMsg.cs.md): Structure of the numbered system messages.
- [Translation.cs](./TingenWebService/Core/Trove/Translation.cs.md): Structure of the form ID translation map and exporter.

#### Utility

- [AvatarForm.cs](./TingenWebService/Core/Utility/AvatarForm.cs.md): Structure of the Avatar form ID translation helper.
- [TimeDuration.cs](./TingenWebService/Core/Utility/TimeDuration.cs.md): Structure of the elapsed time calculation helper.

### Module

#### OpenIncident

- [OpenIncidentEvent.cs](./TingenWebService/Module/OpenIncident/OpenIncidentEvent.cs.md): Placeholder for the OpenIncident events class (currently empty).
- [OpenIncidentRequest.cs](./TingenWebService/Module/OpenIncident/OpenIncidentRequest.cs.md): Structure of the OpenIncident request entry point and bypass check.
- [OpenIncidentSetting.cs](./TingenWebService/Module/OpenIncident/OpenIncidentSetting.cs.md): Structure of the OpenIncident settings class and its config loader.

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../README.md) ❬ Diagrams and flowcharts