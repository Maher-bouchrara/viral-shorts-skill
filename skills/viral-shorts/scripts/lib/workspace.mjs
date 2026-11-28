// Workspace location and file helpers for the viral-shorts skill.
// The workspace holds private data (profiles, shorts, history) and lives outside the skill repo.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

export const SKILL_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

const DEFAULT_WORKSPACE = join(homedir(), "Documents", "viral-shorts");

export function workspaceDir() {
  return process.env.VIRAL_SHORTS_WORKSPACE || DEFAULT_WORKSPACE;
}

export const paths = {
  settings: () => join(workspaceDir(), "settings.json"),
  history: () => join(workspaceDir(), "history.jsonl"),
  product: (id) => join(workspaceDir(), "products", id),
  short: (slug) => join(workspaceDir(), "shorts", slug),
};

export function readJson(file, fallback) {
  if (!existsSync(file)) {
    if (fallback !== undefined) return fallback;
    throw new Error(`Missing file: ${file}`);
  }
  return JSON.parse(readFileSync(file, "utf8").replace(/^﻿/, ""));
}

export function writeJson(file, data) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data, null, 2) + "\n", "utf8");
}

/** Print a JSON result for Claude to read, and set the exit code. */
export function output(result, ok = true) {
  process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  if (!ok) process.exitCode = 1;
}
