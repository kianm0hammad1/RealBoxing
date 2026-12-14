#!/usr/bin/env node
/* Regenerates ASSETS-GUIDE.md from js/config.js.  Usage: node tools/make-assets-guide.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/config.js'), 'utf8'), ctx);
const A = ctx.window.RB_CONFIG.assets;
const rows = Object.keys(A).map((k) => Object.assign({ key: k }, A[k]));
const order = ['Site-wide', 'Home', 'Home + Our Fighters', 'Home + Coaching & Pricing', 'Home + Our Clients', 'About Waleed', 'Our Fighters', 'Fighter profile page', 'Our Clients'];
const pages = Array.from(new Set(rows.map((r) => r.page))).sort((a, b) => (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99);
let md = `# ASSETS GUIDE — REAL BOXING\n\n*Generated from \`js/config.js\` (${rows.length} slots). Re-run \`node tools/make-assets-guide.js\` after changing the asset registry.*\n\n` +
`## How it works\n\n1. Export the photograph or video using the exact **filename** below.\n2. Put photographs in \`/images\` and videos in \`/videos\`.\n3. Reload the site. The real file replaces its placeholder automatically — no code changes.\n\n` +
`- Layouts are fixed to the **aspect ratio** shown. Photos with a different ratio are cropped to fill (\`object-fit: cover\`), so keep the subject away from the edges.\n- Recommended sizes are minimums; export photos as JPG (quality 80–85) and keep each under ~400 KB where possible. Hero video under ~8 MB.\n` +
`- **Essential** = the page looks unfinished without it. **Optional** = the layout works without it, but the real asset improves the page.\n- Only use photographs and footage that REAL BOXING owns or has written permission to publish. Client, fighter and testimonial media require the person's approval.\n- No stock, AI-generated or internet images are used anywhere on this site.\n` +
`- For many files, you can switch \`site.assetMode\` to \`'manifest'\` in \`js/config.js\` and list live keys in \`liveAssets\` to avoid the browser looking for missing files.\n\n`;
const ess = rows.filter((r) => r.essential).length;
md += `**Totals:** ${rows.length} slots — ${ess} essential, ${rows.length - ess} optional; ${rows.filter((r) => r.kind === 'video').length} videos.\n\n`;
pages.forEach((p) => {
  md += `## ${p}\n\n| Filename | Section | Required content | Orientation | Ratio | Recommended size | Duration | Priority |\n|---|---|---|---|---|---|---|---|\n`;
  rows.filter((r) => r.page === p).forEach((r) => {
    md += `| \`${r.kind === 'video' ? 'videos' : 'images'}/${r.file}\` | ${r.section} | ${r.instruction.replace(/\|/g, '/')} | ${r.orientation} | ${r.ratio} | ${r.minRes} | ${r.duration || '—'} | ${r.essential ? '**Essential**' : 'Optional'} |\n`;
  });
  md += '\n';
});
md += `## Logo files\n\nAlready in \`images/\` (the client's logo): \`logo.png\`, \`logo-192.png\`, \`logo-96.png\`, \`favicon-64.png\`, \`apple-touch-icon.png\`, \`og-default.jpg\`. See README → "The logo".\n`;
fs.writeFileSync(path.join(root, 'ASSETS-GUIDE.md'), md);
console.log('ASSETS-GUIDE.md written (' + rows.length + ' slots)');
