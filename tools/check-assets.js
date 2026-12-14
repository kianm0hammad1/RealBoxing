#!/usr/bin/env node
/* Shows which photos/videos are in place and which are still missing.  Usage: node tools/check-assets.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/config.js'), 'utf8'), ctx);
const A = ctx.window.RB_CONFIG.assets;
let have = 0, missEss = [], missOpt = [];
Object.keys(A).forEach((k) => {
  const a = A[k]; const f = path.join(root, a.kind === 'video' ? 'videos' : 'images', a.file);
  if (fs.existsSync(f)) have++; else (a.essential ? missEss : missOpt).push((a.kind === 'video' ? 'videos/' : 'images/') + a.file + '   — ' + a.section);
});
console.log('In place: ' + have + ' of ' + Object.keys(A).length);
console.log('\nMISSING — essential (' + missEss.length + '):\n  ' + (missEss.join('\n  ') || 'none'));
console.log('\nMISSING — optional (' + missOpt.length + '):\n  ' + (missOpt.join('\n  ') || 'none'));
