/**
 * @file src/toml.ts
 * Suggestions in bnl.toml: the sections, the keys of `[package]` and of `[[native.TARGET]]`,
 * and the two forms of a dependency or a tool (a git repository with a version, or a folder).
 */

import * as vscode from "vscode";

const PACKAGE_KEYS: [string, string][] = [
    ["name", "the package's name: how others import it"],
    ["version", "its version, such as 0.1.0 (a git tag v0.1.0 marks a release)"],
    ["description", "what it is (also shown in a Windows program's details)"],
    ["product", "a Windows program's product name"],
    ["company", "a Windows program's company"],
    ["copyright", "a Windows program's copyright line"],
    ["icon", "a Windows program's icon (.ico), next to bnl.toml"],
];

// The keys of a `[[native.TARGET]]`: one prebuilt file to download for that target.
const NATIVE_KEYS: [string, string, string][] = [
    ["url", "https://", "the file to download (HTTPS; redirects are followed)"],
    ["sha256", "", "its SHA-256: a file that differs is refused"],
    ["libraries", "", "the files to use, as paths inside the archive; * is any characters but /"],
    ["license", "", "optional: a file copied to licenses/<package>/ beside the program"],
    ["mirror", "https://", "optional: tried when url fails (the same file, the same sha256)"],
];

// The targets of `bnl build --target` that bnl downloads native files for.
const NATIVE_TARGETS = ["x86_64-windows", "x86-windows", "x86_64-linux", "x86-linux", "arm64-linux", "arm64-macos", "x86_64-macos"];

export function registerToml(context: vscode.ExtensionContext) {
    context.subscriptions.push(vscode.languages.registerCompletionItemProvider({ pattern: "**/bnl.toml" }, {
        provideCompletionItems(doc, pos) {
            const line = doc.lineAt(pos.line).text.slice(0, pos.character);
            if (line.includes("=")) { return []; }
            if (/^\s*\[?[\w]*$/.test(line) && line.trimStart().startsWith("[")) {
                const range = new vscode.Range(pos.line, line.indexOf("["), pos.line, pos.character);
                const tables = ["package", "dependencies", "tools"].map(s => {
                    const item = new vscode.CompletionItem(`[${s}]`, vscode.CompletionItemKind.Module);
                    item.insertText = `[${s}]`;
                    item.range = range;
                    return item;
                });
                const native = new vscode.CompletionItem("[[native.TARGET]]", vscode.CompletionItemKind.Module);
                native.insertText = new vscode.SnippetString(`[[native.\${1|${NATIVE_TARGETS.join(",")}|}]]`);
                native.filterText = "[[native";
                native.range = range;
                native.documentation = "a prebuilt file to download for one target (a package that wraps a C library)";
                return [...tables, native];
            }
            const section = sectionAt(doc, pos.line);
            if (section === "package") {
                return PACKAGE_KEYS.map(([key, doc]) => {
                    const item = new vscode.CompletionItem(key, vscode.CompletionItemKind.Property);
                    item.insertText = new vscode.SnippetString(`${key} = "$1"`);
                    item.documentation = doc;
                    return item;
                });
            }
            if (section.startsWith("native.")) {
                return NATIVE_KEYS.map(([key, start, doc]) => {
                    const item = new vscode.CompletionItem(key, vscode.CompletionItemKind.Property);
                    item.insertText = new vscode.SnippetString(key === "libraries" ? `${key} = ["$1"]` : `${key} = "${start}$1"`);
                    item.documentation = doc;
                    return item;
                });
            }
            if (section === "dependencies" || section === "tools") {
                const git = new vscode.CompletionItem("name = { git, version }", vscode.CompletionItemKind.Snippet);
                git.insertText = new vscode.SnippetString("${1:name} = { git = \"${2:https://github.com/someone/name}\", version = \"${3:0.1}\" }");
                git.documentation = section === "tools"
                    ? "a tool from a git repository (bnl add --tool URL writes this)"
                    : "a package from a git repository (bnl add URL writes this)";
                const folder = new vscode.CompletionItem("name = { path }", vscode.CompletionItemKind.Snippet);
                folder.insertText = new vscode.SnippetString("${1:name} = { path = \"${2:../name}\" }");
                folder.documentation = section === "tools" ? "a tool in a folder" : "a package in a folder";
                return [git, folder];
            }
            return [];
        },
    }, "["));
}

// The `[section]` or `[[section]]` the line is in, or "".
function sectionAt(doc: vscode.TextDocument, line: number): string {
    for (let i = line; i >= 0; i--) {
        const m = /^\s*\[\[?([\w.-]+)\]/.exec(doc.lineAt(i).text);
        if (m) { return m[1]; }
    }
    return "";
}
