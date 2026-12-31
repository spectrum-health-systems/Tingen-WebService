❰ [Tingen Web Service](../../../../README.md) ❬ [Documentation](../../../README.md) ❬ [Development resources](../../../dev/README.md) ❬ [Development manual](../README.md) ❬ [Testing](./README.md) ❬ Other tests

# Other tests

The repository has tests beyond the `TingenWebService.Tests` unit tests. This page lists them and explains how they are used.

## ScriptLink Standard tests

The ScriptLink Standard library has its own MSTest project, with about 58 test files:

| Folder | Files | Covers |
|--------|-------|--------|
| `HelpersTests/` | 49 | Field, form, row, and option object helpers, and transform and validation methods such as `TransformToJson`, `TransformToXml`, and `IsValidUrl`. |
| `ObjectsTests/` | 9 | The ScriptLink object model, such as `FormObject`, `FieldObject`, `RowObject`, `OptionObject`, and the `FieldAction` and `RowAction` types. |

The project is at `src/Dependencies/ScriptLinkStandard/ScriptLinkStandard.Tests/`.

> [!WARNING]
> The ScriptLink Standard projects are protected and read-only. Do not create, edit, move, or delete anything in `src/Dependencies/ScriptLinkStandard/`, including its tests. You can run the tests to check behavior, but do not change them here.

These tests are not part of the Tingen Web Service test run. They are not in the `TingenWebService.Tests` results log.

## Manual post-release checklists

The manual checklists live in [docs/dev/testing/](../../../dev/testing/README.md). They are run by hand in UAT after a release. They are not automated.

| Checklist | Status and use |
|-----------|----------------|
| `_TESTING.md` | Index only. It has the **Error Codes** and **Testing Procedures** headings with no content yet. |
| `_Testing-Initialization.md` | Post-release check. It deletes `Tingen_Data\WebService\UAT\*`, starts the service, and verifies the folders and files it creates. |
| `_Testing-01.md` | Post-release check of folder and file creation, session behavior, and SysLog behavior. |
| `_Testing-02.md`, `_Testing-03.md` | Not yet reviewed for this page. Verify their content before use. |
| `_Testing-open-incident-form.md` | Open Incident form checks. It has known gaps. See [OpenIncidentAvatarTests.md](./OpenIncidentAvatarTests.md) for the verified version. |
| `_Testing-avatar-web-service-testing-form.md` | Avatar form that triggers ScriptLink events for the web service tests |

> [!NOTE]
> The checklists under `docs/dev/testing/` still have their original file names. Keep them in place until you move them, and update this table when you do.

***

❰ [Tingen Web Service](../../../../README.md) ❬ [Documentation](../../../README.md) ❬ [Development resources](../../../dev/README.md) ❬ [Development manual](../README.md) ❬ [Testing](./README.md) ❬ Other tests
