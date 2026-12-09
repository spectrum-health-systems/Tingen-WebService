***

> [!WARNING]  
> This is the development release of the Tingen Web Service, and is not intended for use in production environments.

***

<div align="center">

  <img src="./.github/logo/Tingen-WebService-512x346.png" alt="Tingen Web Service">

  <h3>A custom web service for Netsmart's AvatarNX™ EHR platform</h3>

  ![RELEASE](https://img.shields.io/badge/release-26.12-teal)&nbsp;
  ![STAGE](https://img.shields.io/badge/DEVELOPMENT-orange)&nbsp; <!-- Alpha = Red, Beta = Yellow, Stable = Green, Development = Orange -->
  ![LICENSE](https://img.shields.io/badge/license-apache-blue)&nbsp;
  ![Platform](https://img.shields.io/badge/platform-windows-lightgrey)&nbsp;

</div>

***

<h4 align="center">

  [Manual](docs/man/README.md)&nbsp;&bull;&nbsp;[Changelog](docs/CHANGELOG.md)&nbsp;&bull;&nbsp;[Roadmap](docs/ROADMAP.md)&nbsp;&bull;&nbsp;[Known issues](docs/KNOWN-ISSUES.md)
  
</h4>

***

| CONTENTS                               |
|:-------------------------------------- |
| [About](#about-the-tingen-web-service) |
| [Features](#features)                  |
| [Getting started](#getting-started)    |
| [Testing](#testing)                    |
| [Support and security](#support-and-security) |
| [How AI is used](#how-ai-is-used)      |
| [Built with](#built-with)              |
| [Related projects](#related-projects)  |
| [License](#license)                    |

***

## About the Tingen Web Service

Netsmart's [AvatarNX™ EHR](https://www.ntst.com/Solutions-and-Services/Offerings/myAvatar) is a behavioral health Electronic Health Records application that offers a recovery-focused suite of solutions that leverage real-time analytics and clinical decision support to drive value-based care.

While AvatarNX™ is a robust platform, it isn't perfect. The good news is that you can extend AvatarNX™ functionality via Netsmart's Web Services, and/or custom web services that are written by other AvatarNX™ users.

The **Tingen Web Service** is one such custom web service which includes various tools and utilities for AvatarNX™ that aren't included in the official release, and provides a solid foundation for building additional functionality quickly and efficiently.

## Features

* Several built-in tools and utilities that extend the functionality of AvatarNX™
* A solid foundation to build additional AvatarNX™ custom tools and utilities
* Extremely customizable
* Robust logging

## Getting started

You can find all of the information you need to install and use the Tingen Web Service in the Tingen Web Service [manual](docs/man/README.md).

## Testing

The unit tests are in [`src/TingenWebService.Tests`](src/TingenWebService.Tests), and use [MSTest](https://github.com/microsoft/testfx) on .NET Framework 4.8.

The tests call the web service's code directly (including the `GetVersion` web method), so you do not need IIS or a running SOAP endpoint. Currently they cover:

* The `TingenWebService` web methods (`GetVersion`, and that `GetVersion` and `RunScript` are exposed as `[WebMethod]`)
* Avatar data handling (`AvatarOptionObject`, `AvatarScriptParameter`)
* Utilities (`LogUtility`, `TimeDuration`, `RunningLog`, `DuJson`, `DuDirectory`)

To run the tests:

1. Open `src/TingenWebService.slnx` in Visual Studio.
2. Build the solution.
3. Run the tests from **Test Explorer** (**Test** > **Test Explorer**).

Each test run writes its results to `src/AppData/TestLogs/YYMMDD-HHMMSS/results.log` (for example, `261209-145220`), with one line per test and a summary at the end. These logs are ignored by Git.

> [!NOTE]  
> The web service is a classic .NET Framework web project, so `dotnet build` and `dotnet test` cannot load it. Use Visual Studio, or Visual Studio's `MSBuild.exe` with the `-restore` option.

> [!NOTE]  
> The "nothing was sent" branches of `AvatarOptionObject.WasSent` and `AvatarScriptParameter.WasSent` (and therefore the early return in `RunScript`) are not tested yet, because they write a log file to a fixed location (`C:\Tingen_Data\Development\PrimevalLog`). Tests that run the full `RunScript` pipeline are also not available yet.

The `ScriptLinkStandard` library has its own separate test project, `src/Dependencies/ScriptLinkStandard/ScriptLinkStandard.Tests`.

## Support and security

* Bugs and feature requests: [file or search GitHub Issues](docs/SUPPORT.md) before opening a new one.
* Security vulnerabilities: do not report them publicly. Follow the [security policy](docs/SECURITY.md) instead.

## How AI is used

AI is used to create the first drafts of the following documentation (which is then reviewed/modified by a real-life human being):

  - Source code XML documentation
  - Technical documentation (flowcharts, etc.)
  - Manuals
  - CHANGELOGS and Release Notes
  - Repository README.md

AI is also used to create unit tests.

## Built with

* [.NET Framework 4.8](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net48)
* [MSTest](https://github.com/microsoft/testfx) - Unit testing framework
* [ScriptLink Standard](https://rcskids.github.io/ScriptLinkStandard/) - A class library for creating SOAP web services [AvatarNX™](https://www.ntst.com/Solutions-and-Services/Offerings/myAvatar)
* [Sandcastle Help File Builder](https://github.com/EWSoftware/SHFB)  - Documentation generation

## Related projects

* [Tingen Transmorger](https://github.com/spectrum-health-systems/Tingen-Transmorger) - Utilities for Netsmart's AvatarNX™ TeleHealth platform

## License

Distributed under the [Apache 2.0 License](LICENSE)  
Copyright &copy; 2026 [A Pretty Cool Program](https://github.com/APrettyCoolProgram)

***

<h6 align="center">

 [FAQ](docs/FAQ.md)&nbsp;&bull;&nbsp;[Development](docs/dev/README.md)&nbsp;&bull;&nbsp;[Support](docs/SUPPORT.md)&nbsp;&bull;&nbsp;[Notices](docs/NOTICES.md)&nbsp;&bull;&nbsp;[Security](docs/SECURITY.md)&nbsp;&bull;&nbsp;
  
</h6>
  