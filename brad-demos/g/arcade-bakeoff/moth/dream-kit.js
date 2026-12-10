// MOTH DREAM KIT — shared pipeline for Cat Arcade bake-off samples.
// Asset loader w/ fallback, squash-stretch sprite drawing, confetti, iOS audio unlock.
export function img(src){const i=new Image();i.src=src;return i;}
export function drawSprite(c,im,x,y,h,opt={}){ // ground-anchored, squash/stretch, flip
  if(!im||!im.complete||!im.naturalWidth)return false;
  const sq=opt.squash||0, w=h*im.naturalWidth/im.naturalHeight*(1+sq), hh=h*(1-sq);
  c.save();c.translate(x,y);if(opt.flip)c.scale(-1,1);
  if(opt.shadow!==false){c.fillStyle='rgba(20,40,20,.35)';c.beginPath();c.ellipse(0,2,w*.34,hh*.06,0,0,7);c.fill();}
  c.drawImage(im,-w/2,-hh,w,hh);c.restore();return true;
}
export function confetti(g,x,y,n=26){g.burst(x,y,n,{color:['#ffd34d','#ff7a3c','#7dff7d','#ff6bb5','#6bc5ff','#fff'],speed:340,size:8,square:true,life:.9,gravity:520});}
export function audioUnlock(){try{navigator.audioSession&&(navigator.audioSession.type='playback');}catch(e){}
  const unlock=()=>{try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){const ctx=audioUnlock.ctx||(audioUnlock.ctx=new AC());ctx.resume();const b=ctx.createBuffer(1,1,22050),s=ctx.createBufferSource();s.buffer=b;s.connect(ctx.destination);s.start();}}catch(e){}};
  addEventListener('pointerdown',unlock);addEventListener('touchend',unlock);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)unlock();});}
export const easeOutBack=t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);};
