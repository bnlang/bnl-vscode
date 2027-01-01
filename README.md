<p align="center">
  <img src="https://raw.githubusercontent.com/bnlang/.github/master/profile/images/logo.png" alt="Bnlang" width="128">
</p>

<h1 align="center">Bnlang for VS Code</h1>

<p align="center">
  Write <a href="https://bnlang.dev">Bnlang</a> (Bangla Programming Language) in Bangla, English or
  both: errors as you type, formatting, running, testing and debugging.
</p>

---

## Getting started

1. Install the `bnl` compiler, 4.0 or newer ([releases](https://github.com/bnlang/bnl/releases)).
2. Install this extension.
3. Open a `.bnl` file. If `bnl` is not on the PATH, set **`bnl.path`** to where it is.

```bnl
function main() {
    let names = ["মিনা", "Rafi"]
    for name in names {
        লাইনলিখুন("Hello, {name}")
    }
}
```

## Features

### Writing

- **Highlighting** for English and Bangla keywords (`if` / `যদি`, `function` / `ফাংশন`), Bangla
  names and digits (`১২৩`), strings with values in them (`"total {n:.2}"`), raw strings,
  attributes (`@test`, `@পরীক্ষা`) and nested `/* */` comments.
- **Suggestions** for keywords, types and library names in both languages. Type the roman
  spelling to get the Bangla word: `jodi` → `যদি`, `linelikhun` → `লাইনলিখুন`.
  - after `fs.`, `text.`, `time.`, ...: that module's functions
  - after another `.`: the methods of `string`, `List` and `Map`
  - after `import`: the library's modules
- **Hover** on a keyword or library name: its signature and its name in the other language.
- **Snippets**: `main`, `fn`, `if`, `for`, `match`, `struct`, `enum`, `impl`, `test`, `or`,
  ..., and Bangla ones (`যদি` / `jodi`, `প্রতি` / `proti`).
- **Outline**: the file's functions, types and constants in the Outline panel, the
  breadcrumbs and Ctrl+Shift+O.
- **bnl.toml**: suggestions for the sections (`[package]`, `[dependencies]`, `[tools]`,
  `[[native.TARGET]]`), their keys, and dependencies.

### Checking and formatting

- **Errors while typing**: half a second after you stop typing, the program is checked with
  `bnl check` on the text as it is in the editor (unsaved changes included). Errors show
  as red underlines and in the Problems panel, with the compiler's notes and help.
- **Format Document** (Shift+Alt+F) with `bnl fmt`: indentation, spaces and blank lines in the
  standard layout. Comments and your line breaks stay; a file with syntax errors is left as
  it is. Turn on `bnl.formatOnSave` to format on every save.

### Running, testing and debugging

- **Run and Debug buttons** (▷) at the top right of a `.bnl` file, and in the right-click menu.
- **Test buttons**: *Run test* above each `@test` / `@পরীক্ষা` function, and *Run all tests*
  above the first one.
- **Debugging** (F5): breakpoints, stepping, the call stack and variables. On Windows,
  `string`, `List`, `Map`, enums and `T?` show as Bnlang values. Needs a debugger extension:
  **C/C++** (`ms-vscode.cpptools`) on Windows, **CodeLLDB** (`vadimcn.vscode-lldb`) or C/C++
  on Linux and macOS. A `launch.json` entry:

  ```json
  { "type": "bnl", "request": "launch", "name": "Debug", "program": "${file}", "args": [] }
  ```

### Bangla and English

- **Translate File to Bangla / English** (right-click menu or the command palette): the
  keywords, attributes and library names change; your own names, strings and comments stay.

## Settings

| Setting | Default | What it does |
|---|---|---|
| `bnl.path` | `bnl` | the compiler: `bnl` on the PATH, or its full path |
| `bnl.errors` | `typing` | when to show errors: `typing`, `save` (on open and save) or `off` |
| `bnl.formatOnSave` | `false` | format `.bnl` files with `bnl fmt` when they are saved |

## Commands

| Command | |
|---|---|
| Bnlang: Run Bnlang File | `bnl run` in a terminal |
| Bnlang: Debug Bnlang File | build with debug info and start the debugger (F5) |
| Bnlang: Run Tests in File | `bnl test` for the open file |
| Bnlang: Translate File to Bangla | `bnl translate --to bn --write` |
| Bnlang: Translate File to English | `bnl translate --to en --write` |

## Building the extension

```
npm install
npm run compile
npx vsce package        # bnl-vscode-4.0.0.vsix
code --install-extension bnl-vscode-4.0.0.vsix
```

Contributions are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md) and the
[Code of Conduct](CODE_OF_CONDUCT.md).

## License

[MIT](LICENSE). Made by [Mamun](https://github.com/zobayerhossainmamun) and the authors · [bnlang.dev](https://bnlang.dev)
