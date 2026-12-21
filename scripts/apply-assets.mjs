import fs from 'node:fs';
import sharp from 'sharp';
const A='assets',R='resources';
fs.mkdirSync(R,{recursive:true});
const map={'icon.png':'icon-only.png','icon-foreground.png':'icon-foreground.png','icon-background.png':'icon-background.png','splash.png':'splash.png','splash-dark.png':'splash-dark.png'};
for(const [a,r] of Object.entries(map)) if(fs.existsSync(`${A}/${a}`)){fs.copyFileSync(`${A}/${a}`,`${R}/${r}`);console.log('asset',a);}
if(fs.existsSync(`${A}/icon.png`)){
  for(const n of [192,512]) await sharp(`${A}/icon.png`).resize(n,n).png().toFile(`www/icon-${n}.png`);
  console.log('ikon PWA dibuat');
}
