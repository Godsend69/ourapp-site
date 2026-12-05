/* © 2026 Spiridon Tsakonas (Cyrus Nash) — Light in the Dark Solutions — All Rights Reserved. */
(()=>{'use strict';
 const body=document.body, b=document.getElementById('hub-motion'), v=document.getElementById('hub-video');
 if(!b||!v)return;
 const label=b.querySelector('.oa-label'), q=matchMedia('(prefers-reduced-motion: reduce)');
 let running=false, generation=0, videoActive=false;
 v.defaultMuted=true; v.muted=true; v.loop=true; v.playsInline=true;
 function sync(){
   body.dataset.hubMotion=running?'running':'paused';
   body.dataset.hubMode=videoActive?'video':'ambient';
   b.setAttribute('aria-pressed',String(running));
   label.textContent=running?'Atmosphere: ON — pause':'Atmosphere: OFF — play';
   b.title=running?(videoActive?'Animated mist is playing.':'Ambient motion is active; mist video is not playing.'): 'Atmosphere paused. Activate to resume.';
 }
 function pause(){generation++;running=false;v.pause();sync();}
 function play(){
   const token=++generation;running=true;sync();
   v.play().catch(()=>{if(token===generation&&running){videoActive=false;sync();}});
 }
 v.addEventListener('playing',()=>{if(!running){v.pause();return;}videoActive=true;sync();});
 v.addEventListener('pause',()=>{if(running)videoActive=false;sync();});
 v.addEventListener('waiting',()=>{videoActive=false;sync();});
 v.addEventListener('error',()=>{videoActive=false;sync();});
 b.addEventListener('click',()=>running?pause():play());
 q.addEventListener('change',()=>q.matches?pause():play());
 if(q.matches)pause();else play();
})();
