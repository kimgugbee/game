(()=>{'use strict';
const base=new URL('.',document.currentScript.src);
const css=document.createElement('style');css.textContent=`
body.mgl-ad-bottom{padding-bottom:var(--mgl-ad-height,155px)}
body .mgl-affiliate{box-sizing:border-box;position:fixed;z-index:20;bottom:0;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:5px 0 calc(5px + env(safe-area-inset-bottom,0px));background:#181d31;color:#f6f1df;border-top:1px solid #535d7e;text-align:center;font:12px/1.4 system-ui;box-shadow:0 -3px 15px #0003}
body .mgl-affiliate[hidden]{display:none!important}
body .mgl-affiliate strong{font-size:11px;color:#ffcf65;font-weight:600}
body .mgl-affiliate p{font-size:10px;line-height:1.4;margin:0;padding:0 8px;color:#c3c9db;max-width:560px;overflow-wrap:anywhere}
.mgl-ad-frame{display:block;border:0;background:transparent;flex:none}
body .mgl-affiliate.mgl-side{left:var(--mgl-ad-left);right:auto;top:16px;bottom:auto;width:216px;padding:7px;gap:5px;border:1px solid #535d7e;border-radius:6px;background:#181d31;box-shadow:none;overflow:visible}
body .mgl-affiliate.mgl-side p{padding:0;font-size:11px}
`;document.head.append(css);
const ad=document.createElement('aside');ad.className='mgl-affiliate';ad.hidden=true;ad.setAttribute('aria-label','쿠팡 파트너스 상품 광고');
const tag=document.createElement('strong');tag.textContent='광고 · 쿠팡 파트너스';
const frame=document.createElement('iframe');frame.className='mgl-ad-frame';frame.title='쿠팡 추천 상품';frame.setAttribute('scrolling','no');
const notice=document.createElement('p');notice.textContent='이 사이트는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
ad.append(tag,frame,notice);document.body.append(ad);
const main=document.querySelector('main');let mode='';
function sync(){
 const full=!!document.fullscreenElement||!!document.querySelector('.survival-full');
 const viewport=document.documentElement.clientWidth,rect=main?.getBoundingClientRect();
 const side=!!rect&&matchMedia('(pointer:fine)').matches&&viewport-rect.right>=248&&window.innerHeight>=720;
 const visible=!full&&viewport>=320;
 ad.hidden=!visible;
 ad.classList.toggle('mgl-side',side);
 if(side)ad.style.setProperty('--mgl-ad-left',Math.round(rect.right+16)+'px');
 document.body.classList.toggle('mgl-ad-bottom',visible&&!side);
 const next=side?'desktop':'mobile';
 if(visible&&mode!==next){mode=next;frame.width=side?200:320;frame.height=side?600:100;frame.src=new URL('affiliate-'+mode+'.html',base).href}
 if(visible&&!side)document.body.style.setProperty('--mgl-ad-height',Math.ceil(ad.getBoundingClientRect().height)+'px');
}
window.addEventListener('pageshow',sync);window.addEventListener('resize',sync);document.addEventListener('fullscreenchange',sync);if(main)new MutationObserver(sync).observe(main,{attributes:true,attributeFilter:['class']});if(typeof ResizeObserver==='function')new ResizeObserver(()=>{if(!ad.hidden&&!ad.classList.contains('mgl-side'))document.body.style.setProperty('--mgl-ad-height',Math.ceil(ad.getBoundingClientRect().height)+'px')}).observe(ad);sync();
})();