const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'dist');
const files = [
  'index.html', 'app.js', 'refinements.js', 'style.css', 'design-two.css',
  'refinements.css', 'featured-image.css', 'assets/mcc-logo-transparent.png',
  'assets/pantry.png', 'assets/prayer.png', 'assets/church-welcome.png', 'assets/asset-notes.txt'
];
for (const file of files) {
  const target = path.join(out, 'mcc-mockup', file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(path.join(root, 'mcc-mockup', file), target);
}
for (const file of ['index.html','app.html','yellow.css','yellow.js','staff.js']) {
  const target=path.join(out,'design-yellow',file);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(path.join(root,'design-yellow',file),target);
}
fs.copyFileSync(path.join(root, 'brief-extracted.txt'), path.join(out, 'brief-extracted.txt'));
fs.writeFileSync(path.join(out, 'index.html'), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=./design-yellow/app.html"><title>MCC Church App</title></head><body><a href="./design-yellow/app.html">Open the MCC Church App preview</a></body></html>');
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log('Review build ready in dist/');
