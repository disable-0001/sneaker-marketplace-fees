// node build.mjs: writes docs/** and README.{de,fr,es,it,nl}.md from texts.mjs and data.csv.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import T from "./texts.mjs";
import { payout } from "./docs/payout.js";
const SITE = "https://disable-0001.github.io/sneaker-marketplace-fees/", REPO = "https://github.com/disable-0001/sneaker-marketplace-fees";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const html = (s) => esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

// { country: { "StockX|Level 1": [[150, 124], [250, 212], [500, 432]] } }; the first ten columns before "note" hold no commas
const DATA = {}, checked = {};
for (const line of readFileSync("data.csv", "utf8").trim().split(/\r?\n/).slice(1)) {
  const [c, m, v, price, pay, , , check, fx] = line.split(",");
  checked[m] = check; checked.fx = fx;
  (DATA[c] ??= {})[`${m}|${v}`] ??= [];
  if (pay) DATA[c][`${m}|${v}`].push([+price, +pay]);
}
const KEYS = Object.keys(DATA.ES), C = Object.keys(DATA);
const terms = (p) => { const k = (p[2][1] - p[0][1]) / (p[2][0] - p[0][0]); return { pct: 100 * (1 - k), fix: p[0][0] * k - p[0][1] }; };
writeFileSync("docs/data.js", `// Written by build.mjs from data.csv: country, marketplace and variant, [price, payout] in EUR.\nexport default ${JSON.stringify(DATA)};\n`);

const alts = Object.entries(T).map(([l, t]) => `<link rel="alternate" hreflang="${l}" href="${SITE}${t.dir}">`).join("\n") + `\n<link rel="alternate" hreflang="x-default" href="${SITE}">`;
for (const [l, t] of Object.entries(T)) {
  const up = t.dir ? "../" : "";
  const eur = (v) => new Intl.NumberFormat(l, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
  const pct = (v) => new Intl.NumberFormat(l, { style: "percent", maximumFractionDigits: 1 }).format(v / 100);
  const day = (d) => new Intl.DateTimeFormat(l, { dateStyle: "long", timeZone: "UTC" }).format(new Date(d));
  const site = (k) => { const [m, v] = k.split("|"); return `${m} (${t.vars[v]})`; };
  const vs = C.map((c) => {
    const s = terms(DATA[c]["StockX|Level 1"]), g = terms(DATA[c]["Alias / GOAT|Rating 90+"]), x = (s.fix - g.fix) / ((g.pct - s.pct) / 100);
    return [t.countries[c], `${pct(s.pct)} + ${eur(s.fix)} EUR`, `${pct(g.pct)} + ${eur(g.fix)} EUR`, x > 150 ? fill(t.below, { x: eur(x) }) : "StockX"];
  });
  const all = KEYS.map((k) => [site(k), ...C.map((c) => DATA[c][k].length ? eur(payout(DATA[c][k], 250)) : "–")]);
  const allHead = [t.market, ...C], check = fill(t.checked, { s: day(checked.StockX), g: day(checked["Alias / GOAT"]), e: day(checked.eBay), f: day(checked.fx) });
  const ld = [{ "@context": "https://schema.org", "@type": "WebApplication", name: t.title, url: SITE + t.dir, description: t.description, inLanguage: l, applicationCategory: "FinanceApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, creator: { "@type": "Organization", name: "RestocksAIO", url: "https://restock.gg/" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [[t.h1, t.short], ...t.faq].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }];
  const table = (head, rows, right) => `<div class="scroll"><table><tr>${head.map((x, i) => `<th${right && i ? ' class="n"' : ""}>${esc(x)}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((x, i) => `<td${right && i ? ' class="n"' : ""}>${esc(x)}</td>`).join("")}</tr>`).join("")}</table></div>`;
  const input = (name, text, ph) => `<label>${esc(text)}<input name="${name}" inputmode="decimal"${ph ? ` placeholder="${ph}"` : ""}></label>`;
  mkdirSync("docs/" + t.dir, { recursive: true });
  writeFileSync(`docs/${t.dir}index.html`, `<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<link rel="canonical" href="${SITE}${t.dir}">
${alts}
<link rel="stylesheet" href="${up}style.css">
<script type="application/ld+json">${json(ld)}</script>
</head>
<body>
<nav>${Object.entries(T).map(([k, o]) => k === l ? `<b>${o.name}</b>` : `<a href="${up}${o.dir || "./"}" lang="${k}" hreflang="${k}">${o.name}</a>`).join(" ")}</nav>
<main>
<h1>${esc(t.h1)}</h1>
<p>${esc(t.short)}</p>
<form id="f" onsubmit="return false">
<label>${esc(t.country)}<select name="country">${C.map((c) => `<option value="${c}"${c === ({ en: "GB" }[l] ?? l.toUpperCase()) ? " selected" : ""}>${esc(t.countries[c])}</option>`).join("")}</select></label>
<label>${esc(t.level)}<select name="level"><option>Level 1</option><option>Level 3</option></select></label>
${input("stockx", fill(t.price, { site: "StockX" }), "250")}
${input("goat", fill(t.price, { site: "GOAT" }), "255")}
${input("ebay", fill(t.price, { site: "eBay" }), "240")}
${input("post", t.post, "7")}
${input("wtn", fill(t.offer, { site: "WeTheNew" }), "210")}
${input("cost", t.cost, "")}
<button>${esc(t.go)}</button>
</form>
<div id="out" role="status"></div>
<p class="note">${esc(t.note)}</p>
<h2>${esc(t.vsT)}</h2>
${table(t.vsHead, vs)}
<h2>${esc(t.allT)}</h2>
${table(allHead, all, true)}
<p class="note">${esc(t.dash)} ${esc(t.table)} ${esc(check)}</p>
<h2>${esc(t.faqT)}</h2>
${t.faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${esc(a)}</p>`).join("\n")}
<ul>${t.calcs.map(([x, u]) => `<li><a href="${u}">${esc(x)}</a></li>`).join("")}</ul>
</main>
<footer><p>${html(t.who)} <a href="${REPO}${t.dir ? "/blob/main/" + t.readme : ""}">GitHub</a></p></footer>
<script type="module">
import DATA from "${up || "./"}data.js";
import { compare, number } from "${up || "./"}payout.js";
const M = ${json({ best: t.best, profit: t.profit, range: t.range, missing: t.missing, none: t.none })}, f = document.getElementById("f"), out = document.getElementById("out");
const eur = new Intl.NumberFormat("${l}", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const add = (tag, text, to = out) => { const e = document.createElement(tag); e.textContent = text; to.append(e); return e; };
const say = (s, o) => s.replace(/\\{(\\w+)\\}/g, (_, k) => o[k]);
f.addEventListener("submit", (e) => {
  e.preventDefault(); out.replaceChildren();
  const ask = { ["StockX|" + f.level.value]: f.stockx.value, "Alias / GOAT|Rating 90+": f.goat.value, "eBay|Business seller": f.ebay.value, "WeTheNew|Bank transfer": f.wtn.value };
  const r = compare(DATA[f.country.value], Object.fromEntries(Object.entries(ask).filter((x) => x[1].trim()).map(([k, v]) => [k, number(v)]))), cost = number(f.cost.value);
  for (const x of r.rows) if (x.site === "eBay") x.value -= number(f.post.value) ?? 0;
  r.rows.sort((a, b) => b.value - a.value);
  add("p", r.rows.length ? say(M.best, { site: r.rows[0].site, x: eur.format(r.rows[0].value) }) : M.none).className = "verdict";
  const dl = add("dl", "");
  for (const { site, value } of r.rows) { add("dt", site, dl); add("dd", eur.format(value) + " EUR" + (cost === null ? "" : " (" + M.profit + " " + eur.format(value - cost) + ")"), dl); }
  for (const { site, why } of r.skipped) add("p", say(M[why], { site })).className = "note";
});
</script>
</body>
</html>
`);
  if (l === "en") continue; // README.md is written by hand
  const row = (r) => `| ${r.join(" | ")} |`;
  writeFileSync(t.readme, `# ${t.h1}

${t.short}

**[${t.open}](${SITE}${t.dir})**

![${t.h1}](docs/img/${l}.png)

## ${t.vsT}

${row(t.vsHead)}
|---|---|---|---|
${vs.map(row).join("\n")}

## ${t.allT}

${row(allHead)}
|---|${C.map(() => "---:|").join("")}
${all.map(row).join("\n")}

${t.dash} ${t.table}

${check}

## ${t.faqT}

${t.faq.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}

${t.calcs.map(([x, u]) => `- [${x}](${u})`).join("\n")}

## ${t.other}

${Object.entries(T).filter(([k]) => k !== l).map(([, o]) => `[${o.name}](${o.readme})`).join(" · ")}

${t.who} [data.csv](data.csv)
`);
}
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.values(T).map((t) => `<url><loc>${SITE}${t.dir}</loc></url>`).join("\n")}\n</urlset>\n`);
