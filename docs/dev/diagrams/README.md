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
```

## Tingen Web Service

- [TingenWebService.asmx.cs](./TingenWebService/TingenWebService.asmx.cs.md): Control flow for the `GetVersion()`, `RunScript()`, and `StartApp()` methods.

### Core

- [AppSetting.cs](./TingenWebService/Core/AppSetting.cs.md): Structure of the `TingenWebService.config` settings class.
- [RuntimeSetting.cs](./TingenWebService/Core/RuntimeSetting.cs.md): Structure of the runtime settings class and its dependencies.

#### AvatarData

- [AvatarOptionObject.cs](./TingenWebService/Core/AvatarData/AvatarOptionObject.cs.md): Structure of the Avatar OptionObject bundle and its helpers.
- [AvatarScriptParameter.cs](./TingenWebService/Core/AvatarData/AvatarScriptParameter.cs.md): Structure of the Avatar Script Parameter validation and routing class.

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../README.md) ❬ Diagrams and flowcharts