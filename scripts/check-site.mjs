import {readFile,readdir,stat} from 'node:fs/promises';
import assert from 'node:assert/strict';
async function find(d='work-build'){let a=[];for(const e of await readdir(d,{withFileTypes:true})){const p=d+'/'+e.name;if(e.isDirectory())a.push(...await find(p));else if(e.name.endsWith('.html'))a.push(p);}return a;}
const files=await find();assert.equal(files.length,15);
for(const path of files){const html=await readFile(path,'utf8');assert.match(html,/<title>/);assert.match(html,/rel="canonical"/);assert.match(html,/rachelgan533@gmail.com/);assert.match(html,/8618982830537/);for(const [,url] of html.matchAll(/(?:href|src)="(\/custom-stubby-holder\/[^"?#]*)/g)){let target=decodeURIComponent(url.replace('/custom-stubby-holder/',''));if(target.endsWith('/')||!target)target+='index.html';await stat(target);}}
for(const f of ['index.html','quote/index.html']){const html=await readFile(f,'utf8');assert.match(html,/action="https:\/\/formsubmit.co\/rachelgan533@gmail.com"/);assert.equal((html.match(/<option[ >]/g)||[]).length,7);}
console.log('PASS: 15 routes, local links/assets, canonicals, contacts and both quote forms.');
