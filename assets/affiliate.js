(()=>{'use strict';
const KEY='mini-game-coupang-click-v1', DAY=86400000, URL='https://link.coupang.com/a/jbL7I8Xhlc';
let clicked=0,timer=0;
try{clicked=Number(localStorage.getItem(KEY))||0}catch(e){}
const css=document.createElement('style');css.textContent=`
body.mgl-ad-bottom{padding-bottom:var(--mgl-ad-height,120px)}
.mgl-affiliate{box-sizing:border-box;position:fixed;z-index:20;bottom:0;left:0;right:0;display:grid;gap:6px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#203231;color:#f4f0e6;border-top:1px solid #58716b;text-align:left;font:13px/1.45 system-ui;box-shadow:0 -3px 15px #0003}
.mgl-affiliate[hidden]{display:none!important}.mgl-affiliate strong{font-size:12px;color:#e6c47b}.mgl-affiliate a{display:block;color:#f4f0e6;text-decoration:underline;text-underline-offset:3px;font-weight:700;overflow-wrap:anywhere;padding:3px 0}.mgl-affiliate p{font-size:11px;line-height:1.5;margin:0;color:#d2dfda}.mgl-affiliate a:focus-visible{outline:2px solid #e6c47b;outline-offset:3px}
.mgl-affiliate.mgl-side{left:var(--mgl-ad-left);right:auto;top:24px;bottom:24px;width:var(--mgl-ad-width,240px);border:1px solid #58716b;border-radius:16px;padding:20px;box-shadow:none;display:flex;flex-direction:column;gap:16px;background:linear-gradient(160deg,#29413e,#182728);overflow:auto}
.mgl-affiliate.mgl-side strong{font-size:13px;letter-spacing:.04em}
.mgl-affiliate.mgl-side .mgl-ad-center{flex:1;display:flex;flex-direction:column;justify-content:center;gap:16px;min-height:0}
.mgl-affiliate.mgl-side .mgl-ad-title{font-size:clamp(20px,2vw,30px);font-weight:800;line-height:1.3;color:#f4f0e6}
.mgl-affiliate.mgl-side a{background:#e6c47b;color:#142323;text-decoration:none;border-radius:9px;padding:13px 10px;text-align:center;font-size:15px}
.mgl-affiliate.mgl-side p{font-size:12px;line-height:1.6}
.mgl-ad-title{display:none}.mgl-affiliate.mgl-side .mgl-ad-title{display:block}
.mgl-affiliate:not(.mgl-side) .mgl-ad-center{display:block}
.mgl-affiliate:not(.mgl-side) a{font-size:15px}
@media(max-height:500px){.mgl-affiliate.mgl-side{top:12px;bottom:12px;padding:12px;gap:8px}.mgl-affiliate.mgl-side .mgl-ad-center{gap:8px}}
`;document.head.append(css);
const ad=document.createElement('aside');ad.className='mgl-affiliate';ad.hidden=true;ad.setAttribute('aria-label','쿠팡 파트너스 광고');
const tag=document.createElement('strong');tag.textContent='광고 · 쿠팡 파트너스';
const link=document.createElement('a');link.href=URL;link.target='_blank';link.rel='sponsored noopener noreferrer';link.textContent='쿠팡 상품 둘러보기 ↗';
const notice=document.createElement('p');notice.textContent='이 사이트는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
const center=document.createElement('div');center.className='mgl-ad-center';const title=document.createElement('div');title.className='mgl-ad-title';title.textContent='쿠팡 쇼핑';center.append(title,link);ad.append(tag,center,notice);document.body.append(ad);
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
  const available=rect?Math.floor(viewport-rect.right-40):0;
  const side=visible&&!!rect&&matchMedia('(pointer:fine)').matches&&available>=200&&window.innerHeight>=360;
  ad.classList.toggle('mgl-side',side);
  if(side){ad.style.setProperty('--mgl-ad-left',Math.round(rect.right+20)+'px');ad.style.setProperty('--mgl-ad-width',Math.min(300,available)+'px')}
  document.body.classList.toggle('mgl-ad-bottom',visible&&!side);
  if(visible&&!side)document.body.style.setProperty('--mgl-ad-height',Math.ceil(ad.getBoundingClientRect().height)+'px');
  if(remaining>0)timer=setTimeout(sync,remaining+100);
}
link.addEventListener('click',e=>{if(!e.isTrusted)return;clicked=Date.now();try{localStorage.setItem(KEY,String(clicked))}catch(e){}setTimeout(sync,0)});
window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){try{clicked=Number(localStorage.getItem(KEY))||0}catch(err){}sync()}});window.addEventListener('pageshow',sync);window.addEventListener('resize',sync);document.addEventListener('fullscreenchange',sync);if(main)new MutationObserver(sync).observe(main,{attributes:true,attributeFilter:['class']});if(typeof ResizeObserver==='function')new ResizeObserver(()=>{if(!ad.hidden&&!ad.classList.contains('mgl-side'))document.body.style.setProperty('--mgl-ad-height',Math.ceil(ad.getBoundingClientRect().height)+'px')}).observe(ad);sync();
})();