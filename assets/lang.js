
(function(){var saved=null;try{saved=localStorage.getItem('jh-lang')}catch(e){}
var lang=(saved==='zh'||saved==='en')?saved:'en';
function apply(l){lang=l;document.documentElement.dataset.lang=l;document.documentElement.lang=(l==='zh'?'zh-CN':'en');
var t=document.documentElement.dataset;document.title=(l==='zh'&&t.titleZh)?t.titleZh:t.titleEn;
var b=document.getElementById('langbtn');if(b){b.textContent=(l==='zh'?'EN':'中文');b.setAttribute('aria-label',l==='zh'?'Switch to English':'切换到中文');}
try{localStorage.setItem('jh-lang',l)}catch(e){}}
document.addEventListener('DOMContentLoaded',function(){apply(lang);
var b=document.getElementById('langbtn');if(b)b.addEventListener('click',function(){apply(lang==='zh'?'en':'zh')});
document.querySelectorAll('[data-pass]').forEach(function(btn){btn.addEventListener('click',function(){
document.querySelectorAll('[data-pass]').forEach(function(x){x.setAttribute('aria-pressed',x===btn?'true':'false')});
document.querySelectorAll('.passage').forEach(function(p){p.hidden=p.id!=='pass'+btn.dataset.pass});});});
if(location.hash){var el=document.querySelector(location.hash);if(el)setTimeout(function(){el.scrollIntoView()},50);}});
apply(lang);})();
