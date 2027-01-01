/**
 * @file src/tests.ts
 * Buttons above each `@test` function: "Run test" (`bnl test FILE NAME`) and, above the
 * first, "Run all tests" (`bnl test FILE`). They run in the Bnlang terminal.
 */

import * as vscode from "vscode";
import { testsOf } from "./outline";
import { inTerminal } from "./bnl";

export function registerTests(context: vscode.ExtensionContext) {
    context.subscriptions.push(
        vscode.commands.registerCommand("bnl.runTest", async (file: string, name?: string) => {
            await vscode.workspace.saveAll(false);
            inTerminal(name ? ["test", file, name] : ["test", file]);
        }),
        vscode.commands.registerCommand("bnl.runTests", async (uri?: vscode.Uri) => {
            const file = uri?.fsPath ?? vscode.window.activeTextEditor?.document.fileName;
            if (!file || !file.endsWith(".bnl")) { return; }
            await vscode.workspace.saveAll(false);
            inTerminal(["test", file]);
        }),
        vscode.languages.registerCodeLensProvider("bnl", {
            provideCodeLenses(doc) {
                const lenses: vscode.CodeLens[] = [];
                testsOf(doc).forEach((t, i) => {
                    if (i === 0) {
                        lenses.push(new vscode.CodeLens(t.range, {
                            title: "▷ Run all tests", command: "bnl.runTest", arguments: [doc.fileName],
                        }));
                    }
                    lenses.push(new vscode.CodeLens(t.range, {
                        title: "▷ Run test", command: "bnl.runTest", arguments: [doc.fileName, t.name],
                    }));
                });
                return lenses;
            },
        }),
    );
}
