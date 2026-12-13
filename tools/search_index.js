// Builds map/search.json from every <page>/visual/index.html (study + chart headlines). Run: node tools/search_index.js
const fs = require("fs"), vm = require("vm"), out = [];
for (const d of fs.readdirSync(".")) {
  const f = d + "/visual/index.html"; if (!fs.existsSync(f)) continue;
  const m = fs.readFileSync(f, "utf8").match(/window\.VMAP\s*=\s*(\{[\s\S]*?\});?\s*<\/script>/); if (!m) continue;
  const V = vm.runInNewContext("(" + m[1] + ")");
  for (const n of V.nodes) out.push({ p: d, st: V.title, id: n.id, t: n.title || n.short || "", s: n.sub || "" });
}
fs.writeFileSync("map/search.json", JSON.stringify(out));
console.log(out.length, "entries");
