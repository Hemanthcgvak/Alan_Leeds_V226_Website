(()=>{
 const states=[...document.querySelectorAll('.v218-quote')].map(q=>{const b=q.querySelector('.v220-more');if(!b)return null;b.remove();return {q,b,original:[...q.childNodes].map(n=>n.cloneNode(true)),width:0,key:''}}).filter(Boolean);
 function refresh(s){const {q,b,original}=s;const width=q.clientWidth;if(!width||!q.getClientRects().length)return;const style=getComputedStyle(q),line=parseFloat(style.lineHeight);if(!line)return;const key=[width,line,style.fontFamily,style.fontSize,style.fontWeight].join('|');if(key===s.key)return;s.key=key;
 const reset=()=>q.replaceChildren(...original.map(n=>n.cloneNode(true)));reset();b.hidden=true;const fits=()=>q.scrollHeight<=Math.ceil(line*3)+1;
 if(fits()){q.append(b);return;}
 const source=document.createElement('span');source.append(...original.map(n=>n.cloneNode(true)));const text=source.textContent;const ends=[];for(const m of text.matchAll(/\S+/g))ends.push(m.index+m[0].length);
 const walker=document.createTreeWalker(source,NodeFilter.SHOW_TEXT);let n;const nodes=[];let len=0;while(n=walker.nextNode()){nodes.push({n,start:len,end:len+n.length});len+=n.length;}
 function candidate(k){const end=ends[k-1]||0;const range=document.createRange();range.setStart(source,0);const t=nodes.find(x=>x.end>=end);if(t)range.setEnd(t.n,Math.max(0,end-t.start));else range.setEnd(source,0);q.replaceChildren(range.cloneContents(),document.createTextNode('… '),b);b.hidden=false;return fits()&&b.getBoundingClientRect().bottom<=q.getBoundingClientRect().bottom+2;}
 let lo=0,hi=ends.length;while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(candidate(mid))lo=mid;else hi=mid-1;}candidate(lo);
 }
 let pending=false;function schedule(force=false){if(force)states.forEach(s=>s.key='');if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;states.forEach(refresh)})}
 if('ResizeObserver'in window){const ro=new ResizeObserver(()=>schedule());states.forEach(s=>ro.observe(s.q));}const root=document.querySelector('main');if(root)new MutationObserver(()=>schedule()).observe(root,{subtree:true,attributes:true,attributeFilter:['hidden','class','style']});window.addEventListener('resize',()=>schedule(),{passive:true});if(document.fonts)document.fonts.ready.then(()=>schedule(true));schedule();
})();