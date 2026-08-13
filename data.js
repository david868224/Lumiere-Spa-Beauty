/* ==========================================================================
   LUMIÈRE SPA & BEAUTY — data.js
   Dados fictícios + camada de acesso ao localStorage
   ========================================================================== */

const DB_KEYS = {
  services: 'lumiere_services',
  professionals: 'lumiere_professionals',
  testimonials: 'lumiere_testimonials',
  appointments: 'lumiere_appointments',
  users: 'lumiere_users',
  session: 'lumiere_session',
  seeded: 'lumiere_seeded_v1'
};

const TIME_SLOTS = ['09:00','10:00','11:00','12:00','14:00','15:00','16:00','17:00','18:00','19:00'];

const ESTADOS_AGENDAMENTO = [
  { id: 'pendente',   label: 'Pendente',   badge: 'badge-yellow' },
  { id: 'confirmado', label: 'Confirmado', badge: 'badge-green' },
  { id: 'concluido',  label: 'Concluído',  badge: 'badge-dark'   },
  { id: 'cancelado',  label: 'Cancelado',  badge: 'badge-red'    },
];

function pad(n){ return n < 10 ? '0'+n : ''+n; }
function isoDate(d){ return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`; }
function addDays(base, days){ const d = new Date(base); d.setDate(d.getDate()+days); return d; }

function seedData(){
  const services = [
    // SPA
    { id:'srv1',  categoria:'Spa',      nome:'Massagem relaxante',   descricao:'Massagem corporal suave que alivia tensões e promove relaxamento profundo.', duracao:50, preco:20000 },
    { id:'srv2',  categoria:'Spa',      nome:'Massagem terapêutica', descricao:'Técnica direcionada ao alívio de dores musculares e tensões acumuladas.', duracao:60, preco:25000 },
    { id:'srv3',  categoria:'Spa',      nome:'Spa dos pés',          descricao:'Ritual completo de hidratação e relaxamento para os seus pés.', duracao:40, preco:15000 },
    { id:'srv4',  categoria:'Spa',      nome:'Tratamento corporal',  descricao:'Esfoliação e hidratação profunda para uma pele renovada.', duracao:70, preco:30000 },
    // CABELO
    { id:'srv5',  categoria:'Cabelo',   nome:'Corte feminino',       descricao:'Corte personalizado de acordo com o seu estilo e tipo de cabelo.', duracao:45, preco:12000 },
    { id:'srv6',  categoria:'Cabelo',   nome:'Escova',                descricao:'Escova modeladora com acabamento suave e brilhante.', duracao:40, preco:10000 },
    { id:'srv7',  categoria:'Cabelo',   nome:'Hidratação',            descricao:'Tratamento intensivo para cabelos ressecados ou danificados.', duracao:50, preco:15000 },
    { id:'srv8',  categoria:'Cabelo',   nome:'Tratamento capilar',    descricao:'Reconstrução profunda para devolver força e brilho ao cabelo.', duracao:60, preco:20000 },
    // UNHAS
    { id:'srv9',  categoria:'Unhas',    nome:'Manicure',              descricao:'Cuidado completo das unhas das mãos com acabamento impecável.', duracao:35, preco:8000 },
    { id:'srv10', categoria:'Unhas',    nome:'Pedicure',              descricao:'Tratamento relaxante e estético para os pés.', duracao:40, preco:10000 },
    { id:'srv11', categoria:'Unhas',    nome:'Manicure + Pedicure',   descricao:'O combo completo para mãos e pés perfeitos.', duracao:70, preco:16000 },
    { id:'srv12', categoria:'Unhas',    nome:'Nail Art',              descricao:'Design personalizado para unhas únicas e criativas.', duracao:50, preco:12000 },
    // ESTÉTICA
    { id:'srv13', categoria:'Estética', nome:'Limpeza facial',        descricao:'Higienização profunda que revitaliza e purifica a pele do rosto.', duracao:50, preco:18000 },
    { id:'srv14', categoria:'Estética', nome:'Design de sobrancelhas',descricao:'Modelação precisa que realça o olhar de forma natural.', duracao:25, preco:7000 },
    { id:'srv15', categoria:'Estética', nome:'Depilação',             descricao:'Remoção de pelos com técnica suave e cuidadosa.', duracao:35, preco:10000 },
    { id:'srv16', categoria:'Estética', nome:'Tratamento facial premium', descricao:'Protocolo avançado de rejuvenescimento e hidratação facial.', duracao:65, preco:25000 },
  ];

  const professionals = [
    { id:'pro1', nome:'Ana Silva',       especialidade:'Especialista em estética', categoria:'Estética', avaliacao:4.9, descricao:'Ana é referência em tratamentos faciais, com um olhar atento a cada tipo de pele.', horario:'Segunda — Sábado, 09:00 — 19:00' },
    { id:'pro2', nome:'Mariana Costa',   especialidade:'Especialista em cabelo',   categoria:'Cabelo',   avaliacao:4.8, descricao:'Mariana combina técnica e sensibilidade para realçar a beleza natural de cada cabelo.', horario:'Terça — Sábado, 10:00 — 20:00' },
    { id:'pro3', nome:'Beatriz Manuel',  especialidade:'Especialista em massagens',categoria:'Spa',      avaliacao:5.0, descricao:'Beatriz é especialista em massoterapia, com anos de prática dedicados ao bem-estar dos clientes.', horario:'Segunda — Sábado, 09:00 — 19:00' },
    { id:'pro4', nome:'Cláudia Santos',  especialidade:'Especialista em unhas',    categoria:'Unhas',    avaliacao:4.9, descricao:'Cláudia tem um cuidado minucioso com o detalhe, do clássico ao nail art mais elaborado.', horario:'Segunda — Sexta, 09:00 — 18:00' },
  ];

  const testimonials = [
    { id:'tst1', nome:'Carla M.', nota:5, texto:'O ambiente é maravilhoso e o atendimento foi impecável. Saí completamente renovada.' },
    { id:'tst2', nome:'Isabel N.', nota:5, texto:'A Beatriz tem mãos de fada. A massagem foi exatamente o que eu precisava depois de uma semana difícil.' },
    { id:'tst3', nome:'Teresa K.', nota:5, texto:'Marquei o Beauty Glow e o resultado superou as expectativas. Já sou cliente fixa do Lumière.' },
  ];

  const users = [
    { id:'usr1', nome:'Cliente Demonstração', email:'cliente@lumiere.ao', telefone:'+244 923 456 789', senha:'cliente123' },
  ];

  function genCode(i){ return 'LUM-' + String(3100 + i); }

  const appointments = [
    { id:'apt1', codigo:genCode(1), clienteId:'usr1', nome:'Cliente Demonstração', telefone:'+244 923 456 789', email:'cliente@lumiere.ao',
      servicoId:'srv1', profissionalId:'pro3', data: isoDate(addDays(new Date(),3)), hora:'15:00', observacoes:'', estado:'confirmado', criadoEm: isoDate(addDays(new Date(),-2)) },
    { id:'apt2', codigo:genCode(2), clienteId:'usr1', nome:'Cliente Demonstração', telefone:'+244 923 456 789', email:'cliente@lumiere.ao',
      servicoId:'srv13', profissionalId:'pro1', data: isoDate(addDays(new Date(),6)), hora:'11:00', observacoes:'Pele sensível.', estado:'pendente', criadoEm: isoDate(addDays(new Date(),-1)) },
    { id:'apt3', codigo:genCode(3), clienteId:'usr1', nome:'Cliente Demonstração', telefone:'+244 923 456 789', email:'cliente@lumiere.ao',
      servicoId:'srv9', profissionalId:'pro4', data: isoDate(addDays(new Date(),-9)), hora:'10:00', observacoes:'', estado:'concluido', criadoEm: isoDate(addDays(new Date(),-11)) },
    { id:'apt4', codigo:genCode(4), clienteId:'usr1', nome:'Cliente Demonstração', telefone:'+244 923 456 789', email:'cliente@lumiere.ao',
      servicoId:'srv6', profissionalId:'pro2', data: isoDate(addDays(new Date(),-18)), hora:'16:00', observacoes:'', estado:'concluido', criadoEm: isoDate(addDays(new Date(),-20)) },
    { id:'apt5', codigo:genCode(5), clienteId:'usr1', nome:'Cliente Demonstração', telefone:'+244 923 456 789', email:'cliente@lumiere.ao',
      servicoId:'srv4', profissionalId:'pro3', data: isoDate(addDays(new Date(),-4)), hora:'14:00', observacoes:'', estado:'cancelado', criadoEm: isoDate(addDays(new Date(),-7)) },
    // horários já ocupados por outros clientes, para simular indisponibilidade no calendário
    { id:'apt6', codigo:genCode(6), clienteId:null, nome:'Sara Neto', telefone:'+244 912 000 111', email:'',
      servicoId:'srv1', profissionalId:'pro3', data: isoDate(addDays(new Date(),3)), hora:'09:00', observacoes:'', estado:'confirmado', criadoEm: isoDate(addDays(new Date(),-3)) },
    { id:'apt7', codigo:genCode(7), clienteId:null, nome:'Filomena Costa', telefone:'+244 912 000 112', email:'',
      servicoId:'srv2', profissionalId:'pro3', data: isoDate(addDays(new Date(),3)), hora:'10:00', observacoes:'', estado:'confirmado', criadoEm: isoDate(addDays(new Date(),-3)) },
    { id:'apt8', codigo:genCode(8), clienteId:null, nome:'Ines Baptista', telefone:'+244 912 000 113', email:'',
      servicoId:'srv13', profissionalId:'pro1', data: isoDate(addDays(new Date(),2)), hora:'14:00', observacoes:'', estado:'confirmado', criadoEm: isoDate(addDays(new Date(),-3)) },
  ];

  localStorage.setItem(DB_KEYS.services, JSON.stringify(services));
  localStorage.setItem(DB_KEYS.professionals, JSON.stringify(professionals));
  localStorage.setItem(DB_KEYS.testimonials, JSON.stringify(testimonials));
  localStorage.setItem(DB_KEYS.users, JSON.stringify(users));
  localStorage.setItem(DB_KEYS.appointments, JSON.stringify(appointments));
  localStorage.setItem(DB_KEYS.seeded, 'true');
}

function ensureSeeded(){
  if(!localStorage.getItem(DB_KEYS.seeded)){
    seedData();
  }
}
ensureSeeded();

const DB = {
  get(collection){
    try { return JSON.parse(localStorage.getItem(DB_KEYS[collection])) || []; }
    catch(e){ return []; }
  },
  set(collection, arr){ localStorage.setItem(DB_KEYS[collection], JSON.stringify(arr)); },
  find(collection, id){ return this.get(collection).find(x => x.id === id) || null; },
  add(collection, item){ const arr = this.get(collection); arr.push(item); this.set(collection, arr); return item; },
  update(collection, id, patch){
    const arr = this.get(collection);
    const idx = arr.findIndex(x => x.id === id);
    if(idx === -1) return null;
    arr[idx] = { ...arr[idx], ...patch };
    this.set(collection, arr);
    return arr[idx];
  },
  remove(collection, id){
    const arr = this.get(collection).filter(x => x.id !== id);
    this.set(collection, arr);
  },
  resetDemo(){
    Object.values(DB_KEYS).forEach(k => localStorage.removeItem(k));
    seedData();
    localStorage.removeItem(DB_KEYS.session);
  }
};

function uid(prefix){ return prefix + '_' + Math.random().toString(36).slice(2,9); }

/* ---------- Disponibilidade ---------- */

function horariosOcupados(profissionalId, dataIso){
  return DB.get('appointments')
    .filter(a => a.profissionalId === profissionalId && a.data === dataIso && a.estado !== 'cancelado')
    .map(a => a.hora);
}

/* ---------- Helpers de apresentação ---------- */

function fmtKz(v){ return (v || 0).toLocaleString('pt-PT') + ' Kz'; }

function fmtDataLonga(iso){
  const meses = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  const [y,m,d] = iso.split('-').map(Number);
  return `${d} de ${meses[m-1]} de ${y}`;
}
function fmtDateLong(iso){ return fmtDataLonga(iso); }

function fmtDataCurta(iso){
  const [y,m,d] = iso.split('-').map(Number);
  return `${pad(d)}/${pad(m)}/${y}`;
}
function fmtDateShort(iso){ return fmtDataCurta(iso); }

function servicoNome(id){ const s = DB.find('services', id); return s ? s.nome : '—'; }
function profissionalNome(id){ const p = DB.find('professionals', id); return p ? p.nome : '—'; }

function initials(nome){
  return nome.split(' ').filter(Boolean).slice(0,2).map(p => p[0].toUpperCase()).join('');
}

function estadoInfo(id){ return ESTADOS_AGENDAMENTO.find(e => e.id === id) || ESTADOS_AGENDAMENTO[0]; }

function estrelas(nota){
  const cheias = Math.round(nota);
  let out = '';
  for(let i=1;i<=5;i++){ out += i <= cheias ? '★' : '☆'; }
  return out;
}

function currentUser(){
  try { return JSON.parse(localStorage.getItem(DB_KEYS.session)); }
  catch(e){ return null; }
}
