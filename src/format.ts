/**
 * @file src/format.ts
 * Format Document (Shift+Alt+F) and, with "bnl.formatOnSave", formatting on save: the
 * editor's text goes through `bnl fmt -`. A file with syntax errors is left as it is.
 */

import * as vscode from "vscode";
import * as path from "path";
import { runBnl } from "./bnl";

export function registerFormat(context: vscode.ExtensionContext) {
    context.subscriptions.push(
        vscode.languages.registerDocumentFormattingEditProvider("bnl", { provideDocumentFormattingEdits: format }),
        vscode.workspace.onWillSaveTextDocument(e => {
            if (e.document.languageId !== "bnl") { return; }
            if (!vscode.workspace.getConfiguration("bnl").get<boolean>("formatOnSave", false)) { return; }
            e.waitUntil(format(e.document));
        }),
    );
}

async function format(doc: vscode.TextDocument): Promise<vscode.TextEdit[]> {
    const dir = doc.uri.scheme === "file" ? path.dirname(doc.fileName) : process.cwd();
    const result = await runBnl(["fmt", "-"], dir, undefined, doc.getText());
    if (!result || result.code !== 0) {
        vscode.window.setStatusBarMessage("Bnlang: not formatted: it has syntax errors", 4000);
        return [];
    }
    if (result.out === doc.getText()) { return []; }
    const all = new vscode.Range(doc.positionAt(0), doc.positionAt(doc.getText().length));
    return [vscode.TextEdit.replace(all, result.out)];
}
