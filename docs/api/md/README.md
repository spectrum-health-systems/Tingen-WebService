[Tingen Web Service](../../../README.md) · [Development manual](../../devman/md/README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# Tingen Web Service API documentation

This is the API reference for the Tingen Web Service (**R27.1**, version `27.1.0.0`). It documents every type in the `TingenWebService` project, grouped by namespace.

Only a handful of types are `public`. Most of the service is `internal`, so those types are documented as a source-level reference for contributors, not as a supported public surface. Each type is marked **public** or **internal**.

The Markdown pages in `docs/api/md/` are the source of truth. The HTML pages in `docs/api/html/` are generated from them with `node .github/scripts/Build-DocsHtml.js api`, so never edit the HTML by hand.

Last checked against: R27.1 (`27.1.0.0`), `development` branch.

## Namespaces

| Namespace | What it covers |
| --- | --- |
| [TingenWebService](TingenWebService.md) | The `RunScript` and `GetVersion` web methods, the Avatar entry point. |
| [TingenWebService.Core](TingenWebService.Core.md) | Application and runtime settings. |
| [TingenWebService.Core.Avatar](TingenWebService.Core.Avatar.md) | Handling of the option object and script parameter sent by Avatar. |
| [TingenWebService.Core.Framework](TingenWebService.Core.Framework.md) | Data folder layout and daily validation. |
| [TingenWebService.Core.Logger](TingenWebService.Core.Logger.md) | Session, trace, error, daily, and system logs. |
| [TingenWebService.Core.Session](TingenWebService.Core.Session.md) | The per-request session, tracer, and module settings. |
| [TingenWebService.Core.Trove](TingenWebService.Core.Trove.md) | Blueprints, catalogs, translations, and system messages. |
| [TingenWebService.Core.Utility](TingenWebService.Core.Utility.md) | Form translation and duration helpers. |
| [TingenWebService.Du](TingenWebService.Du.md) | Directory, file, and JSON utilities. |
| [TingenWebService.Module.OpenIncident](TingenWebService.Module.OpenIncident.md) | The OpenIncident module. |

## Request flow

1. Avatar calls `RunScript` with an `OptionObject2015` and a script parameter.
2. `StartApp` loads the runtime and framework settings, runs the daily validation, and starts a session.
3. The session loads `TingenWebService.config` and builds the session folder.
4. `AvatarScriptParameter.Parse` translates the form ID and dispatches to a module (currently only OpenIncident).
5. The session is logged and the worker option object is returned to Avatar.

See the [development manual](../../devman/md/src/README.md) for diagrams and per-file notes.

## Conventions

- Member tables list the signature and what the member does. Behavior is described from the source; `TODO` and unfinished code are called out.
- Paths such as `{dataRoot}` are placeholders resolved at run time from the host settings.
- Every type page links to its source file.
