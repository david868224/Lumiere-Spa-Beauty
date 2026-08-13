/* ==========================================================================
   LUMIÈRE SPA & BEAUTY — profile.js (perfil.html)
   ========================================================================== */

function initProfilePage(){
  const session = currentUser();
  const guestWrap = document.getElementById('profile-guest');
  const profileWrap = document.getElementById('profile-content');

  if(!session){
    guestWrap.style.display = 'block';
    profileWrap.style.display = 'none';
    return;
  }
  guestWrap.style.display = 'none';
  profileWrap.style.display = 'block';

  const user = DB.find('users', session.id);
  if(!user){ logout(); return; }

  document.getElementById('avatar-initials').textContent = initials(user.nome);
  document.getElementById('greet-nome').textContent = user.nome.split(' ')[0];
  document.getElementById('p-nome').value = user.nome;
  document.getElementById('p-telefone').value = user.telefone;
  document.getElementById('p-email').value = user.email;

  const myAppointments = DB.get('appointments').filter(a => a.clienteId === user.id);
  document.getElementById('stat-total').textContent = myAppointments.length;
  document.getElementById('stat-concluidos').textContent = myAppointments.filter(a => a.estado === 'concluido').length;
  const proximo = myAppointments
    .filter(a => ['pendente','confirmado'].includes(a.estado))
    .sort((a,b) => new Date(a.data+'T'+a.hora) - new Date(b.data+'T'+b.hora))[0];
  document.getElementById('stat-proximo').textContent = proximo ? fmtDateShort(proximo.data) : '—';

  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    ['nome','telefone','email'].forEach(f => document.getElementById('field-'+f).classList.remove('has-error'));

    const nome = document.getElementById('p-nome').value.trim();
    const telefone = document.getElementById('p-telefone').value.trim();
    const email = document.getElementById('p-email').value.trim().toLowerCase();

    let valid = true;
    if(nome.length < 3){ document.getElementById('field-nome').classList.add('has-error'); valid = false; }
    if(telefone.length < 9){ document.getElementById('field-telefone').classList.add('has-error'); valid = false; }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ document.getElementById('field-email').classList.add('has-error'); valid = false; }

    const emailEmUso = DB.get('users').some(u => u.email.toLowerCase() === email && u.id !== user.id);
    if(emailEmUso){ document.getElementById('field-email').classList.add('has-error'); document.getElementById('field-email').querySelector('.error-msg').textContent = 'Este e-mail já está associado a outra conta.'; valid = false; }

    if(!valid){ showToast('Verifique os campos assinalados.', 'error'); return; }

    DB.update('users', user.id, { nome, telefone, email });
    setSession({ id:user.id, nome, telefone, email });
    document.getElementById('avatar-initials').textContent = initials(nome);
    document.getElementById('greet-nome').textContent = nome.split(' ')[0];
    showToast('Perfil atualizado com sucesso.', 'success');
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    confirmDialog({
      title:'Terminar sessão',
      message:'Tem a certeza que deseja terminar a sessão?',
      confirmLabel:'Terminar sessão',
      onConfirm: logout
    });
  });
}
