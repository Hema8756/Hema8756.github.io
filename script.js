(function(){
  var items=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    items.forEach(function(el){el.classList.add('in');});return;
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        var i=Array.prototype.indexOf.call(items,e.target);
        e.target.style.transitionDelay=(Math.min(i,4)*90)+'ms';
        e.target.classList.add('in');io.unobserve(e.target);
      }
    });
  },{threshold:.12});
  items.forEach(function(el){io.observe(el);});
})();
