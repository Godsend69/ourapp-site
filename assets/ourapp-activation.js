/* © 2026 Spiridon Tsakonas (Cyrus Nash) — Light in the Dark Solutions — All Rights Reserved. */
/* Mechanical feedback on activation, without canceling, delaying or replaying native actions. */
(()=>{'use strict';
 const pending=new WeakMap();
 document.addEventListener('click',event=>{
  const target=event.target instanceof Element?event.target.closest('.ourapp-master-button'):null;
  if(!target||target.matches(':disabled,[aria-disabled="true"]')||!target.querySelector('.oa-face'))return;
  clearTimeout(pending.get(target));
  target.setAttribute('data-oa-pressed','');
  pending.set(target,setTimeout(()=>{target.removeAttribute('data-oa-pressed');pending.delete(target);},220));
 },true);
})();
