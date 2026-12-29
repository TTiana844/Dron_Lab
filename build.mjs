// Zloží index.html zo src/index.template.html, api/_dron.js a api/_grade.js (rovnaký výpočet ako na serveri).
// Spusti po každej zmene _dron.js:  node build.mjs
import { readFileSync, writeFileSync } from "node:fs";
const dron = readFileSync("api/_dron.js", "utf8").replace(/^export /gm, "");
const grade = readFileSync("api/_grade.js", "utf8").replace(/^export /gm, "");
const tpl = readFileSync("src/index.template.html", "utf8");
if (!tpl.includes("/*__DRON__*/")) throw new Error("V šablóne chýba /*__DRON__*/");
if (!tpl.includes("/*__GRADE__*/")) throw new Error("V šablóne chýba /*__GRADE__*/");
writeFileSync("index.html", tpl.replace("/*__DRON__*/", () => dron).replace("/*__GRADE__*/", () => grade));
console.log("index.html hotový (" + Math.round(tpl.length / 1024) + " kB šablóna + _dron.js)");
