#!/usr/bin/env node
/**
 * Build the static theme registry at public/themes.json from public/themes/<slug>/theme.json.
 * Validates required files and metadata fields for every theme folder.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const THEMES_DIR = path.join(PUBLIC_DIR, "themes");
const OUTPUT_PATH = path.join(PUBLIC_DIR, "themes.json");

const REQUIRED_FILES = [
  "index.html",
  "style.css",
  "script.js",
  "theme.json",
  "README.md",
  "DESIGN.md",
];

const REQUIRED_STRING_FIELDS = [
  "slug",
  "name",
  "description",
  "category",
  "preview",
  "path",
  "sourceNote",
  "createdAt",
];

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const EXTERNAL_URL_RE = /^(?:https?:)?\/\//i;

function normalizePublicRelativePath(rawPath, slug) {
  const cleaned = rawPath.replace(/^\/+/, "");
  if (cleaned.startsWith(`themes/${slug}/`)) {
    return cleaned;
  }
  return path.posix.join("themes", slug, cleaned.replace(/^\.\//, ""));
}

function validateThemeDir(dirName) {
  const themeDir = path.join(THEMES_DIR, dirName);
  const errors = [];
  const warnings = [];

  if (!SLUG_RE.test(dirName)) {
    errors.push(`Folder name "${dirName}" must be lowercase kebab-case.`);
  }

  for (const relFile of REQUIRED_FILES) {
    const absFile = path.join(themeDir, relFile);
    if (!fs.existsSync(absFile) || !fs.statSync(absFile).isFile()) {
      errors.push(`Missing required file: public/themes/${dirName}/${relFile}`);
    }
  }

  const imgDir = path.join(themeDir, "img");
  if (!fs.existsSync(imgDir) || !fs.statSync(imgDir).isDirectory()) {
    errors.push(`Missing required directory: public/themes/${dirName}/img/`);
  }

  const metaPath = path.join(themeDir, "theme.json");
  if (!fs.existsSync(metaPath)) {
    return { entry: null, errors, warnings };
  }

  let meta;
  try {
    meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  } catch (err) {
    errors.push(`Invalid JSON in public/themes/${dirName}/theme.json: ${err.message}`);
    return { entry: null, errors, warnings };
  }

  if (!meta || typeof meta !== "object" || Array.isArray(meta)) {
    errors.push(`theme.json in "${dirName}" must be a JSON object.`);
    return { entry: null, errors, warnings };
  }

  for (const field of REQUIRED_STRING_FIELDS) {
    if (typeof meta[field] !== "string" || meta[field].trim() === "") {
      errors.push(`Missing or empty string field "${field}" in public/themes/${dirName}/theme.json`);
    }
  }

  if (typeof meta.slug === "string" && meta.slug !== dirName) {
    errors.push(
      `Field "slug" ("${meta.slug}") does not match folder name "${dirName}" in theme.json`
    );
  }

  if (
    !Array.isArray(meta.tags) ||
    meta.tags.length === 0 ||
    meta.tags.some((t) => typeof t !== "string" || t.trim() === "")
  ) {
    errors.push(`Field "tags" must be a non-empty array of strings in public/themes/${dirName}/theme.json`);
  }

  if (typeof meta.preview === "string" && EXTERNAL_URL_RE.test(meta.preview.trim())) {
    errors.push(`Field "preview" must be a local asset path, not an external URL ("${meta.preview}")`);
  }

  if (typeof meta.path === "string" && EXTERNAL_URL_RE.test(meta.path.trim())) {
    errors.push(`Field "path" must be a local theme path, not an external URL ("${meta.path}")`);
  }

  if (errors.length > 0) {
    return { entry: null, errors, warnings };
  }

  const normalizedPreview = normalizePublicRelativePath(meta.preview.trim(), dirName);
  const expectedPath = `themes/${dirName}/`;
  const normalizedPath = meta.path.trim().replace(/^\/+/, "");
  const finalPath = normalizedPath.endsWith("/") ? normalizedPath : `${normalizedPath}/`;

  if (finalPath !== expectedPath) {
    errors.push(
      `Field "path" ("${meta.path}") must resolve to "${expectedPath}" in public/themes/${dirName}/theme.json`
    );
  }

  const previewAbsPath = path.join(PUBLIC_DIR, normalizedPreview);
  if (!fs.existsSync(previewAbsPath) || !fs.statSync(previewAbsPath).isFile()) {
    warnings.push(
      `Preview asset not found yet at public/${normalizedPreview} (metadata kept ready for screenshot).`
    );
  }

  if (errors.length > 0) {
    return { entry: null, errors, warnings };
  }

  const entry = {
    slug: meta.slug.trim(),
    name: meta.name.trim(),
    description: meta.description.trim(),
    category: meta.category.trim(),
    tags: meta.tags.map((t) => t.trim()),
    preview: normalizedPreview,
    path: finalPath,
    sourceNote: meta.sourceNote.trim(),
    createdAt: meta.createdAt.trim(),
  };

  return { entry, errors, warnings };
}

function main() {
  if (!fs.existsSync(THEMES_DIR) || !fs.statSync(THEMES_DIR).isDirectory()) {
    console.error(`Themes directory not found: ${THEMES_DIR}`);
    process.exit(1);
  }

  const dirEntries = fs
    .readdirSync(THEMES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b));

  const themes = [];
  const allErrors = [];
  const allWarnings = [];
  const seenSlugs = new Set();

  for (const dirName of dirEntries) {
    const { entry, errors, warnings } = validateThemeDir(dirName);
    allErrors.push(...errors);
    allWarnings.push(...warnings);
    if (entry) {
      if (seenSlugs.has(entry.slug)) {
        allErrors.push(`Duplicate theme slug: "${entry.slug}"`);
      } else {
        seenSlugs.add(entry.slug);
        themes.push(entry);
      }
    }
  }

  for (const warning of allWarnings) {
    console.warn(`WARN: ${warning}`);
  }

  if (allErrors.length > 0) {
    console.error("Registry build failed with validation errors:");
    for (const err of allErrors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  // Sort newest first, then alphabetically by name
  themes.sort((a, b) => {
    const dateCmp = b.createdAt.localeCompare(a.createdAt);
    return dateCmp !== 0 ? dateCmp : a.name.localeCompare(b.name);
  });

  const categories = [...new Set(themes.map((t) => t.category))].sort((a, b) =>
    a.localeCompare(b)
  );

  const registry = {
    count: themes.length,
    categories,
    themes,
  };

  fs.writeFileSync(OUTPUT_PATH, `${JSON.stringify(registry, null, 2)}\n`, "utf8");
  console.log(
    `Built public/themes.json with ${themes.length} theme${themes.length === 1 ? "" : "s"} (${categories.join(", ") || "none"}).`
  );
}

main();
