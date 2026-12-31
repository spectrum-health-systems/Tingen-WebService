❰ [Tingen Web Service](../../../../README.md) ❬ [Documentation](../../../README.md) ❬ [Development resources](../../../dev/README.md) ❬ [Development manual](../README.md) ❬ [Testing](./README.md) ❬ Unit tests

# Unit tests

The unit tests live in the [TingenWebService.Tests](../../../../src/TingenWebService.Tests/TingenWebService.Tests.csproj) project. They use MSTest and cover the helper classes, the Avatar data objects, and the Du utilities. The tests are not end-to-end tests, so they do not call Avatar or the ScriptLink pipeline.

## Test project

| Setting | Value |
|---------|-------|
| Project | `src/TingenWebService.Tests/TingenWebService.Tests.csproj` |
| Target framework | `net48` |
| Language version | `7.3` |
| Test framework | MSTest 3.8.3 (`MSTest.TestFramework`, `MSTest.TestAdapter`) |
| Test SDK | `Microsoft.NET.Test.Sdk` 17.12.0 |
| Reference | `src/TingenWebService.csproj` |

The test project is in `src/TingenWebService.slnx`, so it loads with the service solution.

> [!IMPORTANT]
> The service is a classic .NET Framework 4.8 project. `dotnet build` and `dotnet test` cannot load it. Run the tests with Visual Studio Test Explorer, or with MSBuild and a restore step.

## Run the tests

1. Open `src/TingenWebService.slnx` in Visual Studio.
2. Open **Test Explorer** (**Test** > **Test Explorer**).
3. Select **Run All**, or select a test class or test and select **Run**.

To run from the command line, build the solution with MSBuild and restore packages first. Use the MSBuild that ships with your Visual Studio installation.

> [!NOTE]
> The `TestLogs` folder is created during the run. Do not add the results to source control. The `src/AppData/TestLogs/` folder is already listed in `.gitignore`.

## What to expect

A passing run shows every test in Test Explorer with a green check mark. The tests use temporary folders under `Path.GetTempPath()` and clean them up after each run, so no changes persist on the machine.

Each run also writes a results log:

| Item | Value |
|------|-------|
| Location | `src/AppData/TestLogs/YYMMDD-HHMMSS/results.log` |
| Root folder | Set by the `TestLogsRoot` assembly metadata in the test project |
| One line per test | Outcome, `ClassName.TestName`, and duration in milliseconds |
| Summary | Total, Passed, Failed, Other, and Duration |

Logging never fails a run. If the log cannot be written, the tests still report their own results.

> [!TIP]
> Open the newest `results.log` when a test fails in a CI or shared-machine run. It records the outcome and duration for every test in that run.

## Test classes

The table lists each class and what it checks. Test method names are in the source file.

| Class | File | What it checks |
|-------|------|----------------|
| `TingenWebServiceTests` | [TingenWebServiceTests.cs](../../../../src/TingenWebService.Tests/TingenWebServiceTests.cs) | `GetVersion` returns the `VERSION` prefix and the assembly version. `GetVersion` and `RunScript` are exposed as web methods. |
| `AvatarOptionObjectTests` | [Core/Avatar/AvatarOptionObjectTests.cs](../../../../src/TingenWebService.Tests/Core/Avatar/AvatarOptionObjectTests.cs) | `WasSent` is true when an option object is sent. `Build` keeps the sent reference, creates a worker copy that matches it, and leaves `CompleteOptionObject` null. |
| `AvatarScriptParameterTests` | [Core/Avatar/AvatarScriptParameterTests.cs](../../../../src/TingenWebService.Tests/Core/Avatar/AvatarScriptParameterTests.cs) | `WasSent` is true for script parameters such as `_OpenIncident`, `catchoptionobject`, and a value with surrounding spaces. |
| `LogUtilityTests` | [Core/Logger/LogUtilityTests.cs](../../../../src/TingenWebService.Tests/Core/Logger/LogUtilityTests.cs) | `GetClassName` handles Windows paths, forward-slash paths, and bare names. `WriteLocal` creates missing folders and overwrites content. `AppendLocal` appends to existing content. |
| `RunningLogTests` | [Core/Trove/RunningLogTests.cs](../../../../src/TingenWebService.Tests/Core/Trove/RunningLogTests.cs) | `ParseRequest` writes the header and request. `TranslateFormId` writes the header, form ID, and form name. |
| `TimeDurationTests` | [Core/Utility/TimeDurationTests.cs](../../../../src/TingenWebService.Tests/Core/Utility/TimeDurationTests.cs) | `GetDuration` returns elapsed time and milliseconds. Equal start and end give zero. An invalid time throws `FormatException`. |
| `DuDirectoryTests` | [Du/DuDirectoryTests.cs](../../../../src/TingenWebService.Tests/Du/DuDirectoryTests.cs) | `ForceExist` creates a missing directory, including missing parents, and keeps existing files. |
| `DuJsonTests` | [Du/DuJsonTests.cs](../../../../src/TingenWebService.Tests/Du/DuJsonTests.cs) | Export and import round-trip an object. Pretty and single-line output are written as expected. Importing a missing file throws `FileNotFoundException`. |

## Coverage gaps

These areas have no unit tests. Test them manually or add tests when you change them.

| Area | Why it is not covered |
|------|-----------------------|
| `AvatarOptionObject.WasSent` when nothing was sent | The branch writes to a fixed `C:\Tingen_Data\Development\PrimevalLog` folder. |
| `RunScript` pipeline | It needs a live Avatar request and ScriptLink data. |
| `OpenIncidentRequest`, `OpenIncidentSetting` | No tests. Use the [Open Incident Avatar tests](./OpenIncidentAvatarTests.md). |
| `Catalog`, `Blueprint`, `Redprint`, `Translation`, `ErrorMessage`, `SysMsg` | No tests. |
| `Sess`, `SessUtility`, `Tracer`, `ModuleSetting` | No tests. |
| `AppSetting`, `RuntimeSetting`, `FrameworkSetting`, `FrameworkUtility` | No tests. |
| `LogEvent`, `AvatarForm`, `DuFile` | No tests. |

## Add or change tests

- Put new tests in `src/TingenWebService.Tests/` and mirror the folder of the class under test.
- Inherit from `TestBase` so each test is timed and logged.
- Use temporary folders with a `TestInitialize`/`TestCleanup` pair, as in `LogUtilityTests`.
- Do not use C# 8 or later syntax. The project language version is 7.3.
- Update the table above when you add, rename, or remove a test class.

***

❰ [Tingen Web Service](../../../../README.md) ❬ [Documentation](../../../README.md) ❬ [Development resources](../../../dev/README.md) ❬ [Development manual](../README.md) ❬ [Testing](./README.md) ❬ Unit tests
