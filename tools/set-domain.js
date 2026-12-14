#!/usr/bin/env node
/* Usage: node tools/set-domain.js https://www.your-domain.com
   Replaces the placeholder domain in every page, sitemap.xml, robots.txt and js/config.js. */
const fs = require('fs'), path = require('path');
const arg = process.argv[2];
if (!arg || !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(arg)) { console.error('Give the full https origin without a trailing slash, e.g. https://www.realboxing.ae'); process.exit(1); }
const root = path.join(__dirname, '..');
const files = fs.readdirSync(root).filter((f) => /\.(html|xml|txt)$/.test(f)).concat(['js/config.js']);
let n = 0;
files.forEach((f) => {
  const p = path.join(root, f); const s = fs.readFileSync(p, 'utf8');
  const t = s.split('realboxing.club').join(arg);
  if (t !== s) { fs.writeFileSync(p, t); n++; console.log('updated', f); }
});
console.log(n ? 'Done.' : 'Nothing to replace — domain may already be set.');
