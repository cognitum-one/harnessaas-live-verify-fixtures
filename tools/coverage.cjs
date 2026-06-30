#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const SRC = path.join(__dirname, '..', 'src', 'calc.js');
const TEST_DIR = path.join(__dirname, '..', 'test');
const srcText = fs.readFileSync(SRC, "utf8");
const fnNames = [...srcText.matchAll(/^function (\w+)\(/gm)].map((m) => m[1]);
const testFiles = fs.readdirSync(TEST_DIR).filter((f) => f.endsWith('.test.js'));
const rawTestText = testFiles.map((f) => fs.readFileSync(path.join(TEST_DIR, f), 'utf8')).join('\n');
// Drop require()/import lines so a destructured-but-uncalled import is not miscounted as 'covered'.
const callableText = rawTestText.split('\n').filter((l) => !/require\(/.test(l) && !/^\s*import\b/.test(l)).join('\n');
const total = fnNames.length;
const covered = fnNames.filter((name) => new RegExp('\\b' + name + '\\s*\\(').test(callableText)).length;
const pct = total === 0 ? 100 : (covered / total) * 100;
const report = { total: { lines: { total, covered, pct } }, "src/calc.js": { lines: { total, covered, pct } } };
process.stdout.write(JSON.stringify(report));
