/**
 * @file src/bnl.ts
 * Running the bnl compiler (the "bnl.path" setting) and the Bnlang terminal.
 */

import * as vscode from "vscode";
import { spawn, ChildProcess } from "child_process";

export function bnlPath(): string {
    return vscode.workspace.getConfiguration("bnl").get<string>("path") || "bnl";
}

export interface Result { code: number; out: string; err: string; }

// Runs `bnl args` in `cwd` (with `input` on its standard input); null if bnl could not be
// started. `started` gets the process, so a newer run can stop an older one.
export function runBnl(args: string[], cwd: string, started?: (p: ChildProcess) => void, input?: string): Promise<Result | null> {
    return new Promise(resolve => {
        const child = spawn(bnlPath(), args, { cwd });
        started?.(child);
        child.stdin.on("error", () => {}); // bnl may stop before reading it all
        child.stdin.end(input ?? "");
        let out = "";
        let err = "";
        child.stdout.on("data", d => out += d.toString());
        child.stderr.on("data", d => err += d.toString());
        child.on("error", () => resolve(null));
        child.on("close", code => resolve({ code: code ?? 1, out, err }));
    });
}

// A command line in the Bnlang terminal (so a program can read input).
let terminal: vscode.Terminal | undefined;
export function inTerminal(args: string[]) {
    if (!terminal || terminal.exitStatus !== undefined) { terminal = vscode.window.createTerminal("Bnlang"); }
    terminal.show(true);
    const quote = (s: string) => /^[\w.\-/\\:]+$/.test(s) && !s.includes(" ") ? s : `"${s}"`;
    const call = /pwsh|powershell/i.test(vscode.env.shell) ? "& " : ""; // PowerShell runs a quoted path with &
    terminal.sendText(`${call}"${bnlPath()}" ${args.map(quote).join(" ")}`);
}

export function cannotRun() {
    vscode.window.showErrorMessage(`Bnlang: cannot run ${bnlPath()} (set "bnl.path" to where bnl is).`);
}
