const data = require("../posts/index.json");
const BASE = "https://haruhiroportfolio.vercel.app";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
module.exports = function handler(req,res){
  const slug = String((req.query&&req.query.slug)||"");
  const posts = data.posts||data;
  const meta = posts.find(function(p){return p.slug===slug;});
  const title = meta ? meta.title+" — HARUHIRO Blog" : "Blog — HARUHIRO";
  const desc = meta && meta.description ? meta.description : "HARUHIROのブログ記事。";
  const url = BASE+"/blog/"+encodeURIComponent(slug)+"/";
  const image = meta && meta.image ? (/^https?:\/\//.test(meta.image) ? meta.image : BASE+(meta.image.charAt(0)==="/"?"":"/")+meta.image) : BASE+"/assets/og-blog-v3.png";
  res.setHeader("Content-Type","text/html; charset=utf-8");
  res.setHeader("Cache-Control","public, max-age=0, s-maxage=300");
  res.status(meta?200:404).send(`<!DOCTYPE html>
<html lang="ja"><head><!-- Google tag (gtag.js) --><script async src="https://www.googletagmanager.com/gtag/js?id=G-8KXBLV3ZW4"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-8KXBLV3ZW4');</script><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="HARUHIRO">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(image)}">
<script>(function(){try{document.documentElement.setAttribute("data-theme",window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");}catch(e){document.documentElement.setAttribute("data-theme","light");}})();</script>
<link rel="icon" href="data:,"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Noto+Sans+JP:wght@400;500;700;900&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/blog/blog.css"><script>window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments);};</script><script defer src="/_vercel/insights/script.js"></script></head><body>
<header class="site" id="siteHeader"><a class="brand" href="/">HARUHIRO <small>PORTFOLIO</small></a><div class="header-right">
<nav class="main" aria-label="メインナビゲーション"><a href="/#works">WORKS</a><a href="/#about">ABOUT</a><a href="/blog/" class="current" aria-current="page">BLOG</a><a href="/#contact">CONTACT</a></nav>
<button class="theme-toggle" id="themeToggle" type="button" aria-pressed="false" aria-label="ダークモードに切り替える"><svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.6 14.2A8.5 8.5 0 0 1 9.8 3.4a8.5 8.5 0 1 0 10.8 10.8z"/></svg><svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19"/></svg></button></div></header>
<main><article class="post" id="article"><p class="status">読み込み中…</p></article></main>
<footer><div class="wrap">© 2026 HARUHIRO — OKAYAMA, JAPAN</div></footer>
<script src="/blog/blog.js"></script>
<script>
(function(){"use strict";var el=document.getElementById("article");var slug=${JSON.stringify(slug)};
if(!slug||!/^[a-z0-9][a-z0-9-]*$/i.test(slug)){el.innerHTML='<h1>記事が見つかりません</h1><a class="back" href="/blog/">← ブログ一覧へ</a>';return;}
Promise.all([fetch("/posts/index.json",{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}),fetch("/posts/"+encodeURIComponent(slug)+".md",{cache:"no-cache"}).then(function(r){if(!r.ok)throw new Error(r.status);return r.text();})]).then(function(res){var posts=res[0].posts||res[0],meta=null;posts.forEach(function(p){if(p.slug===slug)meta=p;});if(!meta)throw new Error("not listed");el.innerHTML='<p class="post-meta">'+Blog.fmtDate(meta.date)+'　'+(meta.tags||[]).map(function(t){return "#"+Blog.esc(t);}).join(" ")+'</p><h1>'+Blog.esc(meta.title)+'</h1><div class="post-body">'+Blog.renderMarkdown(Blog.stripFrontmatter(res[1]))+'</div><a class="back" href="/blog/">← ブログ一覧へ</a>';}).catch(function(){el.innerHTML='<h1>記事を読み込めませんでした</h1><a class="back" href="/blog/">← ブログ一覧へ</a>';});})();
</script></body></html>`);
};
