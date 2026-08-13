/* ==========================================================================
   LUMIÈRE SPA & BEAUTY — auth.js (login.html & registo.html)
   ========================================================================== */

function setSession(user){
  const session = { id:user.id, nome:user.nome, email:user.email, telefone:user.telefone };
  localStorage.setItem(DB_KEYS.session, JSON.stringify(session));
}

function logout(){
  localStorage.removeItem(DB_KEYS.session);
  window.location.href = 'index.html';
}

function initLoginPage(){
  const redirectTo = new URLSearchParams(window.location.search).get('next') || 'index.html';

  const form = document.getElementById('login-form');
  const emailField = document.getElementById('field-email');
  const passField = document.getElementById('field-senha');

  document.getElementById('fill-demo-btn')?.addEventListener('click', () => {
    document.getElementById('l-email').value = 'cliente@lumiere.ao';
    document.getElementById('l-senha').value = 'cliente123';
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    emailField.classList.remove('has-error');
    passField.classList.remove('has-error');

    const email = document.getElementById('l-email').value.trim().toLowerCase();
    const senha = document.getElementById('l-senha').value;

    const user = DB.get('users').find(u => u.email.toLowerCase() === email);

    if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      emailField.classList.add('has-error');
      return;
    }
    if(!user || user.senha !== senha){
      passField.classList.add('has-error');
      passField.querySelector('.error-msg').textContent = 'E-mail ou palavra-passe incorretos.';
      return;
    }

    setSession(user);
    showToast(`Bem-vinda de volta, ${user.nome.split(' ')[0]}!`, 'success');
    setTimeout(() => { window.location.href = redirectTo; }, 700);
  });

  document.getElementById('forgot-link')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Um link de recuperação seria enviado para o seu e-mail (simulação).', 'success');
  });
}

function initRegistoPage(){
  const form = document.getElementById('registo-form');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    ['nome','telefone','email','senha','confirmar'].forEach(f => document.getElementById('field-'+f).classList.remove('has-error'));

    const nome = document.getElementById('r-nome').value.trim();
    const telefone = document.getElementById('r-telefone').value.trim();
    const email = document.getElementById('r-email').value.trim().toLowerCase();
    const senha = document.getElementById('r-senha').value;
    const confirmar = document.getElementById('r-confirmar').value;

    let valid = true;
    if(nome.length < 3){ document.getElementById('field-nome').classList.add('has-error'); valid = false; }
    if(telefone.length < 9){ document.getElementById('field-telefone').classList.add('has-error'); valid = false; }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ document.getElementById('field-email').classList.add('has-error'); valid = false; }

    const existing = DB.get('users').some(u => u.email.toLowerCase() === email);
    if(existing){ document.getElementById('field-email').classList.add('has-error'); document.getElementById('field-email').querySelector('.error-msg').textContent = 'Já existe uma conta com este e-mail.'; valid = false; }

    if(senha.length < 6){ document.getElementById('field-senha').classList.add('has-error'); valid = false; }
    if(confirmar !== senha){ document.getElementById('field-confirmar').classList.add('has-error'); valid = false; }

    if(!valid){ showToast('Por favor corrija os campos assinalados.', 'error'); return; }

    const user = DB.add('users', { id: uid('usr'), nome, telefone, email, senha });
    setSession(user);
    showToast('Conta criada com sucesso. Bem-vinda ao Lumière!', 'success');
    setTimeout(() => { window.location.href = 'index.html'; }, 700);
  });
}
