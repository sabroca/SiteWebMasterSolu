
// Mobile nav
const toggle = document.querySelector('.mobile-toggle');
const navList = document.querySelector('nav ul');
if (toggle){
  toggle.addEventListener('click', () => navList.classList.toggle('show'));
}

// Simple contact form (demo only)
const form = document.querySelector('#contact-form');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const ok = data.nome && data.email && data.mensagem;
    const msg = document.querySelector('#form-msg');
    if(ok){
      msg.textContent = 'Obrigado! Recebemos sua mensagem e logo retornaremos.';
      msg.style.color = '#2bd4a4';
      form.reset();
    }else{
      msg.textContent = 'Por favor, preencha todos os campos obrigatórios.';
      msg.style.color = '#ffb4b4';
    }
  });
}
