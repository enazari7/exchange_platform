import {writeFileSync} from 'fs';
for(const c of ['a','b','c']){let m;try{m=await import(`./${c}.mjs`)}catch(e){if(e.code==='ERR_MODULE_NOT_FOUND')continue;throw e}
for(const s of ['landing','customer','admin','settings'].filter(s=>m[s]))for(const l of (s==='landing'?['en','fa','tr']:['en','fa']))writeFileSync(new URL(`${c}-${s}-${l}.html`,import.meta.url),m[s](l));}
