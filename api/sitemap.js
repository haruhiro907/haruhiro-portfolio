// Dynamic sitemap: built from posts/index.json so new articles appear automatically.
const SITE = "https://haruhiroportfolio.vercel.app";
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));}
module.exports = async (req,res)=>{
  let posts=[];
  try{
    const r=await fetch(SITE+"/posts/index.json",{cache:"no-cache"});
    if(r.ok){const j=await r.json();posts=j.posts||j;}
  }catch(e){}
  const urls=[
    {loc:SITE+"/",changefreq:"weekly",priority:"1.0"},
    {loc:SITE+"/blog/",changefreq:"weekly",priority:"0.8"},
    ...posts.map(p=>({loc:SITE+"/blog/"+p.slug+"/",lastmod:p.date,changefreq:"monthly",priority:"0.7"}))
  ];
  const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
    urls.map(u=>"  <url><loc>"+esc(u.loc)+"</loc>"+(u.lastmod?"<lastmod>"+esc(u.lastmod)+"</lastmod>":"")+"<changefreq>"+u.changefreq+"</changefreq><priority>"+u.priority+"</priority></url>").join("\n")+
    "\n</urlset>\n";
  res.setHeader("Content-Type","application/xml; charset=utf-8");
  res.setHeader("Cache-Control","public, max-age=3600");
  res.status(200).send(xml);
};
