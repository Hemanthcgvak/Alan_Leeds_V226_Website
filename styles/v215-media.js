
(()=>{
  const boxes=[...document.querySelectorAll('.v66thumb,.v46visual,.v70visual,.v72visual,.v92hero-media,.v210-about-photo,.v109media figure,.v120scene')];
  const mark=(box,media)=>{
    const w=media.videoWidth||media.naturalWidth||0;
    const h=media.videoHeight||media.naturalHeight||0;
    if(!w||!h) return;
    box.setAttribute('data-v215-orientation', h > w * 1.08 ? 'portrait' : 'landscape');
  };
  boxes.forEach(box=>{
    const media=box.querySelector('img,video');
    if(!media) return;
    if(media.tagName==='IMG'){
      if(media.complete) mark(box,media);
      media.addEventListener('load',()=>mark(box,media),{once:true});
    }else{
      if(media.readyState >= 1) mark(box,media);
      media.addEventListener('loadedmetadata',()=>mark(box,media),{once:true});
    }
  });
})();
