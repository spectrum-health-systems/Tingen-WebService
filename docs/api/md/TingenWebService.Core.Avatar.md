[Tingen Web Service](../../../README.md) · [API documentation](README.md)

<p align="center"><img src="../../../.github/logo/ApiDocumentation-256x173.png" alt="Tingen Web Service API documentation" width="256"></p>

# TingenWebService.Core.Avatar

Handles the two inputs Avatar sends to `RunScript`: the option object and the script parameter. The sources are in `src/Core/AvatarData/`.

| Type | Access | Meaning |
| --- | --- | --- |
| [AvatarOptionObject](#avataroptionobject) | internal | Holds the sent, worker, and completed option objects. |
| [AvatarScriptParameter](#avatarscriptparameter) | internal | Validates and dispatches the script parameter. |

## AvatarOptionObject

[Source](../../../src/Core/AvatarData/AvatarOptionObject.cs)

`internal class AvatarOptionObject`

| Member | Meaning |
| --- | --- |
| `OptionObject2015 SentOptionObject` | The option object exactly as Avatar sent it. |
| `OptionObject2015 WorkerOptionObject` | A clone of the sent object. This is the one modified and returned to Avatar. |
| `OptionObject2015 CompleteOptionObject` | Not populated yet (`null`). |
| `static AvatarOptionObject Build(OptionObject2015 sentOptionObject)` | Creates the wrapper, cloning the sent object into `WorkerOptionObject`. |
| `static bool WasSent(OptionObject2015 sentOptionObject)` | `true` if an object was sent. Otherwise writes a Primeval log (`ERROR-MissingScriptParameter`) and returns `false`. |
| `static void ExportOptionObject(OptionObject2015 sentOptionObject, string exportPath, Tracer trc)` | Writes `OptionObject/{yyyyMMdd_HHmmss}.html` and `.json` under `exportPath`. The source is marked *TODO: test*. It does not create the `OptionObject` sub-folder, so the call fails if that folder is missing. |

```csharp
if (AvatarOptionObject.WasSent(sentOptionObject))
{
	var avatarOptionObject = AvatarOptionObject.Build(sentOptionObject);
}
```

## AvatarScriptParameter

[Source](../../../src/Core/AvatarData/AvatarScriptParameter.cs)

`internal class AvatarScriptParameter`

| Member | Meaning |
| --- | --- |
| `string SentScriptParameter` | The script parameter as sent. |
| `static bool WasSent(string sentScriptParameter)` | `false` for a null, empty, or whitespace value. In that case it logs `ERR1020_MissingScriptParameter`. |
| `static void Parse(Sess sess)` | If the parameter starts with `_`, it is a form request: the form ID (`OptionId` of the sent option object, not the script parameter) is translated with [`AvatarForm.GetTranslatedName`](TingenWebService.Core.Utility.md#avatarform) and passed to `SpecificFormRequest`. In both cases it first appends a `PARSE REQUEST` entry to `sess.RunningLog`, and for form requests a `TRANSLATE FORM` entry too. Anything else is a stand-alone request, which is **not implemented yet**. |
| `static void SpecificFormRequest(string formName, Sess sess)` | Dispatches by form name. `OpenIncident` calls [`OpenIncidentRequest.Parse`](TingenWebService.Module.OpenIncident.md#openincidentrequest). Other names do nothing (TODO in the source). |

```csharp
// Script parameter starts with "_" and OptionId is "INCIDENT1", which translates to "OpenIncident".
AvatarScriptParameter.Parse(sess);
```
