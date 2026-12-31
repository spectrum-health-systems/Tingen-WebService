❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../../dev/README.md) ❬ [Development manual](README.md) ❬ Development guidelines

<div align="center">

  <img src="../../../.github/logo/Tingen-WebService-256x173.png" alt="Tingen Web Service">

  <h1>Development guidelines</h1>

</div>

| CONTENTS |
|:---------|
| [Coding Standards](#coding-standards) |
| [Documentation](#documentation) |

## Coding Standards

* [XML Documentation](https://github.com/APrettyCoolProgram/APrettyCoolProgram/blob/main/profile/DocProj/Documentation/XmlDocumentation-CSharp.md)

## Documentation

There are three sets of documentation, each published as Markdown and as HTML. The Markdown is the **single source of truth**, and the HTML is generated from it.

| Documentation | Markdown (edit this) | HTML (generated) | Build command |
|:--------------|:---------------------|:-----------------|:--------------|
| User manual | `docs/man/md/` | `docs/man/html/` | `node .github/scripts/Build-DocsHtml.js man` |
| Development manual | `docs/devman/md/` | `docs/devman/html/` | `node .github/scripts/Build-DocsHtml.js devman` |
| API documentation | `docs/api/md/` | `docs/api/html/` | `node .github/scripts/Build-DocsHtml.js api` |

To update the documentation:

1. Edit the Markdown pages first.
2. Run `node .github/scripts/Build-DocsHtml.js` from the repository root to rebuild all of the HTML. Add `man`, `devman`, or `api` to rebuild only one set.
3. Fix any broken links or anchors the build reports.
4. Commit the Markdown and the generated HTML together.

> [!WARNING]
> Never edit the HTML pages by hand. They are replaced every time the HTML is built.

The HTML pages are published with GitHub Pages from the `docs/` folder, and `docs/index.html` links to the user manual, the development manual, and the API documentation.

> [!NOTE]
> The HTML build only needs [Node.js](https://nodejs.org/). Mermaid diagrams are drawn in the browser, so the HTML pages need an internet connection to show them.

<br/>

***

❰ [Tingen Web Service](../../../README.md) ❬ [Documentation](../../README.md) ❬ [Development resources](../../dev/README.md) ❬ [Development manual](README.md) ❬ Development guidelines
