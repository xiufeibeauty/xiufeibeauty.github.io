
(()=>{'use strict';
const lang=(document.documentElement.lang||'zh').toLowerCase();
const searchPanel=document.getElementById('site-search-panel');
const searchOpeners=[...document.querySelectorAll('.nav-search-trigger')];
const t={zh:{empty:'empty'},en:{empty:'empty'},ja:{empty:'empty'},ko:{empty:'empty'}};
async function initSearch(){
  if(!searchPanel) return;
  const input=searchPanel.querySelector('#site-search-input');
  const results=searchPanel.querySelector('#site-search-results');
  const open=()=>{searchPanel.hidden=false;searchPanel.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';searchOpeners.forEach(b=>b.setAttribute('aria-expanded','true'));setTimeout(()=>input&&input.focus(),50);render(input.value||'');};
  const close=()=>{searchPanel.hidden=true;searchPanel.setAttribute('aria-hidden','true');document.body.style.overflow='';searchOpeners.forEach(b=>b.setAttribute('aria-expanded','false'));};
  searchOpeners.forEach(btn=>btn.addEventListener('click',open));
  searchPanel.addEventListener('click',e=>{if(e.target.closest('[data-close-search="true"]')) close();});
  document.addEventListener('keydown',e=>{const cmd=e.ctrlKey||e.metaKey;if(cmd&&e.key.toLowerCase()==='k'){e.preventDefault();open();} if(e.key==='Escape'&&!searchPanel.hidden) close();});
  const script=document.currentScript || [...document.scripts].find(s=>s.src.includes('site-v8.js'));
  const indexUrl=script?.dataset.searchIndex || 'assets/search-index.json';
  let searchIndex=[];
  try{const res=await fetch(indexUrl);searchIndex=await res.json();}catch(err){console.warn('search index load failed',err);}
  const langPrefix=location.pathname.split('/')[1];
  const currentLang = ['en','ja','ko','zh'].includes(langPrefix) ? langPrefix : 'zh';
  function scoreItem(item,q){let score=0; const hay=(item.title+' '+item.heading+' '+item.description+' '+item.keywords).toLowerCase(); const title=item.title.toLowerCase(); if(title.includes(q)) score+=10; if((item.heading||'').toLowerCase().includes(q)) score+=6; if(hay.includes(q)) score+=3; if(item.url===location.pathname.replace(/^\//,'')) score-=1; return score;}
  function render(query){
    const emptyText=results.dataset.empty||''; const noneText=results.dataset.none||'';
    const q=(query||'').trim().toLowerCase();
    if(!q){results.innerHTML='<div class="site-search-empty">'+emptyText+'</div>'; return;}
    const pool=searchIndex.filter(item=>item.lang===currentLang);
    const matched=pool.map(item=>({...item,_score:scoreItem(item,q)})).filter(item=>item._score>0).sort((a,b)=>b._score-a._score).slice(0,10);
    if(!matched.length){results.innerHTML='<div class="site-search-none">'+noneText+'</div>'; return;}
    results.innerHTML=matched.map(item=>`<a class="search-result" href="${item.url}"><div class="result-meta"><span>${item.section||item.lang.toUpperCase()}</span><span class="result-url">${item.url}</span></div><h3>${item.title}</h3><p>${item.description||item.heading||''}</p></a>`).join('');
  }
  input?.addEventListener('input',e=>render(e.target.value));
  render('');
}
function initHeroSlider(){
  const slider=document.querySelector('[data-hero-slider="true"]'); if(!slider) return;
  const slides=[...slider.querySelectorAll('.hero-slide')]; const dots=[...slider.querySelectorAll('[data-hero-dot]')]; if(slides.length<2) return;
  let index=0, timer=null; const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show=i=>{index=(i+slides.length)%slides.length; slides.forEach((slide,s)=>slide.classList.toggle('is-active',s===index)); dots.forEach((dot,s)=>dot.classList.toggle('is-active',s===index));};
  const start=()=>{if(reduce) return; stop(); timer=setInterval(()=>show(index+1),5600);};
  const stop=()=>timer&&clearInterval(timer);
  dots.forEach(dot=>dot.addEventListener('click',()=>{show(Number(dot.dataset.heroDot)); start();}));
  slider.addEventListener('mouseenter',stop); slider.addEventListener('mouseleave',start); slider.addEventListener('focusin',stop); slider.addEventListener('focusout',start);
  show(0); start();
}
initSearch(); initHeroSlider();
})();
