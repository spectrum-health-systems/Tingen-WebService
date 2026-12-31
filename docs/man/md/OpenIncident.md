❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [User manual](README.md) ❬ OpenIncident

<div align="center">

  <img src="../../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>OpenIncident</h1>

</div>

| CONTENTS |
|:---------|
| [What OpenIncident is](#what-openincident-is) |
| [What it does today](#what-it-does-today) |
| [The settings file](#the-settings-file) |
| [Using the bypass list](#using-the-bypass-list) |
| [Turning the feature off](#turning-the-feature-off) |

***

## What OpenIncident is

OpenIncident is a feature for AvatarNX™ incident forms. When an incident form is opened, AvatarNX™ asks the Tingen Web Service to handle the request, and the OpenIncident feature decides what to do with it.

> [!WARNING]
> OpenIncident is still in development. The feature is not complete, and this page describes only what the current version does.

## What it does today

In the current version, OpenIncident does one thing:

* If the user who opened the form is on the [bypass list](#using-the-bypass-list), OpenIncident stops and does no further work for that request. The service adds a line to the session's log to say so.

For every other user, OpenIncident records that it received the request and does nothing else.

> [!NOTE]
> The settings file also holds an authorized roles list, field IDs, and messages for incident checks. The current version doesn't use them when it handles a request, so changing them has no effect on AvatarNX™ today.

## The settings file

OpenIncident reads its settings from `OpenIncident.config` in the `Config` folder for your Avatar system. See [Configuring the service](Configuring.md#where-the-settings-are-kept) for the location.

The settings that the current version uses are shown below. Other settings in the file are described in the [development manual](../../devman/md/src/Module/OpenIncident/OpenIncidentSetting.cs.md).

| Setting | Use today | What it does |
|:--------|:----------|:-------------|
| `Mode` | Logged only | Should be `enabled`. See [Turning the feature off](#turning-the-feature-off). |
| `BypassList` | Yes | A list of user IDs that OpenIncident skips. |

The following example shows the two settings in use. The user IDs are examples only.

```json
{
  "Mode": "enabled",
  "BypassList": [
    "EXAMPLE.USER1",
    "EXAMPLE.USER2"
  ]
}
```

> [!TIP]
> Set `Mode` to `enabled` in the file, as shown above. The current version only logs this value, so it does not change how requests are handled.

## Using the bypass list

Use the bypass list for users who should not go through OpenIncident, such as testers or staff who manage the system.

* Add each user ID to `BypassList`, in quotation marks, separated by commas.
* User IDs are not case-sensitive, so `jsmith` and `JSmith` match the same entry.
* Remove a user ID from the list to stop bypassing that user. The change applies to the next request.

> [!IMPORTANT]
> Use real user IDs only in the configuration file on the server. Don't copy them into emails, tickets, or documents.

## Turning the feature off

> [!CAUTION]
> In the current version, changing `Mode` does **not** turn OpenIncident off. The service records the value but still processes requests. To stop OpenIncident from handling a user's requests, add that user to the bypass list instead.

<br/>

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [User manual](README.md) ❬ OpenIncident
