(function(){function go(){var bar=document.querySelector('.nav-links');if(!bar){return setTimeout(go,100)}
var p=document.createElement('span');p.className='glass-pill';bar.prepend(p);
var A=[].slice.call(bar.querySelectorAll('a')),home=A.find(function(a){return a.classList.contains('active')});
function to(a){if(!a){p.classList.remove('on');return}p.style.width=a.offsetWidth+'px';p.style.transform='translateX('+a.offsetLeft+'px)';p.classList.add('on')}
p.style.transition='none';to(home);p.offsetWidth;p.style.transition='';
A.forEach(function(a){a.addEventListener('mouseenter',function(){to(a)});
a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();A.forEach(function(x){x.classList.remove('cur')});a.classList.add('cur');to(a);p.classList.add('press');setTimeout(function(){p.classList.remove('press')},180);var h=a.href;setTimeout(function(){location.href=h},380)})});
bar.addEventListener('mouseleave',function(){to(home)});addEventListener('resize',function(){to(home)})}go()})();
