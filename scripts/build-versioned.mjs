// Cross-platform build entry (Node >= 20.11). Mirrors scripts/build-versioned.ps1.
// Windows users may keep using the PowerShell script; this file exists so that
// `pnpm build:xpi` works on macOS/Linux without pwsh.
import { execSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const pkg = JSON.parse(readFileSync(resolve(root, "package.json"), "utf8"));
const xpiName = `margin-comments-${pkg.version}.xpi`;

execSync("pnpm exec zotero-plugin build", { cwd: root, stdio: "inherit" });
const built = resolve(root, "build", xpiName);
if (!existsSync(built)) throw new Error(`Expected build artifact: ${built}`);
mkdirSync(resolve(root, "releases"), { recursive: true });
copyFileSync(built, resolve(root, "releases", xpiName));
console.log(`Archived versioned XPI: releases/${xpiName}`);