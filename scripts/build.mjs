import {mkdir,readFile,writeFile,copyFile,rm} from 'node:fs/promises';
import path from 'node:path';
import {paths,brand} from '../src/data.js';

const root=process.cwd(),out=path.join(root,'dist');
const basePath=process.env.SITE_BASE_PATH||'/';
const buildId=process.env.SITE_BUILD_ID||'local';
const siteOrigin=(process.env.SITE_CANONICAL_ORIGIN||brand.domain).replace(/\/$/,'');
await rm(out,{recursive:true,force:true});
await mkdir(out,{recursive:true});
for(const f of ['app.js','styles.css','src/data.js']){
  const dest=path.join(out,f);await mkdir(path.dirname(dest),{recursive:true});
  if(f==='app.js'){
    const source=await readFile(path.join(root,f),'utf8');
    await writeFile(dest,source.replace("'./src/data.js'",`'./src/data.js?build=${buildId}'`));
  }else await copyFile(path.join(root,f),dest);
}
await copyFile(path.join(root,'public/favicon.svg'),path.join(out,'favicon.svg'));
const index=await readFile(path.join(root,'index.html'),'utf8');
const urls=[];
for(const page of paths){
  const dest=path.join(out,page.path);await mkdir(path.dirname(dest),{recursive:true});
  const canonical=`${siteOrigin}/${page.path}`;
  const jsonLd=JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:brand.name,url:siteOrigin,telephone:brand.phone,email:brand.email,sameAs:brand.socials.map(x=>x[1]),address:{'@type':'PostalAddress',addressLocality:'New York',addressRegion:'NY',addressCountry:'US'}});
  const breadcrumb=JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:siteOrigin},{'@type':'ListItem',position:2,name:page.title,item:canonical}]});
  const html=index.replace('<base href="/">',`<base href="${escapeHtml(basePath)}">`).replace('href="styles.css"',`href="styles.css?build=${escapeHtml(buildId)}"`).replace('src="app.js"',`src="app.js?build=${escapeHtml(buildId)}"`).replace('<title>AtlasPoint Digital — Business Growth & Technology</title>',`<title>${escapeHtml(page.title)} | AtlasPoint Digital</title>`)
    .replace('<meta name="description" content="More customers. Less manual work. Better business.">',`<meta name="description" content="${escapeHtml(page.description)}">\n<meta name="site-origin" content="${siteOrigin}"><meta property="og:type" content="website"><meta property="og:site_name" content="AtlasPoint Digital"><meta property="og:title" content="${escapeHtml(page.title)}"><meta property="og:description" content="${escapeHtml(page.description)}"><meta property="og:url" content="${canonical}"><meta name="twitter:card" content="summary"><link rel="canonical" href="${canonical}"><script type="application/ld+json">${jsonLd}</script><script type="application/ld+json">${breadcrumb}</script>`)
    .replace('<div id="site"></div>','<div id="site"><main id="main" class="wrap" style="padding:4rem 0"><h1>'+escapeHtml(page.title)+'</h1><p>'+escapeHtml(page.description)+'</p><p>Enable JavaScript to use the interactive version of this page. <a href="index.html">Open AtlasPoint Digital.</a></p></main></div>');
  await writeFile(dest,html);urls.push(canonical);
}
await writeFile(path.join(out,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+siteOrigin+'/sitemap.xml\n');
await writeFile(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile(path.join(out,'404.html'),index.replace('<base href="/">',`<base href="${escapeHtml(basePath)}">`).replace('<title>AtlasPoint Digital — Business Growth & Technology</title>','<title>Page not found | AtlasPoint Digital</title>').replace('<div id="site"></div>','<div id="site"><main id="main" class="wrap" style="padding:5rem 0"><h1>We couldn’t find that page.</h1><p>Check the link or return to the home page.</p><a class="btn primary" href="index.html">Go to AtlasPoint Digital</a></main></div>'));
console.log(`Built ${paths.length} independent HTML routes into dist/`);
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
