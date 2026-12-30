(()=>{
 const quotes=[...document.querySelectorAll('.v218-quote')];if(!quotes.length)return;
 function measure(q){const b=q.closest('.v214-card')?.querySelector('.v218-more');if(!b||!q.clientWidth||!q.getClientRects().length)return;
 // The actual rendered width and font determine whether the full text exceeds three lines.
 const line=parseFloat(getComputedStyle(q).lineHeight);const tooLong=q.scrollHeight>Math.round(line*3)+1;
 if(b.hidden!==!tooLong)b.hidden=!tooLong;
 }
 let pending=false;function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;quotes.forEach(measure)})}
 if('ResizeObserver' in window){const ro=new ResizeObserver(entries=>{entries.forEach(e=>measure(e.target))});quotes.forEach(q=>ro.observe(q));}
 const root=document.querySelector('main');if(root)new MutationObserver(schedule).observe(root,{subtree:true,attributes:true,attributeFilter:['hidden','class','style']});
 window.addEventListener('resize',schedule,{passive:true});if(document.fonts)document.fonts.ready.then(schedule);schedule();
})();