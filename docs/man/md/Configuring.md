❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [User manual](README.md) ❬ Configuring the service

<div align="center">

  <img src="../../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>Configuring the service</h1>

</div>

This page is for administrators. It explains where the service keeps its settings, what each configuration file controls, and how to edit a file safely. The steps for building and publishing the service are in the [development manual](../../devman/md/PublishToUat.md).

| CONTENTS |
|:---------|
| [Where the settings are kept](#where-the-settings-are-kept) |
| [The configuration files](#the-configuration-files) |
| [Changing a setting](#changing-a-setting) |
| [Folders the service uses](#folders-the-service-uses) |

***

## Where the settings are kept

The service stores its files in a data folder on the server. The default data folder is `C:\Tingen_Data`, but your installation may use a different location. Inside it, each Avatar system has its own folder:

```text
<Data folder>\
└── WebService\
    └── <Avatar system>\
        └── Config\
            ├── TingenWebService.config
            └── OpenIncident.config
```

For example, the test (UAT) system keeps its settings in `WebService\UAT\Config`.

> [!IMPORTANT]
> Each Avatar system has its own settings. If you change a setting for UAT, the live system does not change.

## The configuration files

| File | What it controls |
|:-----|:-----------------|
| `TingenWebService.config` | General settings for the service, such as how much it records in its logs. |
| `OpenIncident.config` | Settings for the [OpenIncident](OpenIncident.md) feature, including the bypass list. |

If a file is missing, the service creates it with default values the next time it needs it. You can then edit the file.

> [!WARNING]
> The service does not rewrite a file that already exists. If a new version of the service adds a setting, the setting won't appear in your file until you add it yourself. Check the [development manual](../../devman/md/src/README.md) class pages for the full list of settings.

## Changing a setting

1. Open the configuration file in a plain text editor, such as Notepad.
2. Change the value, and keep the quotation marks and punctuation exactly as they are. The files use JSON, where a missing comma or quotation mark causes the file to fail to load.
3. Save the file. The service reads it again the next time it needs the setting.
4. Test the feature you changed, and check the [logs](Troubleshooting.md#where-the-logs-are) if something doesn't work.

> [!TIP]
> Keep a copy of the file before you change it. If the change causes a problem, you can put the copy back.

## Folders the service uses

The service keeps the following folders inside each Avatar system's folder. You don't need to create them yourself. The service checks for them once a day and creates any that are missing.

| Folder | What it holds |
|:-------|:--------------|
| `Config` | Configuration files. |
| `SysLog` | System logs, including the daily check log. |
| `Session` | Logs for each request, sorted by user, date, and time. |
| `Blueprint` | Blueprint files used by the service. |
| `Translation` | Translation files used for messages. |
| `Import` and `Export` | Data that the service imports or exports. |

> [!NOTE]
> The service also keeps an `AvatarGeneratedData` folder that is shared between Avatar systems.

<br/>

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [User manual](README.md) ❬ Configuring the service
