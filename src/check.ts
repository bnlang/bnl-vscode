/**
 * @file src/check.ts
 * Errors in the editor: when a .bnl file is opened, saved or changed (half a second after
 * typing stops), `bnl check --message-format=json` runs on its program, with the file's
 * text as it is in the editor (`--stdin-file`), and each message becomes a problem (a red
 * underline, the Problems panel). The program is the file itself if it has `main`, else
 * the main.bnl next to the nearest bnl.toml, else the file alone (as a library).
 */

import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";
import { ChildProcess } from "child_process";
import { runBnl } from "./bnl";

interface Place { line: number; column: number; endLine: number; endColumn: number; }
interface Message extends Partial<Place> {
    level: string;
    message: string;
    file?: string;
    label?: string;
    notes: string[];
    marks: (Place & { text: string })[];
}

let problems: vscode.DiagnosticCollection;
const running = new Map<string, ChildProcess>();   // per program: the check running
const reported = new Map<string, vscode.Uri[]>();  // per program: the files it gave problems for
const waiting = new Map<string, ReturnType<typeof setTimeout>>();  // per file: a check after typing

export function registerCheck(context: vscode.ExtensionContext) {
    problems = vscode.languages.createDiagnosticCollection("bnl");
    context.subscriptions.push(
        problems,
        vscode.workspace.onDidSaveTextDocument(check),
        vscode.workspace.onDidOpenTextDocument(check),
        vscode.workspace.onDidChangeTextDocument(e => {
            const doc = e.document;
            if (doc.languageId !== "bnl" || e.contentChanges.length === 0) { return; }
            if (errorsWhen() !== "typing") { return; }
            clearTimeout(waiting.get(doc.fileName));
            waiting.set(doc.fileName, setTimeout(() => { waiting.delete(doc.fileName); check(doc); }, 500));
        }),
    );
    vscode.workspace.textDocuments.forEach(check);
}

async function check(doc: vscode.TextDocument) {
    if (doc.languageId !== "bnl" || doc.uri.scheme !== "file") { return; }
    if (errorsWhen() === "off") { return; }
    const { program, library } = programOf(doc);
    const dir = path.dirname(program);
    running.get(program)?.kill();
    const args = ["check", "--message-format=json", "--color=never", "--stdin-file", doc.fileName];
    if (library) { args.push("--emit", "lib"); }
    args.push(program);
    const result = await runBnl(args, dir, p => running.set(program, p), doc.getText());
    if (!result) { return; } // bnl not found: running and debugging say so
    if (result.code !== 0 && result.code !== 1) { return; } // stopped by a newer check, or a usage error

    const byFile = new Map<string, vscode.Diagnostic[]>();
    for (const line of result.err.split(/\r?\n/)) {
        if (!line.startsWith("{")) { continue; }
        let m: Message;
        try { m = JSON.parse(line); } catch { continue; }
        if (!m.file || m.file.startsWith("<bnl>") || m.line === undefined) { continue; }
        const file = path.resolve(dir, m.file);
        const d = new vscode.Diagnostic(range(m as Place), text(m), severity(m.level));
        d.source = "bnl";
        if (m.marks.length > 0) {
            d.relatedInformation = m.marks.map(k =>
                new vscode.DiagnosticRelatedInformation(new vscode.Location(vscode.Uri.file(file), range(k)), k.text));
        }
        if (!byFile.has(file)) { byFile.set(file, []); }
        byFile.get(file)!.push(d);
    }
    for (const uri of reported.get(program) ?? []) { problems.delete(uri); }
    problems.delete(doc.uri);
    const uris: vscode.Uri[] = [];
    for (const [file, list] of byFile) {
        const uri = vscode.Uri.file(file);
        problems.set(uri, list);
        uris.push(uri);
    }
    reported.set(program, uris);
}

// The "bnl.errors" setting: "typing" (also when a file is opened or saved), "save" or "off".
function errorsWhen(): string {
    return vscode.workspace.getConfiguration("bnl").get<string>("errors", "typing");
}

// The file to check for `doc`, and whether it is checked as a library (no `main`).
function programOf(doc: vscode.TextDocument): { program: string; library: boolean } {
    const file = doc.fileName;
    if (/(^|\n)\s*(?:function|ফাংশন)\s+main\s*\(/.test(doc.getText())) { return { program: file, library: false }; }
    let dir = path.dirname(file);
    for (;;) {
        if (fs.existsSync(path.join(dir, "bnl.toml"))) {
            const main = path.join(dir, "main.bnl");
            if (fs.existsSync(main)) { return { program: main, library: false }; }
            break;
        }
        const up = path.dirname(dir);
        if (up === dir) { break; }
        dir = up;
    }
    return { program: file, library: true };
}

function range(p: Place): vscode.Range {
    const end = p.endLine === p.line && p.endColumn <= p.column ? p.column : p.endColumn - 1;
    return new vscode.Range(p.line - 1, p.column - 1, p.endLine - 1, end);
}

function text(m: Message): string {
    let t = m.message;
    if (m.label) { t += ` (${m.label})`; }
    for (const n of m.notes) { t += `\n${n}`; }
    return t;
}

function severity(level: string): vscode.DiagnosticSeverity {
    if (level === "error") { return vscode.DiagnosticSeverity.Error; }
    if (level === "warning") { return vscode.DiagnosticSeverity.Warning; }
    return vscode.DiagnosticSeverity.Information;
}
