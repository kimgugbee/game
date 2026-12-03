(()=>{'use strict';
const base=new URL('.',document.currentScript.src);
const css=document.createElement('style');css.textContent=`
body.mgl-ad-bottom{padding-bottom:var(--mgl-ad-height,140px)}
body .mgl-affiliate{box-sizing:border-box;position:fixed;z-index:20;bottom:0;left:0;right:0;display:flex;flex-direction:column;align-items:center;gap:0;padding:2px 0 env(safe-area-inset-bottom,0px);background:#181d31;color:#f6f1df;border-top:1px solid #535d7e;text-align:center;font:12px/1.4 system-ui;box-shadow:0 -3px 15px #0003}
body .mgl-affiliate[hidden]{display:none!important}
body .mgl-affiliate strong{font-size:11px;color:#ffcf65;font-weight:600;line-height:14px}
body .mgl-affiliate p{font-size:10px;line-height:1.3;margin:0;padding:2px 6px;color:#c3c9db;max-width:560px;overflow-wrap:anywhere}
.mgl-ad-frame{display:block;border:0;background:transparent;flex:none}
body .mgl-affiliate.mgl-side{left:var(--mgl-ad-left);right:auto;top:16px;bottom:auto;width:216px;padding:7px;gap:5px;border:1px solid #535d7e;border-radius:6px;background:#181d31;box-shadow:none;overflow:visible}
body .mgl-affiliate.mgl-side p{padding:0;font-size:11px}
`;document.head.append(css);
function createAd(label){
 const ad=document.createElement('aside');ad.className='mgl-affiliate';ad.hidden=true;ad.setAttribute('aria-label',label);
 const tag=document.createElement('strong');tag.textContent='광고 · 쿠팡 파트너스';
 const frame=document.createElement('iframe');frame.className='mgl-ad-frame';frame.title='쿠팡 추천 상품';frame.setAttribute('scrolling','no');
 const notice=document.createElement('p');notice.textContent='이 사이트는 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';
 ad.append(tag,frame,notice);document.body.append(ad);return {ad,frame,mode:''};
}
const primary=createAd('쿠팡 파트너스 상품 광고'),secondary=createAd('쿠팡 파트너스 왼쪽 상품 광고');
const main=document.querySelector('main');
function show(slot,mode,left){
 const visible=!!mode;slot.ad.hidden=!visible;
 if(!visible){if(slot.mode){slot.frame.removeAttribute('src');slot.mode=''}return}
 const side=mode==='desktop';slot.ad.classList.toggle('mgl-side',side);
 if(side)slot.ad.style.setProperty('--mgl-ad-left',Math.round(left)+'px');
 if(slot.mode!==mode){slot.mode=mode;slot.frame.width=side?200:320;slot.frame.height=side?600:100;slot.frame.src=new URL('affiliate-'+mode+'.html',base).href}
}
function sync(){
 const full=!!document.fullscreenElement||!!document.querySelector('.survival-full');
 const viewport=document.documentElement.clientWidth,rect=main?.getBoundingClientRect();
 const desktop=!!rect&&matchMedia('(pointer:fine)').matches&&window.innerHeight>=720;
 const right=desktop&&viewport-rect.right>=248,left=desktop&&rect.left>=248;
 const visible=!full&&viewport>=320;
 const bottom=visible&&!right&&!left;
 show(primary,!visible?'':right||left?'desktop':'mobile',right?rect.right+16:left?rect.left-232:0);
 show(secondary,visible&&right&&left?'desktop':'',left?rect.left-232:0);
 document.body.classList.toggle('mgl-ad-bottom',bottom);
 if(bottom)document.body.style.setProperty('--mgl-ad-height',Math.ceil(primary.ad.getBoundingClientRect().height)+'px');
}
window.addEventListener('pageshow',sync);window.addEventListener('resize',sync);document.addEventListener('fullscreenchange',sync);if(main)new MutationObserver(sync).observe(main,{attributes:true,attributeFilter:['class']});if(typeof ResizeObserver==='function'){new ResizeObserver(()=>{if(!primary.ad.hidden&&!primary.ad.classList.contains('mgl-side'))document.body.style.setProperty('--mgl-ad-height',Math.ceil(primary.ad.getBoundingClientRect().height)+'px')}).observe(primary.ad)}sync();
})();