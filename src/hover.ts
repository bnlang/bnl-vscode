/**
 * @file src/hover.ts
 * Hover: a keyword shows its English and Bangla spellings; a library name shows
 * its signature and its other name.
 */

import * as vscode from "vscode";
import { GLOBALS, KEYWORDS, METHODS, MODULES, Name, TYPE_NAMES } from "./data";

export function registerHover(context: vscode.ExtensionContext) {
    // A word alone (keywords, functions without import, types), `module.word`, and a method
    // after another `.`: the same word can be all three (`remove`, `আছে`, `sleep`).
    const words = new Map<string, vscode.MarkdownString>();
    const inModule = new Map<string, vscode.MarkdownString>();
    const methods = new Map<string, vscode.MarkdownString>();
    for (const k of KEYWORDS) {
        const md = new vscode.MarkdownString(k.en ? `**${k.en}** = **${k.bn}** (keyword)` : `**${k.bn}** (keyword)`);
        if (k.doc) md.appendMarkdown(`\n\n${k.doc}`);
        if (k.en) words.set(k.en, md);
        words.set(k.bn, md);
    }
    const add = (n: Name, where: string, into: Map<string, vscode.MarkdownString>, prefix = "") => {
        const md = new vscode.MarkdownString();
        md.appendCodeblock(n.sig, "bnl");
        if (n.bn) md.appendMarkdown(`${where}\`${n.en}\` = \`${n.bn}\``);
        else if (where) md.appendMarkdown(where.trim());
        if (n.doc) md.appendMarkdown(`\n\n${n.doc}`);
        for (const w of [n.en, n.bn]) if (w && !into.has(prefix + w)) into.set(prefix + w, md);
    };
    GLOBALS.forEach(n => add(n, "", words));
    TYPE_NAMES.forEach(n => add(n, "", words));
    for (const [m, list] of Object.entries(MODULES)) list.forEach(n => add(n, `${m}: `, inModule, `${m}.`));
    METHODS.forEach(n => add(n, "method: ", methods));

    context.subscriptions.push(vscode.languages.registerHoverProvider("bnl", {
        provideHover(doc, pos) {
            const range = doc.getWordRangeAtPosition(pos, /[A-Za-z_\u0980-\u09FF][\w\u0980-\u09FF]*/);
            if (!range) return;
            const word = doc.getText(range);
            const before = doc.lineAt(pos.line).text.slice(0, range.start.character);
            const dot = /([A-Za-z_\u0980-\u09FF][\w\u0980-\u09FF]*)\s*\.\s*$/.exec(before);
            const md = dot
                ? inModule.get(`${dot[1]}.${word}`) ?? methods.get(word)
                : /\.\s*$/.test(before) ? methods.get(word) : words.get(word);
            return md ? new vscode.Hover(md, range) : undefined;
        },
    }));
}
