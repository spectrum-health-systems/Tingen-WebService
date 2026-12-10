<div align="center">

  <h1>Tingen Web Service: Development - Roadmap</h1>

</div>

| CONTENTS |
| [Code](#code) |
| [Features](#features) |

---

- [ ] Cleanup CHANGELOG.md and remaining Release Notes
- [ ] Fix API documentation path in SHFB

TingenWebService.config matches AppSetting.cs except for one missing key:

Missing: ErrorLogHtmlFormat. The class defines it and Build() writes it as false, but the UAT file doesn't have it.
Extra keys: none.
Impact: none today. The deserializer leaves a missing bool at false, which is the same value the source default uses. The file is still incomplete, and it won't be regenerated because Build() only runs when the file doesn't exist.
Fix: add "ErrorLogHtmlFormat": false, after ErrorLogMarkdownFormat.

I'll start by listing the OpenIncident module sources.

Find files matching `*.cs`

Read 
Completed with input: {
  "path": "C:\\IT\\CSB\\Repositories\\SHS\\Tingen-WebService\\src\\Module\\OpenIncident\\OpenIncidentSetting.cs"
}

Read 
Completed with input: {
  "path": "C:\\IT\\CSB\\Repositories\\SHS\\Tingen-WebService\\src\\Module\\OpenIncident\\OpenIncidentRequest.cs"
}

Read 
Completed with input: {
  "path": "C:\\IT\\CSB\\Repositories\\SHS\\Tingen-WebService\\src\\Module\\OpenIncident\\OpenIncidentEvent.cs"
}

The module has three source files: `OpenIncidentSetting` (settings, loader, defaults), `OpenIncidentRequest` (request routing), and an empty `OpenIncidentEvent`. Next I'll create the folder and write the three pages.

Ran terminal command: New-Item -ItemType Directory -Force -Path 'docs\dev\diagrams\TingenWebService\Module\OpenIncident' | Out-Null; Test-Path 'docs\dev\diagrams\TingenWebService\Module\OpenIncident'

Create 

Create 

Create 

The request page's flowchart implies that a disabled module stops processing, which is wrong. The source only traces the mode check. I'll fix the flowchart and confirm whether `OpenIncidentEvent` is referenced anywhere.

Edit 

Search for `OpenIncidentEvent`

The grep shows `OpenIncidentEvent` is referenced only by the project file and a generated XML doc, not by any code, so I'll make the note say that. Then I'll add the Module section to the README.

Edit 

Edit 

Both edits applied. Next I'll re-check that the README links resolve after adding the Module section.

Ran terminal command: $base='docs\dev\diagrams'; Select-String -Path "$base\README.md" -Pattern '\(\./([^)]+)\)' -AllMatches | ForEach-Object { $_.Matches } | ForEach-Object { $p=$_.Groups[1].Value; $full=Join-Path $base ($p -replace '/','\'); if (-not (Test-Path -LiteralPath $full)) { "MISSING $p" } }; "check done"



**Task completed:**

Finished the requested documentation and the config check.

**UAT config check (report only, no files changed):** `TingenWebService.config` is missing `ErrorLogHtmlFormat`, which the source in `src/Core/AppSetting.cs` expects. `OpenIncident.config` has all 17 properties, but `"Mode": null` is set. `OpenIncidentSetting.Build()` also leaves `Mode` unset.

**Diagrams created under `docs/dev/diagrams/TingenWebService/`:**
- `TingenWebService.asmx.cs.md`
- `Core/AppSetting.cs.md`, `Core/RuntimeSetting.cs.md`
- `Core/AvatarData/` (2 pages). The source namespace is `TingenWebService.Core.Avatar`, but the folder name you asked for was used.
- `Core/Framework/` (2 pages)
- `Core/Logger/` (3 pages)
- `Core/Session/` (2 pages)
- `Core/Trove/` (7 pages)
- `Core/Utility/` (2 pages)
- `Module/OpenIncident/` (3 pages: `OpenIncidentSetting`, `OpenIncidentRequest`, `OpenIncidentEvent`)

**README (`docs/dev/diagrams/README.md`):** Now an overview Mermaid flowchart with clickable nodes linking to the asmx, runtime, and app pages, plus indexed sections for every namespace and for `Module/OpenIncident`. All relative links resolve.

**Notes:**
- Rendering was not confirmed. The Mermaid validator timed out and the preview returned no visible output, so please open the pages in a Markdown preview to check them.
- `OpenIncidentRequest.Parse` only traces the `Mode` value and does not stop when the module is disabled. This is recorded as observed behavior, not a confirmed defect.
- `OpenIncidentEvent` is an empty class and is not called from any code. The only references are the project file and a generated XML doc.
- No source files under `src/` were changed, and the protected projects were not touched.











## Code

- [ ] Add error handling to where needed (e.g., "try...catch")
- [ ] Review web.config and remove unnecessary settings
- [ ] As many internals/private methods as possible
- [ ] Fix "Value cannot be null" error when starting fresh
- [ ] SQL query user name/password changes
- [ ] Preprocessor directives?
- [ ] Cleanup `.csproj` file to remove unnecessary references and files.
- [ ] Re-org web.config setting order (use the table in Configuration.md)
- [ ] Have one Netsmart Query web service, instead of two (one for UAT, one for LIVE).

## Features

- [ ] Implement level 2/3 unit tests
- [ ] Open Incident report functionality complete
  - [ ] Open Incident report thing - Pt name, involved, etc.
- [ ] Logging
  - [ ] Better logging functionality in regards to preset messages
  - [ ] Better time formatting for log files

## Framework

- [ ] Move the debug stuff from .development\Debug\

### Testing

- [ ] Testing functionality complete
- [ ] Verify error message codes match
- [ ] Test upper/lowercase script parameter parse
- [ ] Verify `throw` works in StartApp()
- [ ] Check AvatarOptioObject.Export() to see if the example looks right
- [ ] Verify that text session logs are created, then disable. (?)

## Documentation

### Development documentation

- [ ] Note about how Primeval logs only use the `returned[1]` value.
- [ ] How to reset everything using the daily file
- [ ] How to comment/uncomment primeval logs in source code files
- [ ] Trace log levels
    ```text
    0 - No trace logs
    1 - Method entry
    2 - Method exit
    3 - Block entry
    4 - Block sub-entry
    5 - Block exit
    6 - Special case
    7 - Not used
    8 - Not used
    9 - Debugging (all trace logs)
    ```

### Project documentation

### Source code documentation

- [ ] XML documentation
  - [ ] Review XML documentation and modify/remove `<example>` blocks as needed.
  - [ ] Add links to Class documentation/Appendix in the XML documentation where relevant.

### Testing documentation

- [ ] Setup tests for TingenWebService.asmx.CriticalErrorOccurred() to make sure it's catching everything/functioning correctly.

## Other

### GitHub

- [ ] Is there a way to ignore non-API documentation with Github pages?
