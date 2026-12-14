// Ferme le menu Thématiques au clic extérieur et avec Échap
(function(){
  var dd=document.querySelector('.dd');if(!dd)return;
  document.addEventListener('click',function(e){if(dd.open&&!dd.contains(e.target))dd.open=false});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dd.open){dd.open=false;dd.querySelector('summary').focus()}});
})();
