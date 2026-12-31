// Renders the static mockups. Usage: node build.mjs && node shoot.mjs
import {createRequire} from 'module';import {readdirSync} from 'fs';import {fileURLToPath} from 'url';import path from 'path';
const {chromium}=createRequire(process.env.PLAYWRIGHT_FROM||import.meta.url)('playwright');
const here=path.dirname(fileURLToPath(import.meta.url));const b=await chromium.launch();
const files=readdirSync(here).filter(f=>f.endsWith('.html')&&(!process.argv[2]||f.startsWith(process.argv[2])));
await Promise.all(files.map(async f=>{for(const [n,w] of [['desktop',1440],['mobile',390]]){const p=await b.newPage({viewport:{width:w,height:w===390?844:900},deviceScaleFactor:2});await p.goto('file://'+path.join(here,f));await p.evaluate(()=>document.fonts.ready);
const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log('OVERFLOW',f,n,o);
await p.addStyleTag({content:'.dock,.bot{position:absolute!important}body{position:relative}'});
await p.screenshot({path:path.join(here,'../screens',f.replace('.html',`-${n}.png`)),fullPage:true});await p.close()}}));await b.close();
