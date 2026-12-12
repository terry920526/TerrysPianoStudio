document.getElementById('f').addEventListener('submit',function(e){
  e.preventDefault();
  // TODO: connect to a form service (Formspree, Netlify Forms, etc.)
  this.style.display='none';
  document.getElementById('thanks').style.display='block';
});
