
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');
 if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
 const form=document.querySelector('#consultation-form');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const lines=[...data.entries()].map(([k,v])=>`${k}: ${v}`).join('\n');const subject=encodeURIComponent('Piano Consultation Request');const body=encodeURIComponent(lines);const email=form.dataset.email||'YOUR_EMAIL_ADDRESS';if(email==='YOUR_EMAIL_ADDRESS'){alert('The form is ready, but the studio email address has not been configured yet. Please email the studio directly.');return;}window.location.href=`mailto:${email}?subject=${subject}&body=${body}`;});}
});
