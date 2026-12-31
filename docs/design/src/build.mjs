import {writeFileSync} from 'fs';import {S} from './phoenix.mjs';
for(const s of Object.keys(S))for(const l of s==='home'?['en','fa','tr']:['en','fa'])for(const th of ['dark','light'])writeFileSync(new URL(`${s}-${l}-${th}.html`,import.meta.url),S[s](l,th));
