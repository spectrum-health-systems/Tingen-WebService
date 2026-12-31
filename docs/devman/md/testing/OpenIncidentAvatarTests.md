❰ [Tingen Web Service](../../../../README.md) ❬ [Documentation](../../../README.md) ❬ [Development resources](../../../dev/README.md) ❬ [Development manual](../README.md) ❬ [Testing](./README.md) ❬ Open Incident Avatar tests

# Open Incident Avatar tests

These manual tests check the Open Incident module through Avatar in a UAT environment. Unit tests cannot cover this module because it depends on Avatar requests and the `OpenIncident.config` file.

> [!IMPORTANT]
> Run these tests only in UAT. Do not run them in production.

## What the code does today

Read this section before you run the tests. The legacy checklist describes behavior that the current code does not perform.

| Behavior | Status | Source |
|----------|--------|--------|
| The form request is routed to the module when the script parameter starts with `_` and the name is `OpenIncident`. | Implemented | [AvatarScriptParameter.cs](../../../../src/Core/AvatarData/AvatarScriptParameter.cs) `SpecificFormRequest` |
| `OpenIncidentRequest.Parse` loads `OpenIncident.config` from the config root. | Implemented | [OpenIncidentRequest.cs](../../../../src/Module/OpenIncident/OpenIncidentRequest.cs) `Parse` |
| If the config file is missing, `OpenIncidentSetting.Load` writes one with default values. | Implemented | [OpenIncidentSetting.cs](../../../../src/Module/OpenIncident/OpenIncidentSetting.cs) `Load` and `Build` |
| A user on `BypassList` skips the module. A line is added to the running log, and processing stops. The match ignores case. | Implemented | `BypassUser` in `OpenIncidentRequest.cs` |
| `Mode` is read and traced, but it does not stop the module. `enabled` and `disabled` behave the same in code. | Implemented (see note) | `ModuleEnabled` in `OpenIncidentRequest.cs` |
| Author checks (`NotOriginalAuthorOpenMsg`, `NotOriginalAuthorSubmitMsg`), role checks (`AuthorizedUserRoles`, `NotMemberOfAuthorizedUserRoleMsg`), and program checks (`InvalidProgramOfIncidentMsg`) | **Not implemented.** The settings are defined, but no code reads them. | Only `OpenIncidentSetting.cs` and the generated XML doc reference them. |
| Unknown user description message (`UnknownUserDescriptionMsg`) | **Not implemented.** Same as above. | Same as above |

> [!WARNING]
> The legacy Open Incident checklist in `docs/dev/testing/_Testing-open-incident-form.md` expects the Mode setting and author checks to change what users see. The current code does not do this. Treat those checklist items as **not yet testable** until the behavior is built. Do not mark them as passed.

> [!NOTE]
> The `Mode` value is only traced. Set it to `enabled` or `disabled` as the configuration calls for, but do not expect the form to change because of it.

## Prerequisites

| Item | Details | Verified |
|------|---------|----------|
| UAT Avatar environment | Access to Avatar UAT with ScriptLink and the Tingen Web Service deployed | Assumed. Confirm before the test. |
| Two Avatar users | `TESTWSVCA` (role `SuperUsers`) and `TESTWSVCB` (role `NXOPNURSE`) | From legacy checklist. Not verified in source. |
| Translation table entry | Add each test user to `USERID_UserDescription_Active.translation` | From legacy checklist. The source reads `UseLocalTranslations` in `OpenIncidentSetting`. Confirm the table location before the test. |
| Config file | `Tingen_Data\WebService\UAT\Config\OpenIncident.config` | Yes, `Load` reads it from `ConfigRoot` |
| Web service test form | The Avatar form that sends the `_OpenIncident` script parameter | From legacy checklist. See [_Testing-avatar-web-service-testing-form.md](../../../dev/testing/_Testing-avatar-web-service-testing-form.md). |

## Configuration reference

The default values written by `Build` are:

| Field | Default |
|-------|---------|
| `UseLocalTranslations` | `true` |
| `BriefIncidentDescriptionFieldId` | `2` |
| `ProgramOfIncidentFieldId` | `20` |
| `PersonCompletingIncidentFormFieldId` | `32` |
| `BypassList` | Not set by default. Add Avatar usernames here. |
| `Mode` | Not set by default. Set it to `enabled` or `disabled`. |

## Test cases

Each case says what to do and what result to expect. The **Expected** column is based on the code, unless the status says otherwise.

### 1. Config file is created when missing

1. Make sure no Open Incident request is running. The config file is read on each request.
2. Rename or delete `Tingen_Data\WebService\UAT\Config\OpenIncident.config`.
3. Open an Open Incident form in Avatar with the web service test form.
4. **Expected:** The file is recreated with the default values above. The request does not fail.

### 2. Bypass list skips the module

1. Set `BypassList` to include `TESTWSVCB`, then save the file.
2. Sign in as `TESTWSVCB` and open an Open Incident form.
3. **Expected:** The running log contains `Bypass user TESTWSVCB detected. OpenIncident module will not be processed.` `Parse` returns without running any more module code.
4. Remove `TESTWSVCB` from the list and repeat.
5. **Expected:** The bypass line does not appear.

> [!NOTE]
> Where the running log is written for a request is not verified in source. Check the session folder under `Tingen_Data\WebService\UAT\Session\` for the line.

### 3. Case-insensitive bypass match

1. Set `BypassList` to `testwsvcb` (lowercase).
2. Sign in as `TESTWSVCB` and open an Open Incident form.
3. **Expected:** The bypass line appears, as in test 2.

### 4. Mode has no effect on the request

1. Set `Mode` to `disabled`, then open an Open Incident form as `TESTWSVCA`.
2. Set `Mode` to `enabled`, then open the same form.
3. **Expected:** Both requests process the same way. Only the trace log differs.

### 5. Author, role, and program checks

Do not run these until the behavior is implemented. The messages are defined in `OpenIncident.config`, but no code reads them yet.

| Scenario | Expected once implemented |
|----------|---------------------------|
| A non-author opens an incident created by another user | Information message: `NotOriginalAuthorOpenMsg` |
| A non-author submits an incident | Hard stop: `NotOriginalAuthorSubmitMsg` |
| A user without an authorized role opens an incident | `NotMemberOfAuthorizedUserRoleMsg` |
| Program of Incident is invalid | `InvalidProgramOfIncidentMsg` |
| User description not in the translation table | `UnknownUserDescriptionMsg` |

## Record the results

For each case, record the date, the tester, the Avatar user, the `OpenIncident.config` values, and the outcome (pass, fail, or not testable). Keep the session folder paths for any failed case.

***

❰ [Tingen Web Service](../../../../README.md) ❬ [Documentation](../../../README.md) ❬ [Development resources](../../../dev/README.md) ❬ [Development manual](../README.md) ❬ [Testing](./README.md) ❬ Open Incident Avatar tests
