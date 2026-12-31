// Usage: node build.mjs && node shoot.mjs [outputDir]
import {createRequire} from 'module';import {readdirSync,mkdirSync} from 'fs';import {fileURLToPath} from 'url';import path from 'path';
const {chromium}=createRequire(process.env.PLAYWRIGHT_FROM||import.meta.url)('playwright');
const here=path.dirname(fileURLToPath(import.meta.url)),out=process.argv[2]||path.join(here,'raw');mkdirSync(out,{recursive:true});
const b=await chromium.launch();
for(const [n,w,h] of [['desktop',1360,850],['tablet',834,1100],['mobile',390,844]])await Promise.all(readdirSync(here).filter(f=>f.endsWith('.html')).map(async f=>{
const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});await p.goto('file://'+path.join(here,f));await p.evaluate(()=>document.fonts.ready);
const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log('OVERFLOW',f,n,o);
await p.addStyleTag({content:'.bot{position:absolute!important}'});await p.screenshot({path:path.join(out,f.replace('.html',`-${n}.png`)),fullPage:true});await p.close()}));await b.close();
