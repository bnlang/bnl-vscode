/**
 * @file src/translate.ts
 * "Translate File to Bangla / English": `bnl translate --to bn|en --write FILE`. The
 * keywords, attributes and the library's names change; the editor shows the new text.
 */

import * as vscode from "vscode";
import * as path from "path";
import { runBnl, cannotRun } from "./bnl";

export function registerTranslate(context: vscode.ExtensionContext) {
    context.subscriptions.push(
        vscode.commands.registerCommand("bnl.translateToBangla", (uri?: vscode.Uri) => translate("bn", uri)),
        vscode.commands.registerCommand("bnl.translateToEnglish", (uri?: vscode.Uri) => translate("en", uri)),
    );
}

async function translate(to: "bn" | "en", uri?: vscode.Uri) {
    const file = uri?.fsPath ?? vscode.window.activeTextEditor?.document.fileName;
    if (!file || !file.endsWith(".bnl")) {
        vscode.window.showErrorMessage("Bnlang: open a .bnl file first.");
        return;
    }
    await vscode.workspace.saveAll(false);
    const result = await runBnl(["translate", "--to", to, "--write", "--color=never", file], path.dirname(file));
    if (!result) { cannotRun(); return; }
    const said = result.err.split(/\r?\n/).filter(l => l.startsWith("bnl:")).map(l => l.replace(/^bnl: [^:]*: /, ""));
    if (result.code !== 0) {
        vscode.window.showErrorMessage(`Bnlang: translate failed: ${said.join("; ") || result.err}`);
        return;
    }
    vscode.window.showInformationMessage(`Bnlang: ${said.join("; ")}`);
}
