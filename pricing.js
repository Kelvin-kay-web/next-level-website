(function(){
  var rows=[].slice.call(document.querySelectorAll('.price-row,.plan[data-plan]')),bar=document.getElementById('requestBar'),
      out=document.getElementById('selectedServiceText'),btn=document.getElementById('sendBtn'),
      nm=document.getElementById('custName'),ph=document.getElementById('custPhone'),sel=[];
  function label(el){var n=el.querySelector('.name,h3'),a=el.querySelector('.amount,.price');return n.textContent.trim()+' ('+a.textContent.replace(/\s+/g,' ').trim()+')'}
  function render(){out.textContent=sel.length?sel.map(function(e){return e.q}).join(', '):'Tap any service above to select it';
    btn.disabled=!sel.length||!nm.value.trim()||!ph.value.trim()}
  rows.forEach(function(el){el.addEventListener('click',function(){
    var i=sel.findIndex(function(x){return x.el===el});
    if(i>-1){sel.splice(i,1);el.setAttribute('aria-pressed','false')}else{sel.push({el:el,q:label(el)});el.setAttribute('aria-pressed','true')}render()})});
  rows.forEach(function(el){el.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&el.getAttribute('role')==='button'){e.preventDefault();el.click()}})});
  [nm,ph].forEach(function(i){i.addEventListener('input',render)});
  btn.addEventListener('click',function(){
    var m='Hello Next Level Media, I am '+nm.value.trim()+' ('+ph.value.trim()+'). I would like to request: '+sel.map(function(e){return e.q}).join('; ')+'.';
    window.open('https://wa.me/233500502823?text='+encodeURIComponent(m),'_blank','noopener')});
  render();
})();
