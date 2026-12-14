// Instagram Reel Downloader: browser console snippet
// 1. Open a public reel on instagram.com in Chrome, Edge or Firefox.
// 2. Open DevTools (Cmd+Option+J on Mac, Ctrl+Shift+J on Windows/Linux).
// 3. Paste this whole file and press Enter. The MP4 downloads.
// Runs only in your own browser; sends nothing anywhere except Instagram.

(async()=>{try{
var m=location.pathname.match(/\/(?:reels?|p|tv)\/([A-Za-z0-9_-]+)/);
if(!location.hostname.endsWith('instagram.com')||!m){alert('Open a reel on instagram.com first, then run this snippet again.');return}
var sc=m[1],C='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',n=0n;
for(var ch of (sc.length>28?sc.slice(0,-28):sc))n=n*64n+BigInt(C.indexOf(ch));
var pk=n.toString(),H={'X-IG-App-ID':'936619743392459','X-Requested-With':'XMLHttpRequest'},v=null;
var best=function(a){return a&&a.length?a.slice().sort(function(x,y){return y.width*y.height-x.width*x.height})[0].url:null};
try{var r=await fetch('/api/v1/media/'+pk+'/info/',{headers:H,credentials:'include'});
if(r.ok){var j=await r.json();v=best(j.items&&j.items[0]&&j.items[0].video_versions)}}catch(e){}
if(!v){var t=document.documentElement.innerHTML.match(/"LSD",\[\],\{"token":"([^"]+)"/),k=(document.cookie.match(/csrftoken=([^;]+)/)||[])[1];
if(t){var b=new URLSearchParams({lsd:t[1],fb_api_caller_class:'RelayModern',fb_api_req_friendly_name:'PolarisLoggedOutDesktopWWWPostRootContentQuery',server_timestamps:'true',variables:JSON.stringify({media_id:pk}),doc_id:'27130156389949648'});
var h=Object.assign({},H,{'Content-Type':'application/x-www-form-urlencoded','X-FB-LSD':t[1]});if(k)h['X-CSRFToken']=k;
try{var g=await (await fetch('/api/graphql',{method:'POST',headers:h,body:b,credentials:'include'})).json();
var md=g.data&&g.data.xig_polaris_media;v=best(md&&md.if_not_gated_logged_out&&md.if_not_gated_logged_out.video_versions)}catch(e){}}}
if(!v){var el=document.querySelector('video');if(el&&el.src&&!el.src.startsWith('blob:'))v=el.src}
console.log('Reel video link:',v);if(!v){alert('Could not find the video on this page. Try reloading the reel page and clicking again.');return}
try{var bl=await (await fetch(v)).blob(),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=sc+'.mp4';document.body.appendChild(a);a.click();a.remove()}
catch(e){window.open(v,'_blank')}
}catch(e){alert('Reel download error: '+e)}})();
