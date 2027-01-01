/**
 * @file src/outline.ts
 * The outline (the side panel, breadcrumbs, Ctrl+Shift+O): the functions, types,
 * interfaces, `implement` blocks and constants of a file, in English or Bangla, read
 * from the text (strings and comments left out). Also the `@test` functions, for the
 * test buttons (tests.ts).
 */

import * as vscode from "vscode";

const NAME = "[\\p{L}\\p{M}\\p{N}_]+";
const PREFIX = "(?:(?:public|প্রকাশ্য)\\s+)?(?:(?:async|অসমলয়)\\s+)?(?:(?:extern|বাহ্যিক)\\s+\"[^\"\\n]*\"\\s+)?";
const DECL = new RegExp(`^[ \\t]*${PREFIX}(function|ফাংশন|struct|গঠন|enum|গণন|interface|ইন্টারফেস|implement|প্রয়োগ|const|ধ্রুবক|static|স্থির|type|প্রকার)(?=\\s)`, "gmu");
const TEST = new RegExp(`@(?:test|পরীক্ষা)(?=\\s)\\s*(?:@[^\\n]*\\s*)*${PREFIX}(?:function|ফাংশন)\\s+(${NAME})`, "gu");

const KINDS: Record<string, vscode.SymbolKind> = {
    function: vscode.SymbolKind.Function, ফাংশন: vscode.SymbolKind.Function,
    struct: vscode.SymbolKind.Struct, গঠন: vscode.SymbolKind.Struct,
    enum: vscode.SymbolKind.Enum, গণন: vscode.SymbolKind.Enum,
    interface: vscode.SymbolKind.Interface, ইন্টারফেস: vscode.SymbolKind.Interface,
    implement: vscode.SymbolKind.Namespace, প্রয়োগ: vscode.SymbolKind.Namespace,
    const: vscode.SymbolKind.Constant, ধ্রুবক: vscode.SymbolKind.Constant,
    static: vscode.SymbolKind.Variable, স্থির: vscode.SymbolKind.Variable,
    type: vscode.SymbolKind.TypeParameter, প্রকার: vscode.SymbolKind.TypeParameter,
};

export function registerOutline(context: vscode.ExtensionContext) {
    context.subscriptions.push(vscode.languages.registerDocumentSymbolProvider("bnl", {
        provideDocumentSymbols: doc => symbols(doc),
    }));
}

// The text with what is inside strings, characters and comments made spaces (lines kept).
export function codeOnly(text: string): string {
    const out = text.split("");
    let i = 0;
    const blank = (from: number, to: number) => { for (let k = from; k < to; k++) { if (out[k] !== "\n") { out[k] = " "; } } };
    while (i < text.length) {
        const c = text[i];
        if (c === "/" && text[i + 1] === "/") {
            const end = text.indexOf("\n", i);
            const e = end < 0 ? text.length : end;
            blank(i, e);
            i = e;
        } else if (c === "/" && text[i + 1] === "*") {
            const end = text.indexOf("*/", i + 2);
            const e = end < 0 ? text.length : end + 2;
            blank(i, e);
            i = e;
        } else if (c === "\"" || c === "'") {
            let j = i + 1;
            while (j < text.length && text[j] !== c && text[j] !== "\n") { j += text[j] === "\\" ? 2 : 1; }
            blank(i + 1, j);
            i = j + 1;
        } else {
            i++;
        }
    }
    return out.join("");
}

function symbols(doc: vscode.TextDocument): vscode.DocumentSymbol[] {
    const code = codeOnly(doc.getText());
    const found: vscode.DocumentSymbol[] = [];
    for (const m of code.matchAll(DECL)) {
        const keyword = m[1];
        const start = m.index! + m[0].length;
        let name: string;
        let nameAt: number;
        if (keyword === "implement" || keyword === "প্রয়োগ") { // `implement Show for Point`
            const rest = /^\s*(?:\[[^\]]*\]\s*)?([^{\n]+)/u.exec(code.slice(start));
            if (!rest) { continue; }
            name = rest[1].trim();
            nameAt = start + rest[0].indexOf(rest[1]);
        } else {
            const n = new RegExp(`^\\s+(${NAME})`, "u").exec(code.slice(start));
            if (!n) { continue; }
            name = n[1];
            nameAt = start + n[0].length - n[1].length;
        }
        const end = bodyEnd(code, nameAt + name.length, keyword);
        const full = new vscode.Range(doc.positionAt(m.index! + m[0].search(/\S/)), doc.positionAt(end));
        const sel = new vscode.Range(doc.positionAt(nameAt), doc.positionAt(nameAt + name.length));
        found.push(new vscode.DocumentSymbol(name, "", KINDS[keyword], full, sel));
    }
    // methods inside their struct, interface or implement block
    const top: vscode.DocumentSymbol[] = [];
    const open: vscode.DocumentSymbol[] = [];
    for (const s of found) {
        while (open.length > 0 && !open[open.length - 1].range.contains(s.range)) { open.pop(); }
        if (open.length > 0) {
            if (s.kind === vscode.SymbolKind.Function) { s.kind = vscode.SymbolKind.Method; }
            open[open.length - 1].children.push(s);
        } else {
            top.push(s);
        }
        if (s.kind !== vscode.SymbolKind.Function && s.kind !== vscode.SymbolKind.Method &&
            s.kind !== vscode.SymbolKind.Constant && s.kind !== vscode.SymbolKind.Variable &&
            s.kind !== vscode.SymbolKind.TypeParameter) { open.push(s); }
    }
    return top;
}

// Where a declaration ends: after its `{ ... }` body, or at the end of its line (a constant,
// a function without a body).
function bodyEnd(code: string, from: number, keyword: string): number {
    const hasBody = !["const", "ধ্রুবক", "static", "স্থির", "type", "প্রকার"].includes(keyword);
    let depth = 0;
    let i = from;
    for (; i < code.length; i++) {
        const c = code[i];
        if (c === "(" || c === "[") { depth++; }
        else if (c === ")" || c === "]") { depth--; }
        else if (c === "\n" && depth === 0) { return i; }
        else if (c === "{" && depth === 0 && hasBody) { break; }
    }
    let braces = 0;
    for (; i < code.length; i++) {
        if (code[i] === "{") { braces++; }
        else if (code[i] === "}") { braces--; if (braces === 0) { return i + 1; } }
    }
    return code.length;
}

// The `@test` functions of a file: their names and where the names are.
export function testsOf(doc: vscode.TextDocument): { name: string; range: vscode.Range }[] {
    const code = codeOnly(doc.getText());
    const out: { name: string; range: vscode.Range }[] = [];
    for (const m of code.matchAll(TEST)) {
        const at = m.index! + m[0].length - m[1].length;
        out.push({ name: m[1], range: new vscode.Range(doc.positionAt(at), doc.positionAt(at + m[1].length)) });
    }
    return out;
}
