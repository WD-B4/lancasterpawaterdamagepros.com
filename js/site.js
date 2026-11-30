(function(){
var b=document.querySelector('.burger'),m=document.getElementById('mob-drawer');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.style.overflow=o?'hidden':'';});}
document.querySelectorAll('.has-drop > button').forEach(function(btn){btn.addEventListener('click',function(){var p=btn.parentNode,o=p.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.has-drop.open').forEach(function(p){p.classList.remove('open');});}});
})();
