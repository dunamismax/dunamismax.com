import assert from 'node:assert/strict';
const base=process.env.TEST_BASE_URL ?? 'http://127.0.0.1:4321';
const outage=process.env.TEST_OUTAGE === '1';
const populated=process.env.TEST_POPULATED === '1';
let checks=0;
function check(value: unknown, message: string) {assert.ok(value,message);checks++;}
const pageText: Record<string,string>={'/':'nine public websites, one development preview','/services':'A finished website for $250. Hosting and domain for $10 a month.','/about':'SvelteKit and TypeScript web development','/projects':'Self-hosted software, apps, websites, and open-source courses.','/contact':'dunamismax@tutamail.com'};
for(const [path,text] of Object.entries(pageText)) {
 const res=await fetch(base+path);const html=await res.text();check(res.status===200,path+' status');check(html.includes(text),path+' copy');check((html.match(/<h1[ >]/g)??[]).length===1,path+' heading');check(html.includes('id="main-content"')&&html.includes('href="#main-content"'),path+' landmarks');check(!/<script| on[a-z]+=|javascript:|style=/i.test(html),path+' no scripts or inline styles');check(html.includes('rel="canonical" href="https://dunamismax.com'+path+'"'),path+' canonical');check(html.includes('property="og:title"')&&html.includes('name="twitter:card"'),path+' metadata');check(html.includes('/feed.xml')&&html.includes('/manifest.webmanifest'),path+' feed and manifest');check(html.includes('<p>© Stephen Sawyer.</p>'),path+' footer has no year to drift');check(!/game servers|Go and Python|Alembic/.test(html),path+' no stale project claims');
 // The artwork is decorative, inline and self-contained on each rendered page.
 check((html.match(/class="brand-mark"/g) ?? []).length === 2, path+' header and footer marks');
 check(html.includes(path === '/' ? 'class="stack-diagram"' : 'class="page-plate"'), path+' illustration');
 check(!/<svg\b(?![^>]*aria-hidden="true")|<image\b|<img\b/i.test(html), path+' decorative SVG only');
 const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
 check(new Set(ids).size === ids.length, path+' unique element IDs');
 for (const [,id] of html.matchAll(/(?:href="#|url\(#)([\w-]+)/g)) check(ids.includes(id),path+' fragment '+id);
 // The offer (BUILD D-10) is quoted the same way wherever a price appears.
 if(path==='/'||path==='/services') {check(html.includes('$250')&&html.includes('$10 a month')&&html.includes('$15 or less'),path+' offer');check(!/\$\{|\$undefined|\$NaN/.test(html),path+' prices rendered');}
 if(path==='/about') {check((html.match(/class="timeline-item"/g)??[]).length===5,'work history roles');check(html.includes('href="/resume.pdf"')&&html.includes('download="Stephen_Sawyer_Resume.pdf"'),'résumé download link');}
 if(path==='/projects') {check((html.match(/class="project-card__name"/g)??[]).length===10,'project count');for(const term of ['OwnRMM','https://ownrmm.com','vincentsawyer.org','https://vincentsawyer.org','https://apps.apple.com/us/app/vincent-sawyer/id6842443242','Apologetics','https://apologetics.page','https://github.com/dunamismax/apologetics','RiverMind Poker','Rust From The Ground Up','https://rustfromthegroundup.com','dunamismax.com','Day by Word','go-web-server','MTG Card Bot','C From The Ground Up','https://apps.apple.com/us/app/day-by-word/id6829425132','project-card--featured']) check(html.includes(term),term);
  // Only projects with public GitHub source get a card (owner, 2026-12-04 and 2026-12-11),
  // except vincentsawyer.org (owner, 2026-12-15), which never links to its private source.
  check(!html.includes('github.com/dunamismax/vincentsawyer'),'no link to the private vincentsawyer.org source');
  for(const term of ['Redemption Paid in Full','Imaging Services','RustDesk remote support','Server backup','Dynamic DNS','Private source','0xvane','LucidPACS','FeltPrep','FileFerry','HollerKey','Dunamis Status','Field Cadence']) check(!html.includes(term),'no private or retired project: '+term);}
 if(path==='/') {check((html.match(/class="project-card__name"/g)??[]).length===6,'featured count');for(const id of ['ownrmm','rivermind-poker','rust-from-the-ground-up','day-by-word','vincent-sawyer','c-from-the-ground-up']) check(html.includes('id="'+id+'"'),'featured '+id);}
 const head=await fetch(base+path,{method:'HEAD'});check(head.status===200&&(await head.text())==='',path+' HEAD');
}
for(const path of ['/missing','/.env','/.git/config','/database/schema.sql','/database/baseline-catalog.json','/drizzle/meta/_journal.json','/drizzle/0000_baseline.sql','/src/routes/about/+page.svelte','/src/app.css','/node_modules/pg/package.json','/dist/web/handler.js','/_app/version.json','/storage/drafts/test.txt','/index.php','/js/theme.js','/blog/Invalid','/blog/'+'a'.repeat(181),'/blog?page=0','/blog?page=no','/blog?page=100001']) {
 const res=await fetch(base+path);const html=await res.text();check(res.status===404,path+' private/invalid 404');check(!html.includes('rel="canonical"'),path+' error canonical');check(res.headers.get('x-robots-tag')==='noindex',path+' noindex');
}
for(const path of ['/blog','/feed.xml','/blog/synthetic-public-0']) {const res=await fetch(base+path);check(res.status===(outage?503: path==='/blog/synthetic-public-0'&&!populated?404:200),path+' database behavior');if(outage) check(res.headers.get('retry-after')==='60',path+' retry');}
// Readiness: a real database query; the deploy passes TEST_REVISION to pin the release being checked.
{const res=await fetch(base+'/healthz');const health=await res.json() as {status?: string; revision?: string; database?: string};check(res.status===(outage?503:200),'/healthz status');check(health.status===(outage?'unavailable':'ok')&&health.database===(outage?'unavailable':'ok'),'/healthz database');if(process.env.TEST_REVISION) check(health.revision===process.env.TEST_REVISION,'/healthz revision');}
const home=await (await fetch(base+'/')).text();if(outage) check(home.includes('Build logs and server notes.')&&!home.includes('No posts yet.'),'honest home outage');
for(const [path,type] of [['/healthz','application/json'],['/feed.xml','application/xml'],['/robots.txt','text/plain'],['/manifest.webmanifest','application/manifest+json'],['/css/site.css','text/css'],['/icon.svg','image/svg+xml'],['/resume.pdf','application/pdf']]) {
 const res=await fetch(base+path);if(path==='/feed.xml'&&outage)continue;check(res.headers.get('content-type')?.includes(type!),path+' content type');
}
{
 const icon = await (await fetch(base+'/icon.svg')).text();
 check(icon.includes('<path') && !/<(?:text|script|image)\b|href=| on[a-z]+=/i.test(icon), 'self-contained vector mark');
}
// The résumé is a real PDF of a sane size, not an error page saved under its name.
{const res=await fetch(base+'/resume.pdf');const bytes=Buffer.from(await res.arrayBuffer());check(res.status===200&&bytes.subarray(0,5).toString('latin1')==='%PDF-'&&bytes.length>20000&&bytes.length<1000000,'résumé PDF');}
{const manifest=await (await fetch(base+'/manifest.webmanifest')).text();check(manifest.includes('Websites for $250 to build and $10 a month for hosting and a domain')&&!manifest.includes('game servers'),'manifest description');}
if(!outage) {const feed=await (await fetch(base+'/feed.xml')).text();check(feed.includes('Websites for $250 to build and $10 a month for hosting and a domain')&&!feed.includes('game servers'),'feed description');}
for(const path of ['/','/blog','/feed.xml','/healthz']) {const res=await fetch(base+path,{method:'POST'});check(res.status===405&&res.headers.get('allow')==='GET, HEAD',path+' methods');}
// Pinned independently of src/lib/http.ts: every response class (SSR, prerendered, static, error, refused method) carries them.
const security: Record<string,string>={'content-security-policy':"default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",'x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','permissions-policy':'camera=(), microphone=(), geolocation=()'};
const brief='public, max-age=300, must-revalidate';
const cache: Record<string,string>={'/':'no-store','/about':'no-store','/projects':'no-store','/services':'no-store','/blog':'no-store','/feed.xml':'no-store','/healthz':'no-store','/missing':'no-store','/css/site.css':brief,'/robots.txt':brief,'/manifest.webmanifest':brief,'/resume.pdf':brief,'/icon.svg':'public, max-age=86400'};
for(const [path,policy] of Object.entries(cache)) {const res=await fetch(base+path);for(const [name,value] of Object.entries(security)) check(res.headers.get(name)===value,path+' '+name);check(res.headers.get('cache-control')===policy,path+' cache policy');}
{const res=await fetch(base+'/',{method:'DELETE'});for(const [name,value] of Object.entries(security)) check(res.headers.get(name)===value,'refused method '+name);check(res.headers.get('cache-control')==='no-store'&&res.headers.get('x-robots-tag')==='noindex','refused method is uncached and unindexed');}
if(populated&&!outage) {
 const page2=await (await fetch(base+'/blog?page=2')).text();check(page2.includes('Page 2 of 3')&&page2.includes('https://dunamismax.com/blog?page=2'),'pagination metadata');
 check((await fetch(base+'/blog?page=4')).status===404,'past last page');
 // Post titles are headings and dates are machine-readable, on /blog and in Home's latest card.
 const blog=await (await fetch(base+'/blog')).text();const cards=(blog.match(/class="post-card"/g)??[]).length;
 check(cards===10&&(blog.match(/<h2 class="post-card__title">/g)??[]).length===cards,'one h2 per post card');check((blog.match(/<h1[ >]/g)??[]).length===1,'/blog heading');
 check((await (await fetch(base+'/blog/synthetic-public-3')).text()).match(/<h1[ >]/g)?.length===1,'post heading');
 const latest=/<a href="\/blog\/[^"]+" class="latest-card">[\s\S]*?<\/a>/.exec(await (await fetch(base+'/')).text())?.[0]??'';check(/<time datetime="\d{4}-\d{2}-\d{2}">/.test(latest),'latest card time');
 for(const slug of ['synthetic-draft','synthetic-future']) check((await fetch(base+'/blog/'+slug)).status===404,'private '+slug);
 const feed=await (await fetch(base+'/feed.xml')).text();check((feed.match(/<item>/g)??[]).length===20,'RSS limit');check(!feed.includes('synthetic-draft')&&!feed.includes('synthetic-future'),'RSS privacy');
}
console.log(`Passed ${checks} HTTP checks (${outage?'outage':populated?'populated':'empty'}).`);
