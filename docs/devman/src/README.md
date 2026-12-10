❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../../dev/README.md) ❬ Diagrams and flowcharts

<div align="center">

  <img src="../../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>Diagrams and flowcharts</h1>

</div>

<br/>

## Overview

The map below shows the solution projects, the main application components, and the request path through the ASMX service. Grouping represents project and source boundaries; arrows show solution/project references or runtime flow.

```mermaid
flowchart TD
    avatar["AvatarNX client"] -->|"SOAP request"| hosting["IIS / ASP.NET ASMX hosting"]

    subgraph repository["Tingen Web Service repository"]
        subgraph solution["src/TingenWebService.slnx"]
            subgraph web["TingenWebService.csproj<br/>ASP.NET ASMX / .NET Framework 4.8"]
                endpoint["TingenWebService.asmx<br/>TingenWebService.asmx.cs"]

                subgraph application["Application components"]
                    avatarCore["Core.Avatar<br/>OptionObject and script parameter"]
                    runtimeSettings["Core.RuntimeSetting"]
                    appSettings["Core.AppSetting"]
                    framework["Core.Framework<br/>FrameworkSetting / FrameworkUtility"]
                    session["Core.Session<br/>Sess / SessUtility"]
                    logging["Core.Logger<br/>LogEvent / LogUtility / LogComponents"]
                    trove["Core.Trove<br/>messages / catalogs / templates"]
                    utility["Core.Utility<br/>AvatarForm / TimeDuration"]
                    du["Du<br/>file / directory / JSON helpers"]
                    openIncident["Module.OpenIncident<br/>request / settings / event"]
                end

                subgraph content["Project content and configuration"]
                    webConfig["Web.config<br/>Web.Debug.config / Web.Release.config"]
                    appData["AppData<br/>XML documentation"]
                    properties["Properties<br/>assembly metadata / settings"]
                    packages["packages.config<br/>NuGet dependencies"]
                end
            end

            tests["TingenWebService.Tests<br/>MSTest"]
            scriptLink["Dependencies/ScriptLinkStandard<br/>ScriptLinkStandard class library"]
            shfb["Dependencies/SHFB-TingenWebService<br/>Sandcastle documentation project"]
        end

        docs["docs<br/>manuals / development docs / diagrams"]
    end

    hosting --> endpoint
    endpoint --> avatarCore
    endpoint --> runtimeSettings
    runtimeSettings --> framework
    framework --> session
    session --> avatarCore
    session --> appSettings
    avatarCore --> openIncident
    session --> logging
    openIncident --> logging
    endpoint -->|"returns completed OptionObject"| avatar

    web -->|"ProjectReference"| scriptLink
    tests -->|"ProjectReference"| web
    solution -.->|"listed; Debug solution build disabled"| shfb

    click endpoint "./TingenWebService.cs.md" "View TingenWebService class diagram"
    click runtimeSettings "./Core/RuntimeSetting.cs.md" "View RuntimeSetting.cs diagram"
    click appSettings "./Core/AppSetting.cs.md" "View AppSetting.cs diagram"
    click avatarCore "./Core/Avatar/AvatarScriptParameter.cs.md" "View AvatarScriptParameter.cs diagram"
    click framework "./Core/Framework/FrameworkSetting.cs.md" "View FrameworkSetting.cs diagram"
    click session "./Core/Session/Sess.cs.md" "View Sess.cs diagram"
    click logging "./Core/Logger/LogEvent.cs.md" "View LogEvent.cs diagram"
    click trove "./Core/Trove/Blueprint.cs.md" "View Blueprint.cs diagram"
    click utility "./Core/Utility/AvatarForm.cs.md" "View AvatarForm.cs diagram"
    click openIncident "./Module/OpenIncident/OpenIncidentRequest.cs.md" "View OpenIncidentRequest.cs diagram"
```

## Tingen Web Service

- [ProjectInfo.cs](./ProjectInfo.cs.md): Identifies the Tingen Web Service project; currently a metadata-only placeholder.
- [TingenWebService.cs](./TingenWebService.cs.md): Control flow for the `GetVersion()`, `RunScript()`, and `StartApp()` methods.

### Core

- [AppSetting.cs](./Core/AppSetting.cs.md): Structure of the `TingenWebService.config` settings class.
- [RuntimeSetting.cs](./Core/RuntimeSetting.cs.md): Structure of the runtime settings class and its dependencies.

#### Avatar

- [AvatarOptionObject.cs](./Core/Avatar/AvatarOptionObject.cs.md): Structure of the Avatar OptionObject bundle and its helpers.
- [AvatarScriptParameter.cs](./Core/Avatar/AvatarScriptParameter.cs.md): Structure of the Avatar Script Parameter validation and routing class.

#### Framework

- [FrameworkSetting.cs](./Core/Framework/FrameworkSetting.cs.md): Structure of the framework root path settings class.
- [FrameworkUtility.cs](./Core/Framework/FrameworkUtility.cs.md): Structure of the daily framework validation logic.

#### Logger

- [LogComponents.cs](./Core/Logger/LogComponents.cs.md): Structure of the log caller-info and XML formatting helpers.
- [LogEvent.cs](./Core/Logger/LogEvent.cs.md): Structure of the logging methods for each log type.
- [LogUtility.cs](./Core/Logger/LogUtility.cs.md): Structure of the log file writing and system log helpers.

#### Session

- [Sess.cs](./Core/Session/Sess.cs.md): Structure of the session object and its supporting classes.
- [Tracer.cs](./Core/Session/Tracer.cs.md): Stores the trace level and output folder for a session.
- [ModuleSetting.cs](./Core/Session/ModuleSetting.cs.md): Holds the module-specific settings associated with a session.
- [SessUtility.cs](./Core/Session/SessUtility.cs.md): Structure of the session maintenance class (currently empty).

#### Trove

- [Blueprint.cs](./Core/Trove/Blueprint.cs.md): Structure of the blueprint template builders and exporter.
- [Catalog.cs](./Core/Trove/Catalog.cs.md): Structure of the folder and file name lists.
- [ErrorMessage.cs](./Core/Trove/ErrorMessage.cs.md): Structure of the generic error message builder.
- [FormId.cs](./Core/Trove/FormId.cs.md): Maps Avatar form IDs to form names for translation export.
- [Redprint.cs](./Core/Trove/Redprint.cs.md): Structure of the system log text builders.
- [RunningLog.cs](./Core/Trove/RunningLog.cs.md): Structure of the running log line formatters.
- [SysMsg.cs](./Core/Trove/SysMsg.cs.md): Structure of the numbered system messages.
- [Translation.cs](./Core/Trove/Translation.cs.md): Structure of the form ID translation map and exporter.

#### Utility

- [AvatarForm.cs](./Core/Utility/AvatarForm.cs.md): Structure of the Avatar form ID translation helper.
- [TimeDuration.cs](./Core/Utility/TimeDuration.cs.md): Structure of the elapsed time calculation helper.

### Du

- [DuDirectory.cs](./Du/DuDirectory.cs.md): Ensures directories exist before file operations.
- [DuFile.cs](./Du/DuFile.cs.md): Writes or appends text to files.
- [DuJson.cs](./Du/DuJson.cs.md): Serializes objects to JSON files and deserializes them from files.

### Module

#### OpenIncident

- [OpenIncidentEvent.cs](./Module/OpenIncident/OpenIncidentEvent.cs.md): Placeholder for the OpenIncident events class (currently empty).
- [OpenIncidentRequest.cs](./Module/OpenIncident/OpenIncidentRequest.cs.md): Structure of the OpenIncident request entry point and bypass check.
- [OpenIncidentSetting.cs](./Module/OpenIncident/OpenIncidentSetting.cs.md): Structure of the OpenIncident settings class and its config loader.

### Properties

- [Settings.cs](./Properties/Settings.cs.md): Exposes generated application settings from `Settings.settings`.

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../../dev/README.md) ❬ Diagrams and flowcharts