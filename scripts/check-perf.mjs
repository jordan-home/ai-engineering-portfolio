import assert from 'node:assert/strict';
import {existsSync,readFileSync,statSync} from 'node:fs';
const html=readFileSync('index.html','utf8');
assert.ok(!/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(html), 'External render-blocking font URL reintroduced');
for(const name of ['inter-latin','jetbrains-mono-latin']){
 const f='fonts/'+name+'.woff2';
 assert.ok(existsSync(f)&&readFileSync(f).subarray(0,4).toString()==='wOF2', f);
 assert.ok(statSync(f).size<65*1024,f+' oversized');
 assert.ok(html.includes('href="./'+f+'"')&&html.includes("url('./"+f+"')"));
}
for(const f of ['inter-license.txt','jetbrains-mono-license.txt']) assert.ok(readFileSync('fonts/'+f,'utf8').includes('SIL Open Font License'));
assert.ok(html.includes("if ('IntersectionObserver' in window") && html.includes('prefers-reduced-motion'));
console.log('Portfolio performance and asset guardrails pass');
