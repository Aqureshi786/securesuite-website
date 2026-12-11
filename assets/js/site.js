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
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){sn.forEach(function(a){a.classList.remove('on')});var a=map[e.target.id];if(a){a.classList.add('on');var w=a.parentNode;if(w&&w.scrollWidth>w.clientWidth)w.scrollTo({left:a.offsetLeft-(w.clientWidth-a.offsetWidth)/2,behavior:'smooth'})}}})},{rootMargin:'-40% 0px -55% 0px'});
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
/* integration wheel: securePMS at the centre, apps around it */
(function(){
  var fig=document.getElementById('orbit');if(!fig||!window.ORBIT)return;
  var svg=fig.querySelector('svg'),cap=document.getElementById('ocap'),L=window.ORBIT,RM=matchMedia('(prefers-reduced-motion: reduce)');
  var hot=null,auto=0,user=false;
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function setHot(k){hot=k;fig.classList.toggle('hot',!!k);
    svg.querySelectorAll('.o-nd,.o-ln').forEach(function(n){n.classList.toggle('on',n.getAttribute('data-k')==k)});
    var l=L.filter(function(x){return x[0]==k})[0];
    cap.innerHTML=l?'<b>'+esc(l[4])+'</b>'+esc(l[2]):'<b>securePMS</b>One guest record and one folio, shared by '+L.length+' apps.'}
  function cycle(){if(user||RM.matches)return;setHot(L[auto%L.length][0]);auto++}
  function draw(){
    var W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
    var cx=W/2,cy=H/2,small=W<520,r=small?21:27,R=Math.min(W/2,H/2)-r-12,hub=small?44:58,s='';
    s+='<defs><radialGradient id="o-hg"><stop offset="0" stop-color="#2fe0b0"/><stop offset=".6" stop-color="#11a983"/><stop offset="1" stop-color="#0a7a5f"/></radialGradient></defs>';
    s+='<g class="o-spin" style="transform-origin:'+cx+'px '+cy+'px"><circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#c6d2e2" stroke-dasharray="3 9"/></g>';
    s+='<g class="o-spin rev" style="transform-origin:'+cx+'px '+cy+'px"><circle cx="'+cx+'" cy="'+cy+'" r="'+(R*.58)+'" fill="none" stroke="#d8e1ec" stroke-dasharray="1 6"/></g>';
    var pts=L.map(function(l,i){var a=-Math.PI/2+i*2*Math.PI/L.length;return[l,a,cx+R*Math.cos(a),cy+R*Math.sin(a)]});
    pts.forEach(function(p,i){var l=p[0],a=p[1],x=p[2],y=p[3],col=l[5];
      var mx=cx+(x-cx)*.5+Math.cos(a+Math.PI/2)*R*.12,my=cy+(y-cy)*.5+Math.sin(a+Math.PI/2)*R*.12,d='M'+cx+' '+cy+' Q'+mx+' '+my+' '+x+' '+y,id='o-p'+i;
      s+='<path id="'+id+'" class="o-ln" data-k="'+l[0]+'" d="'+d+'" fill="none" stroke="'+col+'" stroke-opacity=".35" stroke-width="1.3"/>';
      s+='<path class="o-flow'+(l[3]==0?' rev':'')+'" d="'+d+'" fill="none" stroke="'+col+'" stroke-opacity=".75" stroke-width="1.6" style="animation-delay:-'+(i*.37).toFixed(2)+'s"/>';
      var dur=(3.2+(i%4)*.45).toFixed(2),beg=(i*.41).toFixed(2);
      if(l[3]!=0)s+='<circle class="o-pk" r="3" fill="'+col+'"><animateMotion dur="'+dur+'s" begin="-'+beg+'s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#'+id+'"/></animateMotion></circle>';
      if(l[3]!=1)s+='<circle class="o-pk" r="3" fill="#fff" stroke="'+col+'" stroke-width="1.2"><animateMotion dur="'+dur+'s" begin="-'+(+beg+1.1).toFixed(2)+'s" repeatCount="indefinite"><mpath href="#'+id+'"/></animateMotion></circle>'});
    s+='<circle class="o-rip" cx="'+cx+'" cy="'+cy+'" r="'+hub+'" fill="none" stroke="#0e9f79" stroke-width="1.5"/><circle class="o-rip" style="animation-delay:1.6s" cx="'+cx+'" cy="'+cy+'" r="'+hub+'" fill="none" stroke="#0e9f79" stroke-width="1.5"/>';
    s+='<g class="o-in" style="transform-origin:'+cx+'px '+cy+'px"><circle cx="'+cx+'" cy="'+cy+'" r="'+hub+'" fill="url(#o-hg)" style="filter:drop-shadow(0 10px 22px rgba(14,159,121,.35))"/><text x="'+cx+'" y="'+(cy-2)+'" text-anchor="middle" fill="#fff" style="font:700 '+(small?15:19)+'px \'Space Grotesk\',sans-serif">securePMS</text><text x="'+cx+'" y="'+(cy+16)+'" text-anchor="middle" fill="#e3fff6" style="font:500 '+(small?8.5:10.5)+'px Inter,sans-serif">guest · room · folio</text></g>';
    pts.forEach(function(p,i){var l=p[0],x=p[2],y=p[3],col=l[5],fs=small?(l[1].length>5?7.5:9):(l[1].length>5?9.5:11.5);
      s+='<a href="'+l[6]+'" class="o-nd o-in" data-k="'+l[0]+'" aria-label="'+esc(l[4])+': '+esc(l[2])+'" style="animation-delay:'+(.25+i*.07).toFixed(2)+'s;transform-origin:'+x+'px '+y+'px"><g class="o-float" style="animation-delay:-'+(i*.6).toFixed(1)+'s"><g class="o-bub">'+
        '<circle class="o-ring" cx="'+x+'" cy="'+y+'" r="'+(r+6)+'" fill="none" stroke="'+col+'" stroke-opacity=".6" stroke-dasharray="2 4"/>'+
        '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" stroke="'+col+'" stroke-width="1.8" style="filter:drop-shadow(0 4px 8px rgba(15,27,51,.10))"/>'+
        '<text x="'+x+'" y="'+(y-(small?3:5))+'" text-anchor="middle" fill="#7b88a3" style="font:500 '+(small?7:8)+'px \'JetBrains Mono\',monospace">secure</text>'+
        '<text x="'+x+'" y="'+(y+(small?7:9))+'" text-anchor="middle" fill="'+col+'" style="font:700 '+fs+'px \'JetBrains Mono\',monospace">'+esc(l[1])+'</text></g></g></a>'});
    svg.innerHTML=s;setHot(hot)}
  svg.addEventListener('mouseover',function(e){var n=e.target.closest('.o-nd');if(n){user=true;setHot(n.getAttribute('data-k'))}});
  svg.addEventListener('mouseleave',function(){user=false;setHot(null)});
  svg.addEventListener('focusin',function(e){var n=e.target.closest('.o-nd');if(n){user=true;setHot(n.getAttribute('data-k'))}});
  svg.addEventListener('focusout',function(){user=false});
  if(window.ResizeObserver)new ResizeObserver(draw).observe(svg);else{draw();window.addEventListener('resize',draw)}
  draw();setInterval(cycle,2600);setTimeout(cycle,1400);
})();
