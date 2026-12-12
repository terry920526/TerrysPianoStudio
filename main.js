
document.addEventListener('DOMContentLoaded',()=>{
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('#primary-nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu';});}
  const form=document.querySelector('#f');
  if(form){form.addEventListener('submit',e=>{e.preventDefault();const note=document.querySelector('#form-note');if(note){note.hidden=false;note.textContent='Your consultation details are complete. The form is currently a front-end demo and has not been sent; connect a form service before publishing to receive submissions.';} });}
});
