import { readFileSync } from 'node:fs';
const read = name => JSON.parse(readFileSync(new URL('../src/content/'+name+'.json',import.meta.url),'utf8'));
export function selectIssue(issue,preview,now) {
  if (!issue.ru?.trim() || !issue.en?.trim() || !/^[a-z0-9-]+$/.test(issue.slug)) throw Error('Invalid bilingual issue');
  if (issue.status==='draft') return preview ? [issue] : [];
  if (issue.status!=='published' || !issue.publishedAt || !Number.isFinite(Date.parse(issue.publishedAt))) throw Error('Missing publication date');
  return Date.parse(issue.publishedAt)<=now ? [issue] : [];
}
export const issues=selectIssue(read('insights-first-issue'),process.env.BUREAU_NOINDEX==='1',Number(process.env.BUREAU_BUILD_TIME || Date.now()));
export const materials=read('insights-materials');
if(!issues.length) for(const lang of ['ru','en']) {
  materials[lang].heading='RADAR Insights';
  materials[lang].description='';
  materials[lang].chart={title:'',steps:[]};
}
