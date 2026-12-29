// SPDX-FileCopyrightText: 2024-2026 AskKim
// SPDX-License-Identifier: AGPL-3.0-or-later

import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import { HOST_MANIFEST, SHARED_HOST_EXPORTS } from '../dist/index.js';

const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

test('manifest matches package.json name and version', () => {
  assert.equal(HOST_MANIFEST.packageName, pkg.name);
  assert.equal(HOST_MANIFEST.version, pkg.version);
  assert.equal(SHARED_HOST_EXPORTS.length, 9);
});

test('all listed host source files exist in src/host', () => {
  assert.equal(HOST_MANIFEST.sourceFileCount, HOST_MANIFEST.sourceFiles.length);
  for (const rel of HOST_MANIFEST.sourceFiles) {
    assert.equal(fs.existsSync(new URL(`../src/host/${rel}`, import.meta.url)), true, rel);
  }
});
