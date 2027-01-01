import {writeFileSync} from 'fs';import {S as A} from './phoenix.mjs';import {O} from './ops.mjs';
const S={...A,...O};
for(const s of Object.keys(S))for(const l of s==='home'||O[s]?['en','fa','tr']:['en','fa'])for(const th of ['dark','light'])writeFileSync(new URL(`${s}-${l}-${th}.html`,import.meta.url),S[s](l,th));
