(function(){
  'use strict';
  window.addEventListener('message',function(event){
    if(!event.data || event.data.type!=='timbang-dulu:height')return;
    document.querySelectorAll('.timbang-dulu-frame').forEach(function(frame){
      if(frame.contentWindow===event.source && event.origin===new URL(frame.src,window.location.href).origin){
        var height=Number(event.data.height);
        if(Number.isFinite(height)&&height>=600&&height<=20000)frame.style.height=Math.ceil(height+8)+'px';
      }
    });
  });
})();
