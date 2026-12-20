import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { selectIssue } from './insights-release.mjs';
const read = f=>readFileSync(f,'utf8');
const item=JSON.parse(read('src/content/insights-first-issue.json'));
const preview=process.argv.includes('--preview');
const qa=process.argv.includes('--qa');
const now=Date.now();
const visible=selectIssue(item,preview,now).length>0;
const fixture={...item,status:'draft',publishedAt:null};
assert.equal(selectIssue(fixture,false,now).length,0);
assert.equal(selectIssue(fixture,true,now).length,1);
assert.equal(selectIssue({...fixture,status:'published',publishedAt:new Date(now+86400000).toISOString()},false,now).length,0);
assert.equal(selectIssue({...fixture,status:'published',publishedAt:new Date(now-86400000).toISOString()},false,now).length,1);
const files=readdirSync('dist',{recursive:true}).filter(x=>/\.(html|xml|js|json|map)$/.test(x));
const pages=files.filter(x=>x.endsWith('index.html'));
assert.equal(pages.length,visible?26:24);
const xml=read('dist/sitemap.xml');
assert.equal((xml.match(/<loc>/g)||[]).length,pages.length);
for(const p of pages){
 const html=read('dist/'+p);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,p);
 assert.equal(html.includes('noindex'),preview,p);
 assert(xml.includes('<loc>https://bureau.radarexec.ru/'+p.replace(/index.html$/,'')+'</loc>'),p);
}
for(const f of files){
 const s=read('dist/'+f);
 assert(!/sales-and-delivery-capacity|Отдел продаж ждёт 20 новых клиентов|Sales expects 20 new clients|Дурманов|Durmanov|Стройкомбината/.test(s),f);
 if(!visible)for(const lang of ['ru','en']) assert(!s.includes(item[lang].split('\n')[0]),f);
}
for(const prefix of ['','en/']){
 const page='dist/'+prefix+'insights/'+item.slug+'/index.html';
 assert.equal(existsSync(page),visible);
 assert.equal(read('dist/'+prefix+'index.html').includes('/insights/'+item.slug+'/'),visible);
 if(visible){
 const h=read(page);
 assert.equal((h.match(/class="review-tile"/g)||[]).length,4);
 assert(h.includes('/'+prefix+'practices/strategy-facilitation/#team-alignment'));
 assert(h.includes('<blockquote'));
 if(!preview)assert(h.includes('"datePublished":"'+item.publishedAt+'"'));
 }
}
assert.equal(existsSync('dist/CNAME'),!preview);
assert.equal(existsSync('dist/_headers'),preview);
assert.equal(read('dist/robots.txt').includes('Disallow: /'),preview);
if(!preview&&!qa){
 assert(visible && item.status==='published','Issue approval and publication date required for the full release');
 for(const f of ['privacy-policy.html','consent.html'])assert(!/Проект редакции|для согласования на тестовом сайте|noindex/i.test(read('dist/'+f)),f+' still in review');
}
console.log('PASS',pages.length,'pages',preview?'preview':qa?'isolated QA':'release');
