[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService.Core.Utility

Small helpers used by the request pipeline.

| Type | Access | Meaning |
| --- | --- | --- |
| [AvatarForm](#avatarform) | public | Translates an Avatar form ID into a form name. |
| [TimeDuration](#timeduration) | internal | Calculates the length of a session. |

## AvatarForm

[Source](../../../src/Core/Utility/AvatarForm.cs)

`public class AvatarForm`

The class is public, but its only method is `internal`.

| Member | Meaning |
| --- | --- |
| `static string GetTranslatedName(string translationPath, string formId, Tracer trc)` | Reads `FormIdToName.translation` in `translationPath` and returns the form name for `formId`. If anything fails (missing file, unknown form ID), it writes a Primeval log (`ERR1000-FailedToTranslateFormId`) and returns an empty string. It never throws. |

See the [known gap](TingenWebService.Core.Trove.md#translation) about how the translation file is read.

```csharp
var formName = AvatarForm.GetTranslatedName(frameworkSetting.TranslationRoot, "INCIDENT1", sess.Trc);
// "OpenIncident"
```

## TimeDuration

[Source](../../../src/Core/Utility/TimeDuration.cs)

`internal class TimeDuration`

| Member | Meaning |
| --- | --- |
| `static string GetDuration(string start, string startMs, string end, string endMs)` | Returns the duration as `hh:mm:ss.fffffff`. `start` and `end` use `HHmmss`; `startMs` and `endMs` use `fffffff`. |

**Exceptions:** `FormatException` if a value is not in the expected format.

```csharp
var duration = TimeDuration.GetDuration("101500", "0000000", "101502", "0500000");
```
