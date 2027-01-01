/**
 * @file src/extension.ts
 * Bnlang for VS Code. Highlighting is in syntaxes/ and snippets in snippets/; the rest
 * (suggestions, hover, errors while typing, formatting, the outline, test buttons,
 * translation, bnl.toml suggestions and debugging) starts here.
 */

import * as vscode from "vscode";
import { registerCompletion } from "./completion";
import { registerHover } from "./hover";
import { registerDebug } from "./debug";
import { registerCheck } from "./check";
import { registerOutline } from "./outline";
import { registerTests } from "./tests";
import { registerTranslate } from "./translate";
import { registerToml } from "./toml";
import { registerFormat } from "./format";

export function activate(context: vscode.ExtensionContext) {
    registerCompletion(context);
    registerHover(context);
    registerDebug(context);
    registerCheck(context);
    registerOutline(context);
    registerTests(context);
    registerTranslate(context);
    registerToml(context);
    registerFormat(context);
}

export function deactivate() { /* nothing to clean up */ }
