/**
 * @file src/completion.ts
 * Suggestions: keywords and library names in English and Bangla (typing a roman
 * spelling such as `jodi` offers `যদি`), methods after `.`, module functions after
 * `fs.` / `text.` / ..., module paths after `import`, and names used in the file.
 */

import * as vscode from "vscode";
import { GLOBALS, IMPORT_PATHS, KEYWORDS, METHODS, MODULES, Name, TYPES, TYPE_NAMES } from "./data";

const K = vscode.CompletionItemKind;
const WORD = /[A-Za-z_\u0980-\u09FF][\w\u0980-\u09FF]*/g;

function item(label: string, kind: vscode.CompletionItemKind, detail: string, doc: string,
              filter: string[], insert?: string, sort = "1"): vscode.CompletionItem {
    const it = new vscode.CompletionItem(label, kind);
    it.detail = detail;
    if (doc) it.documentation = new vscode.MarkdownString(doc);
    it.filterText = [label, ...filter].join(" ");
    if (insert) it.insertText = new vscode.SnippetString(insert);
    it.sortText = sort + label;
    return it;
}

// Both names of a library item (the Bangla one also found by its roman spelling).
function names(out: vscode.CompletionItem[], list: Name[], kind: vscode.CompletionItemKind, withSnippet: boolean) {
    for (const n of list) {
        const other = n.bn ? ` (= ${n.bn})` : "";
        out.push(item(n.en, kind, n.sig + other, n.doc, [], withSnippet && n.snippet ? n.en + n.snippet : undefined));
        if (n.bn) {
            out.push(item(n.bn, kind, `${n.sig} (= ${n.en})`, n.doc, [...(n.roman ?? []), n.en],
                          withSnippet && n.snippet ? n.bn + n.snippet : undefined));
        }
    }
}

const SNIPPET_KEYWORDS: Record<string, string> = {
    if: "if ${1:condition} {\n\t$0\n}",
    while: "while ${1:condition} {\n\t$0\n}",
    for: "for ${1:x} in ${2:items} {\n\t$0\n}",
    match: "match ${1:value} {\n\t${2:pattern} => ${0}\n}",
};

function keywordItems(out: vscode.CompletionItem[]) {
    for (const k of KEYWORDS) {
        if (k.en) {
            const body = SNIPPET_KEYWORDS[k.en];
            out.push(item(k.en, K.Keyword, `keyword (= ${k.bn})`, k.doc, [], body, "0"));
        }
        out.push(item(k.bn, K.Keyword, k.en ? `কীওয়ার্ড (= ${k.en})` : "কীওয়ার্ড", k.doc,
                      [...k.roman, k.en].filter(x => x), undefined, "0"));
    }
}

export function registerCompletion(context: vscode.ExtensionContext) {
    const provider: vscode.CompletionItemProvider = {
        provideCompletionItems(doc, pos) {
            const line = doc.lineAt(pos).text.slice(0, pos.character);
            const out: vscode.CompletionItem[] = [];

            // import std.f|
            const imp = /^\s*(?:public\s+|প্রকাশ্য\s+)?(?:import|আমদানি)\s+([\w.]*)$/.exec(line);
            if (imp) {
                for (const p of IMPORT_PATHS) out.push(item(p, K.Module, "module", "", []));
                return out;
            }

            // module.| or value.|
            const dot = /([A-Za-z_\u0980-\u09FF][\w\u0980-\u09FF]*)\s*\.\s*[\w\u0980-\u09FF]*$/.exec(line);
            if (dot) {
                const mod = MODULES[dot[1]];
                if (mod) names(out, mod, K.Function, true);
                else names(out, METHODS, K.Method, true);
                return out;
            }
            if (/\.\s*$/.test(line)) { names(out, METHODS, K.Method, true); return out; }

            keywordItems(out);
            for (const t of TYPES) out.push(item(t, K.TypeParameter, "type", "", [], undefined, "2"));
            names(out, GLOBALS, K.Function, true);
            names(out, TYPE_NAMES, K.Class, false);
            for (const m of Object.keys(MODULES)) out.push(item(m, K.Module, "module", "", [], undefined, "2"));

            // names used in this file
            const seen = new Set(out.map(i => i.label as string));
            const text = doc.getText();
            for (const m of text.matchAll(WORD)) {
                const w = m[0];
                if (w.length < 3 || seen.has(w)) continue;
                seen.add(w);
                out.push(item(w, K.Text, "in this file", "", [], undefined, "3"));
            }
            return out;
        },
    };
    context.subscriptions.push(vscode.languages.registerCompletionItemProvider("bnl", provider, "."));
}
