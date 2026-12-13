// RSS 2.0 feed built from posts/index.json.
const SITE = "https://haruhiroportfolio.vercel.app";
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));}
module.exports = async (req,res)=>{
  let posts=[];
  try{
    const r=await fetch(SITE+"/posts/index.json",{cache:"no-cache"});
    if(r.ok){const j=await r.json();posts=j.posts||j;}
  }catch(e){}
  const items=posts.map(p=>{
    const url=SITE+"/blog/"+p.slug+"/";
    const pub=new Date(p.date+"T00:00:00+09:00").toUTCString();
    return "    <item><title>"+esc(p.title)+"</title><link>"+esc(url)+"</link><guid>"+esc(url)+"</guid><pubDate>"+pub+"</pubDate><description>"+esc(p.description||"")+"</description>"+
      (p.tags||[]).map(t=>"<category>"+esc(t)+"</category>").join("")+"</item>";
  }).join("\n");
  const xml='<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>\n'+
    "    <title>HARUHIRO Blog</title><link>"+SITE+"/blog/</link><description>日々のこと・考えたこと</description><language>ja</language>\n"+
    items+"\n</channel></rss>\n";
  res.setHeader("Content-Type","application/rss+xml; charset=utf-8");
  res.setHeader("Cache-Control","public, max-age=3600");
  res.status(200).send(xml);
};
