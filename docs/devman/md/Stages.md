❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../../dev/README.md) ❬ [Development manual](README.md) ❬ Development stages

<div align="center">

  <img src="../../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>Development stages</h1>

</div>

| CONTENTS |
|:---------|
| [Preparation](#preparation) |
| [Coding/Testing](#codingtesting) |
| [Release](#release) |
| [Planning](#planning) |
| [A word about documentation](#a-word-about-documentation) |

***

<div align="center">

A Nice Looking Chart
```mermaid
flowchart LR
    %% Components
    R25.1@{shape: rounded, label: "R25.1"}
    R25.3@{shape: rounded, label: "R25.3"}

    %% Subgraphs
    subgraph DevelopmentStages ["R25.2"]
        direction LR
        %% Components
        Preparation@{shape: rounded, label: "Preparation"}
        Release@{shape: rounded, label: "Release"}
        Planning@{shape: rounded, label: "Planning"}
        %% Layout
        Preparation:::R3_ --> CodeTestingStages:::E1_
        CodeTestingStages:::E1_ --Testing\nSuccessful --> Release:::P3_
        CodeTestingStages:::E1_ --> Planning:::R3_
        subgraph CodeTestingStages [" "]
            direction LR
            %% Components
            Coding@{shape: rounded, label: "Coding"}
            Testing@{shape: rounded, label: "Testing"}
            %% Layout
            Testing:::G7_ --> Coding:::U7_
            Coding:::U7_ --> Testing:::G7_
        end

    end

    %% Layout
    R25.1:::B0_ --> DevelopmentStages --> R25.3:::B0_
    %% Styles
    classDef Hidden display: none;
    classDef B0_ stroke:#FFFFFF,stroke-width:3px,fill:#000000,color:#FFFFFF
    classDef E1_ stroke:#fdf2e9,stroke-width:2px,fill:#f8c471,color:#784212  
    classDef G7_ stroke:#145a32,stroke-width:3px,fill:#52be80,color:#e9f7ef
    classDef P3_ stroke:#f5eef8,stroke-width:3px,fill:#884ea0,color:#f5eef8
    classDef R3_ stroke:#f9ebea,stroke-width:3px,fill:#A93226,color:#f9ebea
    classDef U7_ stroke:#154360,stroke-width:3px,fill:#5499c7,color:#eaf2f8
    linkStyle 3 stroke:#000000,stroke-width:1px,color:red;
    linkStyle 4 stroke:#000000,stroke-width:1px,color:red;
```

</div>

## Preparation

There are a few things we need to do before starting on a new release.

For these examples, imagine that the current release is `R27.1` and we are preparing for the next release, `R27.2`.

### 1. Archive the current release

Create a new repository branch for the current release (e.g., `R27.1`).

### 2. Update the `ProjectInfo.cs` file

Update this line in `src/ProjectInfo.cs` to reflect the new release version (e.g., `R27.2`):

```csharp
// R27.2.0.0-development
```

### 3. Update the `AssemblyInfo.cs` file

Update these lines in `src/Properties/AssemblyInfo.cs` to reflect the new release version (e.g., `R27.2`):

```csharp
[assembly: AssemblyVersion("27.2.0.0")]
[assembly: AssemblyFileVersion("27.2.0.0")]
```

### 4. Update the `Build` setting

**Right-click** the `TingenWebService` project in the Solution Explorer, select **Properties**, and open the **Settings** tab.

Modify the `Build` value to reflect the current date in `YYMMDD` format (e.g., `270129`). This updates `src/Properties/Settings.settings` and `src/Properties/Settings.Designer.cs`.

Then make sure the `Build` value in `src/Web.config` is the same. The value in `Web.config` is the one the service uses when it runs, so it must match.

### 5. Update repository files

> [!IMPORTANT]
> The following documentation is considered to be "living documentation", and therefore does not display the current release version. These files do not need to be updated:
>
> * User manual
> * Development manual
> * API documentation
> * Development documentation

Throughout the repository, there will be various files that display the current release version. These files need to be updated to reflect the new release version (e.g., `R27.2`).

This is what the badge in the `README.md` file looks like, and should be changed to:

```markdown
![RELEASE](https://img.shields.io/badge/release-27.2-teal)
```

> [!NOTE]
> This *should* update all the necessary files, but it is a good idea to do a quick search through the repository to make sure that all instances of the previous release version have been updated.

### 6. Setup CHANGELOG.md and release notes

Add a new entry to `docs/CHANGELOG.md`, and create a new release notes file (e.g., `docs/rn/rn27.2.md`) in the `docs/rn` folder.

<br/>

***

## Coding/Testing

<div align="center">

```mermaid
flowchart LR
  %% Components
  Coding@{shape: rounded, label: "Coding"}
  DeployToUat@{shape: rounded, label: "Publish To UAT"}
  Testing@{shape: rounded, label: "Testing"}
  %% Layout
  Coding:::U3_ --> DeployToUat:::E3_ --> Testing:::U3_ --> Coding:::U3_
  %% Styles
  classDef Hidden display: none;
  classDef E3_ stroke:#fdf2e9,stroke-width:3px,fill:#ca6f1e,color:#fdf2e9
  classDef G3_ stroke:#e9f7ef,stroke-width:3px,fill:#1d8348,color:#e9f7ef
  classDef U3_ stroke:#eaf2f8,stroke-width:3px,fill:#2471a3,color:#eaf2f8
```

</div>

The **Coding** and **Testing** stages smooshed together because they are closely intertwined and often happen in parallel.

For example, when implementing new functionality, testing is done in parallel to ensure the new code works as expected.

Similarly, when fixing bugs, testing is done in parallel to verify that the bug is fixed and that no new issues are introduced.

This stage is where the following takes place:

* Implementing new functionality
* Updating existing functionality
* Fixing issues
* Refactors
* Testing all of the above
* Updating documentation

To [test](testing/README.md), you'll need to [publish](PublishToUat.md) the current version of the Tingen Web Service to your UAT environment.

<br/>

***

## Release

New versions of the Tingen Web Service are called **Releases**, and follow this pattern:

<div align="center">

```mermaid
flowchart LR
    %% Components
    R26.1@{shape: rounded, label: "R26.1"}
    R26.2@{shape: rounded, label: "R26.2"}
    R26.3@{shape: rounded, label: "R26.3"}
    %% Layout
    R26.1:::U2_ --> R26.2:::U2_ --> R26.3:::U2_ -.-> HiddenA:::Hidden
    %% Styles
    classDef Hidden display: none;
    classDef U2_ stroke:#eaf2f8,stroke-width:2px,fill:#5499c7,color:#eaf2f8
```

</div>

### Versioning

A release is named `RYY.M` (e.g., `R27.1`), and its assembly version uses the format `YY.M.0.0` (e.g., `27.1.0.0`).

* `YY` = The year of the release (e.g., `27`)
* `M` = The release number for that year (e.g., `1`, `2`, `3`...)
* The last two numbers of the assembly version are `0`.

A comment in `src/ProjectInfo.cs` also records the stage of the release (e.g., `// R27.1.0.0-development`).

Each build also has a build number in `YYMMDD` format (e.g., `261231`). The service reports the version and build number together, for example `27.1.0.0 (b261231)`.

In general, releases are made available the last weekday of the release month.

<br/>

***

## Planning

The planning stage is where we determine the scope of the next release. This includes:

* What new functionality will be implemented
* What existing functionality will be updated
* What issues need to be fixed

<br/>

***

## A word about documentation

Documentation is created/updated in parallel with coding.

* **XML documentation**  
XML comments are written in the code as it is written, following the [development guidelines](Guidelines.md#coding-standards).

* **User manual**  
The Markdown pages in `docs/man/md/` are updated first, and the HTML pages in `docs/man/html/` are generated from them.

* **Development manual**  
The Markdown pages in `docs/devman/md/` are updated first, and the HTML pages in `docs/devman/html/` are generated from them.

* **API documentation**  
The Markdown pages in `docs/api/md/` are updated first, and the HTML pages in `docs/api/html/` are generated from them.

* **Development/miscellaneous documentation**  
More information soon.

See the [documentation guidelines](Guidelines.md#documentation) for the workflow and the build command.

<br/>

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../../dev/README.md) ❬ [Development manual](README.md) ❬ Development stages