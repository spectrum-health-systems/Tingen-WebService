***

> [!WARNING]  
> This is the development release of the Tingen Web Service, and is not intended for use in production environments.

***

<div align="center">

  <img src="./.github/logo/Tingen-WebService-512x346.png" alt="Tingen Web Service">

  <h3>A custom web service for Netsmart's AvatarNX™ EHR platform</h3>

  ![RELEASE](https://img.shields.io/badge/release-27.1-teal)&nbsp;
  ![STAGE](https://img.shields.io/badge/DEVELOPMENT-orange)&nbsp; <!-- Alpha = Red, Beta = Yellow, Stable = Green, Development = Orange -->
  ![LICENSE](https://img.shields.io/badge/license-apache-blue)&nbsp;
  ![Platform](https://img.shields.io/badge/platform-windows-lightgrey)&nbsp;

</div>

***

<h4 align="center">

   [Manual](docs/man/md/README.md)&nbsp;&bull;&nbsp;[Changelog](docs/CHANGELOG.md)&nbsp;&bull;&nbsp;[Roadmap](docs/ROADMAP.md)&nbsp;&bull;&nbsp;[Known issues](docs/KNOWN-ISSUES.md)
  
</h4>

***

| CONTENTS                               |
|:-------------------------------------- |
| [About](#about-the-tingen-web-service) |
| [Features](#features)                  |
| [Getting started](#getting-started)    |
| [Documentation](#documentation)        |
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

You can find all of the information you need to install and use the Tingen Web Service in the Tingen Web Service [manual](docs/man/md/README.md).

## Documentation

* [Manual](docs/man/md/README.md) - Installing, configuring, and using the Tingen Web Service, also published as [HTML](https://spectrum-health-systems.github.io/Tingen-WebService/man/html/index.html)
* [API documentation](docs/api/md/README.md) - Source-level reference for every namespace, also published as [HTML](https://spectrum-health-systems.github.io/Tingen-WebService/api/html/index.html)
* [Development manual](docs/devman/md/README.md) - Building, testing, and releasing, also published as [HTML](https://spectrum-health-systems.github.io/Tingen-WebService/devman/html/index.html)
* [Changelog](docs/CHANGELOG.md) and [release notes](docs/rn/README.md)

## Support and security

* Bugs and feature requests: [file or search GitHub Issues](docs/SUPPORT.md) before opening a new one.
* Security vulnerabilities: do not report them publicly. Follow the [security policy](docs/SECURITY.md) instead.

## How AI is used

AI is used to create the first drafts of the following documentation (which is then reviewed/modified by a real-life human being):

  - Source code XML documentation
  - Technical documentation (flowcharts, API documentation, etc.)
  - Manuals
  - CHANGELOGS and Release Notes
  - Repository README.md

AI is also used to create unit tests.

## Built with

* [.NET Framework 4.8](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net48)
* [MSTest](https://github.com/microsoft/testfx) - Unit testing framework
* [ScriptLink Standard](https://rcskids.github.io/ScriptLinkStandard/) - A class library for creating SOAP web services [AvatarNX™](https://www.ntst.com/Solutions-and-Services/Offerings/myAvatar)

## Related projects

* [Tingen Transmorger](https://github.com/spectrum-health-systems/Tingen-Transmorger) - Utilities for Netsmart's AvatarNX™ TeleHealth platform

## License

Distributed under the [Apache 2.0 License](LICENSE)  
Copyright &copy; 2026 [A Pretty Cool Program](https://github.com/APrettyCoolProgram)

***

<h6 align="center">

 [FAQ](docs/FAQ.md)&nbsp;&bull;&nbsp;[Development](docs/devman/md/README.md)&nbsp;&bull;&nbsp;[API documentation](docs/api/md/README.md)&nbsp;&bull;&nbsp;[Support](docs/SUPPORT.md)&nbsp;&bull;&nbsp;[Notices](docs/NOTICES.md)&nbsp;&bull;&nbsp;[Security](docs/SECURITY.md)&nbsp;&bull;&nbsp;
  
</h6>
  