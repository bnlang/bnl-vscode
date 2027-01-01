# Contributing to Bnlang for VS Code

Thanks for helping. You need [VS Code](https://code.visualstudio.com/), npm and a `bnl`
compiler (4.0 or newer) on the PATH, or set `bnl.path`.

## Working on it

```
git clone https://github.com/bnlang/bnl-vscode
cd bnl-vscode
npm install
npm run watch
```

Open the folder in VS Code and press **F5**: a second VS Code window starts with the
extension loaded. After a change, reload that window (Ctrl+R).

| Folder or file | What |
|---|---|
| `syntaxes/bnl-language.json` | highlighting |
| `snippets/bnl.code-snippets.json` | snippets |
| `language-configuration.json` | comments, brackets, indentation |
| `src/data.ts` | keywords and library names (English, Bangla, roman typing) |
| `src/extension.ts` | starts the rest: one file in `src/` for each feature |

New keywords or library names go in `src/data.ts` and, for highlighting, in the grammar.
They must match bnl (its `src/compiler/lex/token.bnl` and the library's `@alias` names).

## Making the .vsix

```
npm run compile
npx vsce package        # bnl-vscode-<version>.vsix
code --install-extension bnl-vscode-<version>.vsix
```

For a release: change `version` in `package.json` and add it to `CHANGELOG.md`.
`README.md` is the page shown in the Marketplace: keep it about using the extension.

## Issues and pull requests

For highlighting or suggestion problems, include a short piece of Bnlang that shows it,
and the versions of VS Code, the extension and `bnl`. Follow the
[Code of Conduct](CODE_OF_CONDUCT.md).
