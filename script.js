document.documentElement.className='js';
var $=function(s){return document.querySelector(s)},sc=$('.scene'),x=0,n=0;
document.querySelectorAll('.s').forEach(function(s){
 var t=s.querySelector('.t'),w=t.textContent.split(' ');
 t.innerHTML='<span class="h">'+w.slice(0,6).join(' ')+'</span><span class="r"> '+w.slice(6).join(' ')+'</span>';
 function open(){if(s.classList.contains('o'))return;s.classList.add('o');x-=240;sc.style.setProperty('--x',x+'px');
  n++;$('.hint').textContent=n<5?'tap each meaning below · '+n+' of 5 read':'all five read. scroll down for the last bit';if(n==5){$('.see').classList.add('on');$('.turn').classList.add('on');setTimeout(function(){$('.p1').scrollTo({top:1e5,behavior:'smooth'})},400)}}
 s.onclick=open;s.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();open()}};
});
$('.turn').onclick=function(){
 $('.card').classList.add('down');
 setTimeout(function(){var a=$('.ask');a.style.display='grid';requestAnimationFrame(function(){a.classList.add('on')})},1100)};
$('#no').onclick=function(){$('.q').hidden=true;$('.nope').hidden=false};
$('#back').onclick=function(){$('.nope').hidden=true;$('.q').hidden=false};
$('#yes').onclick=function(){var p=$('.p2');p.style.cssText='display:block;opacity:0;z-index:3;transition:opacity 1.8s';
 $('.ask').classList.remove('on');
 requestAnimationFrame(function(){requestAnimationFrame(function(){p.style.opacity=1})});
 setTimeout(function(){p.style.zIndex='';p.classList.remove('lock');$('.p1').remove();$('.ask').remove()},1900)};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('v')})},{root:$('.p2'),threshold:.05});
document.querySelectorAll('.body p').forEach(function(p){io.observe(p)});