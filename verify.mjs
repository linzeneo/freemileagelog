import { pages, base } from "./src/lib/pages.mjs";
import fs from "node:fs";
import assert from "node:assert/strict";
const read = (p) => fs.readFileSync("out/" + p, "utf8");
const titles = new Set(),
  descs = new Set();
const map = read("sitemap.xml");
for (const [s] of pages) {
  const h = read((s || "index") + ".html"),
    t = h.match(/<title>(.*?)<\/title>/)[1].replaceAll("&amp;", "&"),
    d = h.match(/name="description" content="([^"]+)/)[1];
  assert(
    t.length >= 50 && t.length <= 60 && d.length >= 125 && d.length <= 155,
  );
  const index = pages.findIndex(([slug]) => slug === s);
  if (index < 14) {
    const main = h.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1];
    const visible = main
      .replace(/<(script|style|select|button|pre)\b[^>]*>[\s\S]*?<\/\1>/g, " ")
      .replace(/<details[^>]*>([\s\S]*?<\/summary>)[\s\S]*?<\/details>/g, "$1")
      .replace(/<div class="printonly">[\s\S]*?<\/div>/g, " ")
      .replace(/<[^>]+>|&\w+;/g, " ");
    const words = visible.match(/[a-zA-Z]+(?:[’'-][a-zA-Z]+)*/g)?.length ?? 0;
    console.log(s || "/", words);
    assert(words >= 350, s + " needs more visible content");
    const faq = JSON.parse(
      h.match(/application\/ld\+json">(.*?)<\/script>/)[1],
    )["@graph"].find((x) => x["@type"] === "FAQPage").mainEntity;
    assert.equal(faq.length, index === 0 ? 8 : 4);
    for (const item of faq)
      for (const value of [item.name, item.acceptedAnswer.text])
        assert(
          main
            .replace(/<script[\s\S]*?<\/script>/g, "")
            .replaceAll("&amp;", "&")
            .replaceAll("&#x27;", "'")
            .includes(value),
          value,
        );
  }
  assert.equal(h.match(/<h1/g)?.length, 1);
  assert(h.includes('rel="canonical" href="' + base + s + '"'));
  assert(map.includes("<loc>" + base + s + "</loc>"));
  assert.equal(
    JSON.parse(h.match(/application\/ld\+json">(.*?)<\/script>/)[1])["@graph"]
      .length,
    5,
  );
  titles.add(t);
  descs.add(d);
}
assert.equal(titles.size, 18);
assert.equal(descs.size, 18);
assert.equal(map.match(/<loc>/g).length, 18);
for (const p of ["robots.txt", "ads.txt", "_headers", "404.html"])
  assert(read(p));
