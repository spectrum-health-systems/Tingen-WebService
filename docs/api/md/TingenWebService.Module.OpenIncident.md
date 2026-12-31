[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService.Module.OpenIncident

The OpenIncident module. It is reached when Avatar sends a script parameter whose form ID translates to `OpenIncident`.

| Type | Access | Meaning |
| --- | --- | --- |
| [OpenIncidentEvent](#openincidentevent) | public | Placeholder for module events. |
| [OpenIncidentRequest](#openincidentrequest) | internal | Handles an OpenIncident request. |
| [OpenIncidentSetting](#openincidentsetting) | public | Module configuration. |

## OpenIncidentEvent

[Source](../../../src/Module/OpenIncident/OpenIncidentEvent.cs)

`public class OpenIncidentEvent`

Represents the OpenIncident module events. It currently has no members.

## OpenIncidentRequest

[Source](../../../src/Module/OpenIncident/OpenIncidentRequest.cs)

`internal class OpenIncidentRequest`

| Member | Meaning |
| --- | --- |
| `static void Parse(Sess sess)` | Loads `{ConfigRoot}\OpenIncident.config`, checks the module mode, and skips processing for users on the bypass list. |

`Parse` currently only does the following:

1. Loads the configuration with [`OpenIncidentSetting.Load`](#openincidentsetting).
2. Checks whether `Mode` is `enabled` (case-insensitive). The result only writes a trace entry; it does not stop processing.
3. If the Avatar user is on `BypassList` (case-insensitive), appends a note to `sess.RunningLog` and returns.

No further module logic is implemented yet. The private helpers `ModuleEnabled`, `BypassUser`, and `GetBypassList` support these steps; a missing bypass list is treated as empty.

```csharp
OpenIncidentRequest.Parse(sess);
```

## OpenIncidentSetting

[Source](../../../src/Module/OpenIncident/OpenIncidentSetting.cs)

`public class OpenIncidentSetting`

Stored as JSON in `{ConfigRoot}\OpenIncident.config`. If the file is missing, it is created with the defaults below. Fields without a default are left unset (`null`) in the generated file.

| Member | Meaning | Default |
| --- | --- | --- |
| `string Mode` | `enabled` or `disabled`. | unset |
| `bool UseLocalTranslations` | Whether local translations are used. | `true` |
| `List<string> BypassList` | Avatar user names (for example `JSMITH`) that bypass the module, so the Open Incident form behaves normally. | unset |
| `List<string> AuthorizedUserRoles` | Avatar user roles (for example `NXOPNURSE`) whose members can view incidents even if they are not the author. | unset |
| `string BriefIncidentDescriptionFieldId` | Field ID for the Brief Incident Description. Purpose marked *TBD* in the source. | `"2"` |
| `string ProgramOfIncidentFieldId` | Field ID for the Program of Incident. Purpose marked *TBD*. | `"20"` |
| `string PersonCompletingIncidentFormFieldId` | Field ID for the Person Completing the Incident Form. Purpose marked *TBD*. | `"32"` |
| `string NotMemberOfAuthorizedUserRoleMsg` | Message shown when the user is not in an authorized role. | `You are not authorized to view this incident.` |
| `int NotMemberOfAuthorizedUserRoleErrCode` | Error code for the same case. | `1` |
| `string NotOriginalAuthorOpenMsg` | Message shown when a non-author opens an incident. | `Since you are not the original author of this incident, you will only be able to view it and will not be able to submit modifications.` |
| `int NotOriginalAuthorOpenErrCode` | Error code for the same case. | `3` |
| `string NotOriginalAuthorSubmitMsg` | Message shown when a non-author tries to submit. | `Since you are not the original author of this incident, you cannot submit modifications to this incident.` |
| `int NotOriginalAuthorSubmitErrCode` | Error code for the same case. | `1` |
| `string InvalidProgramOfIncidentMsg` | Message shown when the program of incident is invalid. | `The Program of Incident specified is not valid. Please correct it before submitting the incident.` |
| `int InvalidProgramOfIncidentErrCode` | Error code for the same case. | `1` |
| `string UnknownUserDescriptionMsg` | Message shown when the user is missing from the translation table. | `Your username was not found in the translation table. Please contact the IT Service Desk and give them this code: WSVC4274` |
| `int UnknownUserDescriptionErrCode` | Error code for the same case. | `1` |
| `static OpenIncidentSetting Load(string configPath, Tracer trc)` | Internal. Creates the default file if missing, then imports it with [`DuJson.ImportFile`](TingenWebService.Du.md#dujson). | |

Because `Mode` has no default, a newly generated config has `"Mode": null`, which `OpenIncidentRequest` treats as not enabled.

```csharp
var configPath = Path.Combine(sess.FrameworkSetting.ConfigRoot, "OpenIncident.config");
var setting = OpenIncidentSetting.Load(configPath, sess.Trc);
```
