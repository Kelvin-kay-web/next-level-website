(function(){
  var h=document.querySelector('.site-header'),b=document.querySelector('.menu-btn'),n=document.querySelector('.nav-links');
  function s(){h&&h.classList.toggle('scrolled',window.scrollY>8)}
  s();window.addEventListener('scroll',s,{passive:true});
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'});
    n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='☰'}})}
  document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
  document.querySelectorAll('img[data-fallback]').forEach(function(i){i.addEventListener('error',function(){var p=i.parentNode;p.classList.add('missing');i.remove()})});
  var f=document.querySelector('[data-wa-form]');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
    var m='Hello Next Level Media, my name is '+d.get('name')+' ('+d.get('phone')+'). I need: '+d.get('service')+'. '+(d.get('message')||'');
    window.open('https://wa.me/233500502823?text='+encodeURIComponent(m),'_blank','noopener')})}
})();
