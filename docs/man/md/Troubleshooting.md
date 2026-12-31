❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [User manual](README.md) ❬ Troubleshooting and logs

<div align="center">

  <img src="../../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>Troubleshooting and logs</h1>

</div>

This page explains how to check the service, where its logs are kept, and what the most common messages mean. If you can't solve a problem with this page, follow the steps in [Support](../../SUPPORT.md) and include the log entries described below.

| CONTENTS |
|:---------|
| [Checking the version](#checking-the-version) |
| [Daily checks](#daily-checks) |
| [Where the logs are](#where-the-logs-are) |
| [Common messages](#common-messages) |
| [Common problems](#common-problems) |

***

## Checking the version

To find out which version of the service is installed, ask your administrator to call the service's `GetVersion` method. The service replies with the text `VERSION`, followed by the version number of the installed build.

> [!TIP]
> Include the version number when you report a problem. Different versions behave differently.

## Daily checks

The first time the service handles a request each day, it checks its own folders and files. It makes sure that:

* the folders listed in [Configuring the service](Configuring.md#folders-the-service-uses) exist, and creates any that are missing
* the system logs are in place
* the blueprint and translation files are in place

The result is written to a daily log file named with the date, for example `20261210.daily`, in the `SysLog` folder. Each day has one file, and the check doesn't run again that day.

> [!WARNING]
> The daily log can say that the framework is `OK` even when a folder could not be created. If a folder fails, the service records an `ERR1000-FrameworkValidationFailed` entry in the same log and keeps going. Always look for error entries, not only the overall status.

## Where the logs are

| Log | Location | What it records |
|:----|:---------|:----------------|
| Session logs | `Session\<user ID>\<date>\<time>` in the Avatar system folder | Each request: the user, the work done, and any notes the service added. |
| Daily log | `SysLog\<date>.daily` | The daily check result, the build, and how long the check took. |
| System and error logs | `SysLog` | Errors and system events. |

These folders are inside the Avatar system folder described in [Configuring the service](Configuring.md#where-the-settings-are-kept).

## Common messages

| Message | What it means | What to do |
|:--------|:--------------|:-----------|
| `ERR1000-FailedToLoadFrameworkSettings` | The service could not read its folder settings. | Check that the data folder exists and that the service account can read it. Then contact your developer. |
| `ERR1000-FrameworkValidationFailed` | A folder could not be created during the daily check. | Check the permissions on the data folder. The check runs again on the next day, or your developer can delete that day's `.daily` file to run it sooner. |
| `ERR1020_MissingScriptParameter` | A request arrived without the code that says what it is for. | This usually means AvatarNX™ is calling the service incorrectly. Contact your developer. |
| `Bypass user <user ID> detected` | A user on the bypass list made a request, and OpenIncident was skipped. | This is expected for users on the list. See [OpenIncident](OpenIncident.md#using-the-bypass-list). |

## Common problems

| Problem | Likely cause | What to do |
|:--------|:-------------|:-----------|
| A request does nothing. | The request isn't for a feature the service has. | Check the [features table](About.md#what-it-does). Requests for unknown features are ignored. |
| OpenIncident doesn't react to a change in `Mode`. | The current version doesn't use `Mode` to turn the feature off. | Use the bypass list instead. See [Turning the feature off](OpenIncident.md#turning-the-feature-off). |
| A bypassed user is still handled by OpenIncident. | The user ID doesn't match the list, or the file isn't valid JSON. | Check the spelling of the user ID, the commas, and the quotation marks. Then check the session log for a `Bypass user` line. |
| Changes to a configuration file have no effect. | The file has a syntax error, so the service can't read it. | Check the file for missing commas or quotation marks. Compare it with the backup you kept before editing. Then check the daily log for an error. |
| A setting you expected is missing from a file. | The file was created by an earlier version. | Add the setting yourself. See [Configuring the service](Configuring.md#the-configuration-files). |

<br/>

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [User manual](README.md) ❬ Troubleshooting and logs
