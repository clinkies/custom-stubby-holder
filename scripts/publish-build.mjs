import {cp,mkdir,writeFile,readFile,readdir} from 'node:fs/promises';
import {polishArrows} from './ui-icons.mjs';
async function refine(dir) { for (const item of await readdir(dir,{withFileTypes:true})) { const path=dir+'/'+item.name; if(item.isDirectory()) await refine(path); else if(item.name.endsWith('.html')) await writeFile(path,polishArrows(await readFile(path,'utf8'))); } }
await refine('work-build');
await cp('work-build','.',{recursive:true});
await writeFile('.nojekyll','');
const base='https://clinkies.github.io/custom-stubby-holder/';
async function find(dir='work-build'){let paths=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=dir+'/'+e.name;if(e.isDirectory())paths.push(...await find(p));else if(e.name==='index.html')paths.push(p.replace('work-build/','').replace('index.html',''));}return paths;}
const paths=(await find()).filter(p=>p!=='thanks/');
await writeFile('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>'+base+p+'</loc></url>').join('')+'</urlset>');
console.log('Published '+paths.length+' generated routes; sitemap.xml written.');
