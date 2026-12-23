import { readFileSync } from "node:fs";
const xml = readFileSync("/c/Users/Beast/sitemap.xml", "utf8");
const m = /<loc>([^<]+)<\/loc>/g;
const urls = [...xml.matchAll(m)].map((a) => a[1]);
console.log("loc count:", urls.length);
console.log(urls.every((u) => u.startsWith("https://www.gurujiprints.bond/")) ? "ALL_URLS_WWW: yes" : "ALL_URLS_WWW: NO");
console.log("XML chars:", xml.length);
console.log("URLs:");
urls.forEach((u) => console.log("  " + u));
