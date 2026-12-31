❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [User manual](README.md) ❬ About

<div align="center">

  <img src="../../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>About the Tingen Web Service</h1>

</div>

| CONTENTS |
|:---------|
| [What it is](#what-it-is) |
| [What it does](#what-it-does) |
| [How it fits into AvatarNX™](#how-it-fits-into-avatarnx) |
| [Words used in this manual](#words-used-in-this-manual) |

***

## What it is

AvatarNX™ is the Electronic Health Records application from Netsmart that is used in behavioral health. Netsmart lets you extend AvatarNX™ with web services, and the **Tingen Web Service** is one of those extensions. It adds tools and utilities that AvatarNX™ doesn't include in its standard release.

You don't open the Tingen Web Service yourself. AvatarNX™ sends it requests in the background, and the service replies. Most of the time, you will only notice it when a feature it provides is used.

## What it does

| Feature | Status | More information |
|:--------|:-------|:-----------------|
| Version check | Available | [Troubleshooting and logs](Troubleshooting.md#checking-the-version) |
| OpenIncident | In development | [OpenIncident](OpenIncident.md) |
| Daily checks | Automatic | [Troubleshooting and logs](Troubleshooting.md#daily-checks) |
| Session logs | Automatic | [Troubleshooting and logs](Troubleshooting.md#where-the-logs-are) |
| Form name translation | Automatic | Uses the translation files for your Avatar system. No action needed. |
| Folder and file checks | Automatic | Creates missing folders. See [Daily checks](Troubleshooting.md#daily-checks). |

> [!NOTE]
> The translation and folder-check rows are support parts of the service. You don't use them directly, and they have no settings to change in this version.

> [!NOTE]
> A request from AvatarNX™ that doesn't match a feature in the table above is received and then ignored. Nothing is changed, and nothing is reported back to the user.

## How it fits into AvatarNX™

1. AvatarNX™ sends a request to the Tingen Web Service. The request includes information about the user and the screen they are working on, and a short code that says what the request is for.
2. The service reads the code and decides whether it has a feature for that request.
3. If it does, the service does that work and sends the result back to AvatarNX™.
4. If it doesn't, the request is ignored.

## Words used in this manual

| Word | Meaning |
|:-----|:--------|
| **AvatarNX™** | The Electronic Health Records application that the Tingen Web Service extends. |
| **Avatar system** | One installation of AvatarNX™, such as a test (UAT) or live system. Each one has its own set of Tingen Web Service files. |
| **Bypass list** | A list of user IDs that a feature should skip. |
| **Configuration file** | A text file that stores settings for the service. See [Configuring the service](Configuring.md). |
| **Log** | A text file that records what the service did, and when. See [Troubleshooting and logs](Troubleshooting.md). |
| **Session** | One request from AvatarNX™ and the work the service does for it. |

<br/>

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [User manual](README.md) ❬ About
