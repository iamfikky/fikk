document.addEventListener('DOMContentLoaded', function(){
  const nav = document.querySelector('.nav');
  const btn = document.getElementById('navToggle');
  if(btn && nav){
    btn.addEventListener('click', ()=> nav.classList.toggle('open'))
  }
});
