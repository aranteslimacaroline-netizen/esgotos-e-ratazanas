// Vantagem vale +2 e desvantagem vale -2 no teste. Aqui fica de onde cada uma vem.
// Sem "quando" o efeito vale sempre e já entra no número. Com "quando" ele aparece como lembrete e é ligado na hora de rolar.
const CONDICOES = [
  ['abalado','Abalado','−1 em todos os testes.'],['amedrontado','Amedrontado','Use todas as ações para fugir da fonte do medo.'],['atordoado','Atordoado','Você não age, mas ainda reage.'],
  ['caido','Caído','Desvantagem em Pancadaria, Vantagem em Arremessar e vulnerável.'],['cego','Cego','Desvantagem dupla em acerto, Faro e Investigar.'],['confuso','Confuso','Em cada ação importante, o Mestre pode pedir 1d6. 1: o oposto. 2 e 3: nada. 4 e 5: com desvantagem. 6: a confusão acaba.'],
  ['descontrolado','Descontrolado','Você não se afasta de ninguém e usa todas as ações para atacar quem alcançar.'],['desequilibrado','Desequilibrado','Desvantagem em Acrobacia, Reflexos e Atletismo.'],['distraido','Distraído','Você não usa reações.'],
  ['doente','Doente','Desvantagem em Vigor e Força. Não recupera vida nem foco em interlúdio.'],['envenenado','Envenenado','Perde 1d4 de vida por turno. Desvantagem em Vigor e Força.'],['exausto','Exausto','Desvantagem em todos os testes e metade do deslocamento.'],
  ['frustrado','Frustrado','Desvantagem em Esperteza e Manha. Vontade DT 10 para usar habilidades e magias.'],['imobilizado','Imobilizado','Você não se move, mas age.'],['lento','Lento','Metade do movimento.'],['paralisado','Paralisado','Você não age.'],
  ['queimando','Queimando','1d6 de dano no início do turno. Uma ação padrão apaga.'],['sangrando','Sangrando','1d4 de dano no início do turno. Uma ação padrão estanca. Acumula.'],['silenciado','Silenciado','Não fala nem usa magias Divinas ou Hipnóticas.'],['vulneravel','Vulnerável','−2 na DN, e ataques contra você têm vantagem.']
].map(([id,nome,desc])=>({id,nome,desc}));
const POR_HAB = {
  barbaro_mente:[['vontade',2,'em testes de resistência']], clerigo_conhecimento:[['religiao',2,'para achar fraquezas de criaturas'],['sabedoria',2,'para achar fraquezas de criaturas']],
  feral_instinto:[['faro',2,'para rastrear pestes selvagens'],['sobrevivencia',2,'para rastrear pestes selvagens']], guerreiro_folego:[['fortitude',2,'contra exaustão ou para manter o fôlego']],
  ladino_armadilhas:[['investigar',2,'para detectar armadilhas'],['faro',2,'para detectar armadilhas'],['reflexos',2,'contra armadilhas que você ativou']], ladino_escapista:[['reflexos',2,'para escapar de um agarrão, com 2 PF'],['acrobacia',2,'para escapar de um agarrão, com 2 PF']],
  ladino_evasiva:[['vontade',2,'contra Lábia ou Intimidar']], mago_analise:[['magico',2,'para identificar magia']], pirata_saqueador:[['patinhas',2]],
  magia_dissipar:[['fortitude',2,'para resistir a magias'],['reflexos',2,'para resistir a magias'],['vontade',2,'para resistir a magias']]
};
const POR_CODIGO = {silencio:['labia','para mentir'],verdade:['vontade','para resistir a amedrontado'],segredo:['esgueirar','quando se move sozinho'],coletor:['sobrevivencia','para achar comida, água ou abrigo'],sombra:['iniciativa','no escuro completo']};
function efeitosDe(f,k,codigo){
  const E={}; PERICIAS.forEach(p=>E[p.id]=[]);
  const por=(per,v,de,quando)=>E[per].push({v,de,quando:quando||''}), usa=k.mochila.filter(x=>x.uso), mel=(x,id)=>x.mels.some(m=>m.id===id);
  for(const x of usa){
    if((x.it.id==='media'||x.it.id==='pesada')&&!mel(x,'forro')) por('esgueirar',-2,x.it.nome);
    if(x.it.id==='pesada'){por('acrobacia',-2,x.it.nome);por('atletismo',-2,x.it.nome)}
    if(x.it.id==='escudao') por('acrobacia',-2,x.it.nome);
    if(mel(x,'adorno')) por('labia',2,'Adorno brilhante','em negociações');
    if(mel(x,'juntas')) por('reflexos',2,'Juntas articuladas','em testes de resistência');
  }
  // Kit de perícia e vestimenta: +1 na perícia que a pessoa escolheu.
  for(const x of k.mochila) if((x.it.id==='kit'||x.it.id==='vestimenta')&&x.m.per&&!E[x.m.per].some(y=>y.de===x.it.nome)) por(x.m.per,1,x.it.nome);
  if(!k.mochila.some(x=>x.it.id==='socorro')&&!k.habs.some(h=>/Improvisado/.test(h.nome))) por('remediador',-2,'Sem kit de socorro');
  if(k.origem&&k.origem.id==='batedor') por('iniciativa',2,'Sentinela','em combate que começa com emboscada');
  if(k.escolhas.some(o=>o[0]==='chao')||k.degraus.some(d=>(d.multiEsc||[]).some(o=>o&&o[0]==='chao'))) por('pancadaria',2,'Caminho do Chão','para agarrar e imobilizar');
  if(k.escolhas.some(o=>o[0]==='imediata')) por('iniciativa',1+(k.classe.id==='guerreiro'?k.melhoras:0),'Postura Imediata',k.posturas.some(p=>p.id==='imediata')?'':'com a postura ativa');
  k.habs.forEach(h=>(POR_HAB[h.id]||[]).forEach(([p,v,q])=>por(p,v,h.nome,q)));
  const rc=f.rec||{};
  if(rc.avPer&&E[rc.avPer]&&[k.classe,...k.degraus.map(d=>d.multi)].some(x=>x&&x.id==='ladino')) por(rc.avPer,2*(rc.avalia||1),'Avaliação de cena');
  if(codigo&&POR_CODIGO[codigo.id]) por(POR_CODIGO[codigo.id][0],2,'Código: '+codigo.nome,POR_CODIGO[codigo.id][1]);
  // Quem está morrendo fica caído e vulnerável.
  const c=f.pvAgora===0?[...new Set([...(f.cond||[]),'caido'])]:f.cond||[], tem=x=>c.includes(x), atr=(l,v,de)=>PERICIAS.forEach(p=>l.includes(p.atr)&&por(p.id,v,de));
  if(tem('abalado')) atr(['for','vig','lig','esp','man'],-1,'Abalado'); if(tem('exausto')) atr(['for','vig','lig','esp','man'],-2,'Exausto');
  if(tem('doente')) atr(['for','vig'],-2,'Doente'); if(tem('envenenado')) atr(['for','vig'],-2,'Envenenado'); if(tem('frustrado')) atr(['esp','man'],-2,'Frustrado');
  if(tem('caido')){por('pancadaria',-2,'Caído');por('arremessar',2,'Caído')} if(tem('cego')){por('faro',-4,'Cego');por('investigar',-4,'Cego')}
  if(tem('desequilibrado')) ['acrobacia','reflexos','atletismo'].forEach(p=>por(p,-2,'Desequilibrado'));
  const fixo={}; PERICIAS.forEach(p=>fixo[p.id]=E[p.id].filter(x=>!x.quando).reduce((s,x)=>s+x.v,0));
  return {por:E,fixo,dn:tem('caido')||tem('vulneravel')?-2:0,cego:tem('cego')?-4:0};
}
// Posturas do Guerreiro. As avançadas vêm de Conhecimento Aplicado.
function posturasDe(f,k){
  const daClasse=k.classe&&k.classe.id==='guerreiro', multi=k.degraus.filter(d=>d.multi&&d.multi.id==='guerreiro').flatMap(d=>d.multiEsc.filter(Boolean));
  const m=1+(daClasse?k.melhoras:0), tem=id=>k.habs.some(h=>h.id===id), sabe=(daClasse?k.escolhas:multi).map(o=>o[0]);
  const todas=[{id:'ofensiva',nome:'Ofensiva',dano:2*m,txt:`+${2*m} de dano`},{id:'defensiva',nome:'Defensiva',dn:m,txt:`+${m} na DN`},{id:'arco',nome:'De arco',acertoLonge:m,txt:`+${m} no acerto a distância`},{id:'imediata',nome:'Imediata',txt:`+${m} na iniciativa`}].filter(p=>sabe.includes(p.id)||(sabe.length&&tem('guerreiro_especialista')&&(p.id!=='arco'||k.niveis.arremessar)));
  if(tem('guerreiro_aplicado')) todas.push({id:'traicoeira',nome:'Traiçoeira',margem:m,txt:`+${m} na margem de crítico`},{id:'suicida',nome:'Suicida',dn:-m,dano:3*m,txt:`−${m} na DN, +${3*m} de dano`});
  const max=tem('guerreiro_mestre')?2:1, quer=f.postura||sabe.slice(0,1);
  return {todas,max,ativas:todas.filter(p=>quer.includes(p.id)).slice(0,max)};
}
// O que muda a DN só por um momento: a pessoa liga e desliga na aba Jogar.
function defesasDe(k){
  const l=[], tem=id=>k.habs.some(h=>h.id===id), esc=id=>k.escolhas.some(o=>o[0]===id)||k.degraus.some(d=>(d.multiEsc||[]).some(o=>o&&o[0]===id)), por=(id,nome,v,quando)=>v&&l.push({id,nome,v,quando});
  por('esquivar','Esquivar',k.niveis.reflexos||0,'reação, soma sua perícia de Reflexos');
  if(tem('pirata_aparar')) por('aparar','Postura de Aparar',k.niveis.pancadaria||0,'reação, soma sua Pancadaria');
  if(tem('barbaro_feroz')) por('feroz','Ataque Feroz',-4,'até o próximo turno');
  if(tem('bardo_sincronia')) por('danca','Sincronia Perfeita',3,'ao usar a dança'); else if(esc('danca')) por('danca','Escola de Danças',1,'ao trocar de lugar');
  if(tem('bardo_interrupcao')) por('interrupcao','Interrupção',1,'se o teste falhar');
  if(k.habs.some(h=>/_queda$/.test(h.id))) por('queda','Queda Controlada',2,'ao ser derrubado');
  if(k.codigo&&k.codigo.id==='esperanca') por('esperanca','Código da Esperança',1,'ao lado de um aliado');
  return l;
}
const nomeEfeito = v => ({1:'Bônus +',2:'Vantagem +',4:'Vantagem dupla +'}[v]||{'-1':'Penalidade −','-2':'Desvantagem −','-4':'Desvantagem dupla −'}[v]||(v>0?'Bônus +':'Penalidade −'))+Math.abs(v);
