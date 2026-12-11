(function(){
  var b=document.querySelector('.burger'),n=document.querySelector('.nav');
  if(b)b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'))});
  document.querySelectorAll('.dd>button').forEach(function(x){
    x.addEventListener('click',function(e){var d=x.parentNode;d.classList.toggle('open');x.setAttribute('aria-expanded',d.classList.contains('open'));e.stopPropagation()});
  });
  document.addEventListener('click',function(e){document.querySelectorAll('.dd.open').forEach(function(d){if(!d.contains(e.target))d.classList.remove('open')})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')document.querySelectorAll('.dd.open').forEach(function(d){d.classList.remove('open')})});
  // tabs
  document.querySelectorAll('[data-tabs]').forEach(function(g){
    var bs=g.querySelectorAll('.tabs button'),ps=g.querySelectorAll('.tabpane');
    function show(i){bs.forEach(function(x,j){x.setAttribute('aria-selected',i===j)});ps.forEach(function(p,j){p.classList.toggle('on',i===j)})}
    bs.forEach(function(x,i){x.addEventListener('click',function(){show(i)});
      x.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var k=(i+(e.key==='ArrowRight'?1:bs.length-1))%bs.length;show(k);bs[k].focus()}})});
    show(0);
  });
  // subnav highlight
  var sn=document.querySelectorAll('.subnav a');
  if(sn.length&&'IntersectionObserver' in window){
    var map={};sn.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){sn.forEach(function(a){a.classList.remove('on')});var a=map[e.target.id];if(a){a.classList.add('on');a.scrollIntoView({block:'nearest',inline:'center'})}}})},{rootMargin:'-40% 0px -55% 0px'});
    Object.keys(map).forEach(function(id){var s=document.getElementById(id);if(s)io.observe(s)});
  }
  // demo form
  var f=document.getElementById('demo-form');
  if(f){
    var q=new URLSearchParams(location.search);
    if(q.get('sent')==='1'){document.getElementById('form-ok').style.display='block';f.style.display='none'}
    if(q.get('app')){var c=f.querySelector('input[value="'+q.get('app')+'"]');if(c)c.checked=true}
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      if(f.website&&f.website.value)return;
      var v=function(n){var x=f.elements[n];return x?String(x.value||'').trim():''};
      var apps=[].slice.call(f.querySelectorAll('input[name="apps[]"]:checked')).map(function(x){return x.value}).join(', ');
      var body='Name: '+v('name')+'\nEmail: '+v('email')+'\nHotel: '+v('hotel')+'\nPhone: '+v('phone')+'\nRole: '+v('role')+'\nRooms: '+v('rooms')+'\nApps: '+apps+'\n\n'+v('message');
      location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent('Demo request: '+v('hotel'))+'&body='+encodeURIComponent(body);
      document.getElementById('form-ok').style.display='block';
    });
  }
})();
