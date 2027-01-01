/**
 * @file src/debug.ts
 * Debugging (F5): builds the program with `bnl build --debug`, then starts a debugger
 * extension on it: the Microsoft C/C++ one on Windows (it reads the .pdb file), CodeLLDB
 * (or C/C++ with gdb/lldb) on Linux and macOS. Breakpoints go in .bnl files as usual.
 */

import * as vscode from "vscode";
import * as path from "path";
import * as fs from "fs";
import { spawn } from "child_process";
import { bnlPath, cannotRun, inTerminal } from "./bnl";

const CPPTOOLS = "ms-vscode.cpptools";
const CODELLDB = "vadimcn.vscode-lldb";

let output: vscode.OutputChannel | undefined;

export function registerDebug(context: vscode.ExtensionContext) {
    context.subscriptions.push(
        vscode.commands.registerCommand("bnl.runFile", runFile),
        vscode.commands.registerCommand("bnl.debugFile", (uri?: vscode.Uri) => {
            const file = fileOf(uri);
            if (file) { vscode.debug.startDebugging(vscode.workspace.getWorkspaceFolder(vscode.Uri.file(file)), defaultConfig(file)); }
        }),
        vscode.debug.registerDebugConfigurationProvider("bnl", new BnlDebugProvider()),
        vscode.debug.registerDebugConfigurationProvider("bnl", {
            provideDebugConfigurations: () => [defaultConfig("${file}")],
        }, vscode.DebugConfigurationProviderTriggerKind.Dynamic),
    );
}

// The .bnl file the button or menu was used on, else the open one.
function fileOf(uri?: vscode.Uri): string | undefined {
    const file = uri?.fsPath ?? vscode.window.activeTextEditor?.document.fileName;
    if (!file || !file.endsWith(".bnl")) {
        vscode.window.showErrorMessage("Bnlang: open a .bnl file first.");
        return undefined;
    }
    return file;
}

// The ▷ button: `bnl run FILE` in the Bnlang terminal (so the program can read input).
async function runFile(uri?: vscode.Uri) {
    const file = fileOf(uri);
    if (!file) { return; }
    await vscode.workspace.saveAll(false);
    inTerminal(["run", file]);
}

function defaultConfig(program: string): vscode.DebugConfiguration {
    return { type: "bnl", request: "launch", name: "Debug Bnlang program", program };
}

class BnlDebugProvider implements vscode.DebugConfigurationProvider {
    async resolveDebugConfiguration(folder: vscode.WorkspaceFolder | undefined,
                                    config: vscode.DebugConfiguration): Promise<vscode.DebugConfiguration | undefined> {
        if (!config.type && !config.request && !config.name) { // F5 without a launch.json
            const editor = vscode.window.activeTextEditor;
            if (!editor || editor.document.languageId !== "bnl") { return undefined; }
            config = defaultConfig(editor.document.fileName);
        }
        let program: string = config.program || vscode.window.activeTextEditor?.document.fileName || "";
        if (!program.endsWith(".bnl")) {
            vscode.window.showErrorMessage("Bnlang: `program` must be a .bnl file.");
            return undefined;
        }
        if (!path.isAbsolute(program) && folder) { program = path.join(folder.uri.fsPath, program); }
        await vscode.workspace.saveAll(false);

        const windows = process.platform === "win32";
        const outDir = path.join(path.dirname(program), "build", "debug");
        const exe = path.join(outDir, path.basename(program, ".bnl") + (windows ? ".exe" : ""));
        fs.mkdirSync(outDir, { recursive: true });
        const args = ["build", "--debug", "-o", exe, program];
        if (config.release) { args.splice(1, 0, "--release"); }
        if (!(await build(args, path.dirname(program)))) { return undefined; }

        const common = {
            name: config.name || "Debug Bnlang program",
            request: "launch",
            program: exe,
            args: config.args || [],
            cwd: config.cwd || path.dirname(program),
        };
        if (windows) {
            if (!(await needs(CPPTOOLS, "C/C++"))) { return undefined; }
            return { ...common, type: "cppvsdbg", console: "integratedTerminal" };
        }
        if (vscode.extensions.getExtension(CODELLDB)) { return { ...common, type: "lldb" }; }
        if (!(await needs(CPPTOOLS, "C/C++"))) { return undefined; }
        return { ...common, type: "cppdbg", MIMode: process.platform === "darwin" ? "lldb" : "gdb" };
    }
}

// Runs `bnl` with args; its messages go to the "Bnlang" output. False if it failed.
function build(args: string[], cwd: string): Promise<boolean> {
    const bnl = bnlPath();
    output ??= vscode.window.createOutputChannel("Bnlang");
    output.clear();
    output.appendLine(`> ${bnl} ${args.join(" ")}`);
    return new Promise(resolve => {
        const child = spawn(bnl, args, { cwd });
        child.stdout.on("data", d => output!.append(d.toString()));
        child.stderr.on("data", d => output!.append(d.toString()));
        child.on("error", e => {
            output!.appendLine(String(e));
            cannotRun();
            resolve(false);
        });
        child.on("close", code => {
            if (code === 0) { resolve(true); return; }
            output!.show(true);
            vscode.window.showErrorMessage("Bnlang: the program did not build; see the Bnlang output.");
            resolve(false);
        });
    });
}

// Whether the debugger extension `id` is installed; if not, offers to install it.
async function needs(id: string, name: string): Promise<boolean> {
    if (vscode.extensions.getExtension(id)) { return true; }
    const choice = await vscode.window.showErrorMessage(
        `Bnlang: debugging needs the ${name} extension (${id}).`, "Install");
    if (choice === "Install") { await vscode.commands.executeCommand("workbench.extensions.installExtension", id); }
    return false;
}
