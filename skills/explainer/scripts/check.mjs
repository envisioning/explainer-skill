#!/usr/bin/env node
// Checks the rules a script can check. Usage: node check.mjs <file.html> [...]
import { readFileSync } from "node:fs";

const files = process.argv.slice(2);
if (!files.length) {
	console.error("usage: node check.mjs <file.html> [...]");
	process.exit(2);
}
let bad = 0;
for (const file of files) {
	const html = readFileSync(file, "utf8");
	const cycles = html.match(/\bcycle\(\s*\d+\s*\)/g) ?? [];
	const p = [
		[/dasharray/i.test(html), "dashed line (dasharray)"],
		[/<b[\s>]|<strong[\s>]/i.test(html), "bold text"],
		[/\u2014/.test(html), "em dash"],
		[!/kit\.css/.test(html), "does not load kit.css"],
		[!/kit\.js/.test(html), "does not load kit.js"],
		[!/viewBox="0 0 680 250"/.test(html), 'svg viewBox is not "0 0 680 250"'],
		[!/<h3[\s>]/i.test(html), "no h3 headline"],
		[!/class="cap"/.test(html), "no caption (p.cap)"],
		[cycles.length !== 1, "needs exactly one cycle(n) call"],
		[cycles.length === 1 && !/\((\s*)(540|1080)(\s*)\)/.test(cycles[0]), "one cycle is cycle(540) or cycle(1080): 15 or 30 seconds"],
		[!/^\s*<!doctype html>/i.test(html), "not a full HTML document"],
	].filter(([hit]) => hit);
	console.log(p.length ? `${file}\n${p.map(([, m]) => `  ${m}`).join("\n")}` : `${file}: ok`);
	bad += p.length;
}
process.exit(bad ? 1 : 0);
