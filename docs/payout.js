// What a seller keeps: a straight line between the published prices of 150, 250 and 500 EUR.
export const number = (s) => { const t = s.trim().replace(/\s|€/g, ""), v = +(/[.,]\d{3}$/.test(t) ? t.replace(/[.,]/g, "") : t.replace(",", ".")); return t && Number.isFinite(v) ? v : null; };
export function payout(points, price) {
  const i = price > points[1][0] ? 1 : 0, [[a, x], [b, y]] = [points[i], points[i + 1]];
  return Math.round((x + (y - x) * (price - a) / (b - a)) * 100) / 100;
}
export function compare(data, prices) {
  const rows = [], skipped = [];
  for (const [key, price] of Object.entries(prices)) {
    const site = key.split("|")[0].replace("Alias / GOAT", "GOAT / Alias"), points = data[key];
    if (!points.length) skipped.push({ site, why: "missing" });
    else if (price === null || price < points[0][0] || price > points[2][0]) skipped.push({ site, why: "range" });
    else rows.push({ site, value: payout(points, price) });
  }
  return { rows: rows.sort((a, b) => b.value - a.value), skipped };
}
