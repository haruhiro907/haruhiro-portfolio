(function(){
"use strict";
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function safeUrl(u){u=String(u).trim();if(/^(https?:\/\/|\/|#|\.\/|\.\.\/)/.test(u))return esc(u);return "#";}
function inline(s){
  s=esc(s);
  s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g,function(_,alt,url){return '<img src="'+safeUrl(url.replace(/&amp;/g,"&"))+'" alt="'+alt+'" loading="lazy">';});
  s=s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,function(_,text,url){return '<a href="'+safeUrl(url.replace(/&amp;/g,"&"))+'">'+text+"</a>";});
  s=s.replace(/`([^`]+)`/g,"<code>$1</code>");
  s=s.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
  s=s.replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<em>$2</em>");
  return s;
}
function renderMarkdown(md){
  var lines=String(md).replace(/\r\n/g,"\n").split("\n"),out=[],i=0,para=[],list=null;
  function flushPara(){if(para.length){out.push("<p>"+inline(para.join(" "))+"</p>");para=[];}}
  function flushList(){if(list){out.push("</"+list+">");list=null;}}
  while(i<lines.length){
    var line=lines[i];
    if(/^```/.test(line)){flushPara();flushList();var buf=[];i++;while(i<lines.length&&!/^```/.test(lines[i])){buf.push(lines[i]);i++;}i++;out.push("<pre><code>"+esc(buf.join("\n"))+"</code></pre>");continue;}
    if(!line.trim()){flushPara();flushList();i++;continue;}
    var h=line.match(/^(#{1,4})\s+(.*)$/);
    if(h){flushPara();flushList();var lv=Math.min(h[1].length+1,4);out.push("<h"+lv+">"+inline(h[2])+"</h"+lv+">");i++;continue;}
    if(/^---+$/.test(line.trim())){flushPara();flushList();out.push("<hr>");i++;continue;}
    if(/^>\s?/.test(line)){flushPara();flushList();var q=[];while(i<lines.length&&/^>\s?/.test(lines[i])){q.push(lines[i].replace(/^>\s?/,""));i++;}out.push("<blockquote><p>"+inline(q.join(" "))+"</p></blockquote>");continue;}
    if(/^\|.*\|\s*$/.test(line.trim())&&i+1<lines.length&&/^\|[\s:|-]+\|\s*$/.test(lines[i+1].trim())){
      flushPara();flushList();
      var cells=function(r){return r.trim().replace(/^\||\|$/g,"").split("|").map(function(c){return c.trim();});};
      var head=cells(line);i+=2;var rows=[];
      while(i<lines.length&&/^\|.*\|\s*$/.test(lines[i].trim())){rows.push(cells(lines[i]));i++;}
      var t='<div class="table-wrap"><table><thead><tr>'+head.map(function(c){return "<th>"+inline(c)+"</th>";}).join("")+"</tr></thead><tbody>";
      rows.forEach(function(r){t+="<tr>"+r.map(function(c){return "<td>"+inline(c)+"</td>";}).join("")+"</tr>";});
      out.push(t+"</tbody></table></div>");continue;
    }
    var xe=line.trim().match(/^\[x-embed\]\((https:\/\/(?:x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+)\)$/);
    if(xe){flushPara();flushList();out.push('<blockquote class="twitter-tweet"><a href="'+xe[1]+'"></a></blockquote>');i++;continue;}
    var ul=line.match(/^[-*]\s+(.*)$/),ol=line.match(/^\d+[.)]\s+(.*)$/);
    if(ul||ol){flushPara();var type=ul?"ul":"ol";if(list!==type){flushList();out.push("<"+type+">");list=type;}out.push("<li>"+inline((ul||ol)[1])+"</li>");i++;continue;}
    flushList();para.push(line.trim());i++;
  }
  flushPara();flushList();return out.join("\n");
}
function stripFrontmatter(md){
  if(md.indexOf("---")===0){var end=md.indexOf("\n---",3);if(end!==-1){var nl=md.indexOf("\n",end+1);return md.slice(nl+1);}}
  return md;
}
function fmtDate(d){var p=String(d).split("-");return p.length===3?p[0]+"."+p[1]+"."+p[2]:esc(d);}
window.Blog={esc:esc,renderMarkdown:renderMarkdown,stripFrontmatter:stripFrontmatter,fmtDate:fmtDate};
(function(){var tries=0;var timer=setInterval(function(){tries++;
  if(document.querySelector(".twitter-tweet")){
    clearInterval(timer);
    var s=document.createElement("script");s.src="https://platform.twitter.com/widgets.js";s.async=true;s.charset="utf-8";
    document.body.appendChild(s);
  }else if(tries>40){clearInterval(timer);}
},250);})();
var header=document.getElementById("siteHeader");
if(header){var onScroll=function(){header.classList.toggle("scrolled",window.scrollY>24);};window.addEventListener("scroll",onScroll,{passive:true});onScroll();}
var toggle=document.getElementById("themeToggle");
if(toggle){toggle.addEventListener("click",function(){var dark=document.documentElement.getAttribute("data-theme")==="dark";document.documentElement.setAttribute("data-theme",dark?"light":"dark");toggle.setAttribute("aria-pressed",String(!dark));});}
})();
