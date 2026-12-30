'use strict';
const el = id => document.getElementById(id);
const menu = document.querySelector('aside');
const money = cents => (cents / 100).toLocaleString('pt-BR', {style:'currency',currency:'BRL'});
const projects = [
  ['Lia Afiliada Hub','Automação comercial','Uma venda, dois avisos',
   'Uma venda de R$ 350 gera R$ 35 de comissão. Simule o reenvio da mesma confirmação ou uma nova venda.',
   'O mesmo ID pode existir em duas plataformas. A conciliação considera origem e ID juntos e calcula em centavos. Aqui ela roda em memória. Em produção, a gravação exigiria proteção transacional contra eventos simultâneos.',lia],
  ['Ata de Ausência','Investigação em Godot','O registro desaparecido',
   'Examine os dois documentos e confronte as datas para abrir uma nova linha de investigação.',
   'Cada pista tem um identificador único. Revisitar um documento não avança a história duas vezes. Este pequeno caso foi escrito para o portfólio e não revela o roteiro do jogo.',ata],
  ['Vale do Ipê','Jogo rural em Godot','Uma tarde na fazenda',
   'Plante, regue e colha. Salve a qualquer momento e recarregue a página para retomar a partida neste navegador.',
   'O jogo de origem usa Godot. Neste recorte web, uma sequência de estados impede colher antes de regar. A gravação inclui a versão do formato e a leitura verifica os limites antes de restaurar.',vale],
  ['Evolaro','Aplicativo de treino','Recuperar uma sessão',
   'Registre séries fictícias, crie uma cópia e simule uma interrupção. Restaure o último ponto salvo.',
   'O exemplo separa o estado em uso da cópia em memória. A restauração valida o formato antes de substituir a sessão. Fechar ou atualizar a página encerra este exemplo.',evolaro]
];

function show(value, detail, message) {
  const main = document.createElement('strong');
  main.textContent = value;
  el('display').replaceChildren(main, detail);
  el('message').textContent = message;
}
function action(label, handler) {
  const button = document.createElement('button');
  button.textContent = label;
  button.onclick = handler;
  el('actions').append(button);
  return button;
}
function lia() {
  const events = [{source:'Loja', id:1, amount:3500}];
  function render(message) {
    const {cents, count, duplicates} = reconcile(events);
    show(money(cents), 'Avisos: '+events.length+' · Vendas únicas: '+count+' · Repetições: '+duplicates,message);
  }
  action('Reenviar aviso',()=>{events.push(events[0]);render('Aviso repetido. O saldo foi preservado.')});
  action('Nova venda',()=>{events.push({...events[0],id:events.length+1});render('Uma nova comissão entrou no saldo.')});
  action('Reiniciar',()=>{events.length=1;render('Cenário reiniciado.')});
  render('O primeiro aviso já foi processado.');
}
function ata() {
  const clues = new Set();
  function inspect(name,body) {
    clues.add(name);
    compare.disabled = clues.size < 2;
    show(name,body,clues.size+' de 2 documentos examinados.');
  }
  action('Ler protocolo',()=>inspect('Protocolo','Entrada de um envelope lacrado em 14 de maio.'));
  action('Ler recibo',()=>inspect('Recibo','Retirada do mesmo envelope em 12 de maio.'));
  const compare = action('Comparar',()=>show('2 dias','A retirada antecede a entrada.','Nova pista liberada. Quem registrou a retirada?'));
  compare.disabled = true;
  show('Arquivo municipal','Pasta 27 · Maio','Escolha um documento para começar.');
}
function vale() {
  const key = 'portfolio.ipe.v1';
  let step = 0;
  const labels = ['Plantar','Regar','Colher','Novo ciclo'];
  const next = action(labels[0],()=>{step=(step+1)%4;render('Salve para manter esta etapa.')});
  action('Salvar partida',()=>{
    try {localStorage.setItem(key,JSON.stringify({version:1,step}));render('Partida salva neste navegador.')}
    catch {render('Não foi possível salvar. O navegador bloqueou a gravação.')}
  });
  function render(message) {
    next.textContent = labels[step];
    show(['Terra pronta','Semente plantada','Horta regada','Colheita feita'][step],step+' de 3 etapas',message);
  }
  try {
    const raw = localStorage.getItem(key);
    if (raw !== null) step = restore(raw);
    render(raw === null ? 'Comece pela semeadura.' : 'Partida recuperada.');
  } catch {render('Não foi possível carregar. Novo ciclo iniciado.')}
}
function evolaro() {
  let step=0, copy;
  function render(message){show(step+' de 3 séries',copy?'Cópia disponível':'Sem cópia',message)}
  action('Registrar série',()=>{step=Math.min(3,step+1);render(step===3?'Treino completo.':'Série registrada.')});
  action('Criar cópia',()=>{copy=JSON.stringify({step,version:1});render('Cópia guardada nesta página.')});
  action('Interromper',()=>{step=0;render('Sessão interrompida.')});
  action('Restaurar',()=>{if(!copy)return render('Crie uma cópia primeiro.');step=restore(copy);render('Sessão recuperada.')});
  render('Registre uma série para começar.');
}
projects.forEach(([name,description,title,intro,notes,start],index)=>{
  const button = document.createElement('button');
  const caption = document.createElement('small');
  caption.textContent = description;
  button.append(name,caption);
  menu.append(button);
  button.onclick = ()=>{
    for (const item of menu.children) item.setAttribute('aria-pressed',String(item===button));
    el('title').textContent=title;
    el('tag').textContent=name+' · Demonstração web';
    el('notes').textContent=notes;
    el('intro').textContent=intro;
    el('actions').replaceChildren();
    start();
  };
  if (!index) button.click();
});
