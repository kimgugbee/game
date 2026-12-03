(()=>{'use strict';
const KEY='mini-game-coupang-click-v1', DAY=86400000, URL='https://link.coupang.com/a/jbL7I8Xhlc';
let clicked=0,timer=0;
try{clicked=Number(localStorage.getItem(KEY))||0}catch(e){}
const css=document.createElement('style');css.textContent=`
body.mgl-ad-bottom{padding-bottom:var(--mgl-ad-height,120px)}
.mgl-affiliate{box-sizing:border-box;position:fixed;z-index:20;bottom:0;left:0;right:0;display:grid;gap:6px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#203231;color:#f4f0e6;border-top:1px solid #58716b;text-align:left;font:13px/1.45 system-ui;box-shadow:0 -3px 15px #0003}
.mgl-affiliate[hidden]{display:none!important}.mgl-affiliate strong{font-size:12px;color:#e6c47b}.mgl-affiliate a{display:block;color:#f4f0e6;text-decoration:underline;text-underline-offset:3px;font-weight:700;overflow-wrap:anywhere;padding:3px 0}.mgl-affiliate p{font-size:11px;line-height:1.5;margin:0;color:#d2dfda}.mgl-affiliate a:focus-visible{outline:2px solid #e6c47b;outline-offset:3px}
.mgl-affiliate.mgl-side{left:var(--mgl-ad-left);right:auto;bottom:auto;top:var(--mgl-ad-top,96px);width:180px;border:1px solid #58716b;border-radius:12px;padding:12px;box-shadow:none}
`;document.head.append(css);
const ad=document.createElement('aside');ad.className='mgl-affiliate';ad.hidden=true;ad.setAttribute('aria-label','쿠팡 파트너스 광고');
const tag=document.createElement('strong');tag.textContent='광고 · 쿠팡 파트너스';
const link=document.createElement('a');link.href=URL;link.target='_blank';link.rel='sponsored noopener noreferrer';link.textContent='쿠팡 상품 둘러보기 ↗';
const notice=document.createElement('p');notice.textContent='이 사이트는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
ad.append(tag,link,notice);document.body.append(ad);
const main=document.querySelector('main');
function sync(){
  clearTimeout(timer);
  const remaining=DAY-(Date.now()-clicked);
  const full=!!document.fullscreenElement||!!document.querySelector('.survival-full');
  const visible=remaining<=0&&!full;
  ad.hidden=!visible;
  document.body.classList.remove('mgl-ad-visible');
  document.documentElement.classList.remove('mgl-ad-active');
  const rect=main?.getBoundingClientRect();
  const viewport=document.documentElement.clientWidth;
  const side=visible&&!!rect&&matchMedia('(pointer:fine)').matches&&viewport-rect.right>=212;
  ad.classList.toggle('mgl-side',side);
  if(side){ad.style.setProperty('--mgl-ad-left',Math.round(rect.right+16)+'px');ad.style.setProperty('--mgl-ad-top',Math.max(16,Math.min(96,Math.round(rect.top)))+'px')}
  document.body.classList.toggle('mgl-ad-bottom',visible&&!side);
  if(visible&&!side)document.body.style.setProperty('--mgl-ad-height',Math.ceil(ad.getBoundingClientRect().height)+'px');
  if(remaining>0)timer=setTimeout(sync,remaining+100);
}
link.addEventListener('click',e=>{if(!e.isTrusted)return;clicked=Date.now();try{localStorage.setItem(KEY,String(clicked))}catch(e){}setTimeout(sync,0)});
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){try{clicked=Number(localStorage.getItem(KEY))||0}catch(err){}sync()}});window.addEventListener('pageshow',sync);window.addEventListener('resize',sync);document.addEventListener('fullscreenchange',sync);if(main)new MutationObserver(sync).observe(main,{attributes:true,attributeFilter:['class']});if(typeof ResizeObserver==='function')new ResizeObserver(()=>{if(!ad.hidden&&!ad.classList.contains('mgl-side'))document.body.style.setProperty('--mgl-ad-height',Math.ceil(ad.getBoundingClientRect().height)+'px')}).observe(ad);sync();
})();