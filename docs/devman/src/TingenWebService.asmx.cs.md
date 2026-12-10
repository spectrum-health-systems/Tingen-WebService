❰ [Tingen Web Service](../../../../README.md) ❬ [Documentation](../../../README.md) ❬ [Development resources](../../../dev/README.md) ❬ [Development manual](../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ TingenWebService.asmx.cs

# TingenWebService.asmx.cs

This diagram shows the control flow of the `TingenWebService` entry class in [TingenWebService.asmx.cs](../../../../src/TingenWebService.asmx.cs). It covers the two Avatar-facing web methods (`GetVersion()` and `RunScript()`) and the internal `StartApp()` method that builds the session.

```mermaid
flowchart TD
    avatarGetVersion([Avatar]) -->|"GetVersion()"| getVersion["Return VERSION + _appVersion"]

    avatarRunScript([Avatar]) -->|"RunScript(sentOptObj, sentScriptParam)"| runScript

    subgraph entry ["TingenWebService.asmx.cs"]
        runScript["RunScript()"] --> wasSent{"AvatarOptionObject.WasSent and<br/>AvatarScriptParameter.WasSent?"}
        wasSent -->|No| returnEmpty["sentOptObj.ToReturnOptionObject(0, blank)"]
        wasSent -->|Yes| startApp["StartApp()"]
        startApp --> traceNine["LogEvent.Trace(9)"]
        traceNine --> parse["AvatarScriptParameter.Parse(_sess)"]
        parse --> logSession["LogEvent.Session(_sess)"]
        logSession --> returnWorker["_sess.OptionObject.WorkerOptionObject.ToReturnOptionObject(0, blank)"]
    end

    subgraph start ["StartApp()"]
        runtime["RuntimeSetting.Load(_appVersion)"] --> frameworkLoad["FrameworkSetting.Load(DataRoot, AvatarSystem)"]
        frameworkLoad --> dailyValidation["FrameworkUtility.DailyValidation(runtimeSetting, frameworkConfig)"]
        dailyValidation --> initSession["SessUtility.InitializeNewSession(runtimeSetting, frameworkConfig)"]
        initSession --> startSession["Sess.StartSession(sentOptionObject, sentScriptParameter, runtimeSetting, frameworkConfig)"]
    end

    startApp -.-> runtime
    startSession -.->|"assigns _sess"| traceNine
```

## Notes

- `GetVersion()` does not call `StartApp()` and does not create a session.
- When the OptionObject or Script Parameter is missing, `RunScript()` returns the completed OptionObject without starting the application.
- `StartApp()` runs every time a valid request arrives. It loads runtime and framework settings, runs daily validation, initializes the session, and then assigns the `_sess` field that `RunScript()` uses afterward.

***

❰ [Tingen Web Service](../../../../README.md) ❬ [Documentation](../../../README.md) ❬ [Development resources](../../../dev/README.md) ❬ [Development manual](../../../dev/devman/README.md) ❬ [Diagrams and flowcharts](../README.md) ❬ TingenWebService.asmx.cs
