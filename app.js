{
const $=s=>document.querySelector(s), app=$('#app'), jan=$('#janela');
const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sinal=n=>n>0?'+'+n:n<0?'−'+-n:'0';
const TEXTOS=['nome','jogador','generoTexto','pronomes','idade','reino','aparencia','personalidade','historia','queijo','itens'];
const ABAS=[['rato','Personagem'],['visual','Aparência'],['classe','Classe'],['pericias','Perícias'],['equip','Equipamento'],['magias','Magias'],['pestes','Pestes'],['jogar','Jogar']];
let E={tela:'',id:null,modo:'rato',aba:'criar',vis:'cabelo',cor:'',gr:{esc:'fogo',n:1},pk:{esc:'fogo',n:1},comp:[],qtd:1,sumiu:null,cap:'comeco',busca:'',volta:null,voltaPerfil:null}, fichas=[], f=null, c=null, alvo=null;

// Toda ficha que entra (salva ou importada) passa por aqui.
function limpar(x){
  x=x&&typeof x==='object'?x:{};
  const o={id:typeof x.id==='string'&&/^[a-z0-9]{6,20}$/.test(x.id)?x.id:Math.random().toString(36).slice(2,10)+'00'};
  for(const t of TEXTOS) o[t]=typeof x[t]==='string'?x[t].slice(0,5000):'';
  const um=(l,v)=>l.some(y=>y.id===v)?v:null, lista=(v,n)=>Array.isArray(v)?Array.from(v.slice(0,n),y=>um(PERICIAS,y)):[];
  o.raca=um(RACAS,x.raca);o.origem=um(ORIGENS,x.origem);o.classe=um(CLASSES,x.classe);o.mutacao=um(MUTACOES,x.mutacao);o.reforco=um(PERICIAS,x.reforco);
  o.extras=lista(x.extras,5);o.livres=lista(x.livres,2);o.trocas=lista(x.trocas,8);
  o.escolhas=Array.isArray(x.escolhas)?x.escolhas.filter(y=>typeof y==='string').slice(0,4):[];
  o.pontos={};let sobra=3;for(const {id} of ATRIBUTOS){const n=Math.max(0,Math.min(sobra,2,Math.floor(+(x.pontos||{})[id])||0));o.pontos[id]=n;sobra-=n}
  const n0=v=>v!==null&&v!==undefined&&Number.isFinite(+v)?Math.max(0,Math.min(9999,Math.floor(+v))):null;
  o.pvAgora=n0(x.pvAgora);o.pfAgora=n0(x.pfAgora);
  // Fichas antigas guardavam o gênero como texto livre e as tampinhas como total.
  o.genero=GENEROS.some(g=>g[0]===x.genero)?x.genero:null;
  if(!o.genero&&typeof x.genero==='string'&&x.genero.trim()){o.genero='outro';o.generoTexto=x.genero.slice(0,120)}
  o.nivel=Math.max(1,Math.min(6,Math.floor(+x.nivel)||1));
  o.ajuste=Number.isFinite(x.ajuste)?Math.max(-9999,Math.min(9999,Math.round(x.ajuste))):n0(x.tampinhas)!==null?n0(x.tampinhas)-TAMPINHAS[o.classe?1:0]:0;
  const obj=v=>v&&typeof v==='object'?v:{}, porNivel=fn=>v=>{const s={};for(const n of [2,3,4,5,6]){const y=fn(obj(v)[n]);if(y!=null)s[n]=y}return s};
  o.habs=porNivel(y=>um(HAB,y))(x.habs);o.habPer=porNivel(y=>y&&lista(y,2))(x.habPer);o.sobe=porNivel(y=>y&&lista(y,30).filter(Boolean))(x.sobe);
  o.sobeAtr=porNivel(y=>um(ATRIBUTOS,y))(x.sobeAtr);o.novaPer=porNivel(y=>um(PERICIAS,y))(x.novaPer);o.multi=porNivel(y=>um(CLASSES,y))(x.multi);
  o.escMulti=porNivel(y=>Array.isArray(y)?Array.from(y.slice(0,2),z=>typeof z==='string'?z:null):null)(x.escMulti);
  o.mochila=(Array.isArray(x.mochila)?x.mochila:[]).slice(0,200).filter(m=>m&&achar(ITENS,m.id)).map(m=>({id:m.id,per:['kit','vestimenta'].includes(m.id)&&!['arremessar','pancadaria'].includes(m.per)?um(PERICIAS,m.per):null,pago:!!m.pago&&achar(ITENS,m.id).preco!==null,uso:!!m.uso,mel:(Array.isArray(m.mel)?m.mel:[]).filter(y=>y&&achar(MELHORIAS,y.id)).slice(0,4).map(y=>({id:y.id,pago:!!y.pago}))}));
  const v=obj(x.visual),dentro=(l,y)=>l.some(z=>z[0]===y);o.visual={};
  for(const k of ['cabelo','olhos','roupa']) if(dentro(VISUAL[k],v[k])) o.visual[k]=v[k];
  for(const k of ['corCabelo','corRoupa']) if(dentro(CORES,v[k])) o.visual[k]=v[k];
  if(v.corOlhos===null||dentro(CORES,v.corOlhos)) o.visual.corOlhos=v.corOlhos; if(v.pelo===null||dentro(CORES_PELO,v.pelo)) o.visual.pelo=v.pelo;
  if(Array.isArray(v.itens)) o.visual.itens=v.itens.filter(y=>dentro(VISUAL.itens,y)||dentro(VISUAL.barba,y)).slice(0,30);
  const cs=obj(v.cores),cv={};for(const k of ['barba',...Object.keys(COR_ITEM),...Object.keys(PARTES).flatMap(r=>[r+1,r+2])]) if(dentro(CORES,cs[k])) cv[k]=cs[k]; if(Object.keys(cv).length) o.visual.cores=cv;
  o.magias={};for(const k of Object.keys(obj(x.magias)).filter(k=>/^[a-z0-9_]{3,24}$/.test(k)).slice(0,12)) if(Array.isArray(x.magias[k])) o.magias[k]=Array.from(x.magias[k].slice(0,20),y=>um(MAGIAS,y));
  o.codigo=um(CODIGOS,x.codigo);o.escola2=['fogo','agua','terra','eletricidade','hipnotica'].includes(x.escola2)?x.escola2:null;
  o.complementos=(Array.isArray(x.complementos)?x.complementos:[]).filter(y=>um(COMPLEMENTOS,y)).slice(0,2);o.cond=(Array.isArray(x.cond)?x.cond:[]).filter(y=>um(CONDICOES,y)).slice(0,20);
  const int=(v,a,b)=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(+v)?Math.max(a,Math.min(b,Math.round(+v))):null, txt=(v,n)=>typeof v==='string'?v.slice(0,n):null;
  o.rec=limparRec(x.rec);o.morte=int(x.morte,0,4)||0;o.dnExtra=int(x.dnExtra,-20,20)||0;o.dnBase=['lig','man'].includes(x.dnBase)?x.dnBase:null;
  o.def=(Array.isArray(x.def)?x.def:[]).filter(y=>typeof y==='string').slice(0,20);o.postura=Array.isArray(x.postura)?x.postura.filter(y=>typeof y==='string').slice(0,2):null;
  // Montarias e ajudantes moravam na mochila. Agora têm aba própria.
  const antigas=(Array.isArray(x.mochila)?x.mochila:[]).filter(m=>m&&typeof m.id==='string'&&m.id.startsWith('c_')).map(m=>({tipo:m.id.slice(2)}));
  o.pestes=[...(Array.isArray(x.pestes)?x.pestes:[]),...antigas].filter(p=>p&&achar(PESTES,p.tipo)).slice(0,40).map(p=>({tipo:p.tipo,nome:txt(p.nome,60)||'',nota:txt(p.nota,2000)||'',mov:txt(p.mov,80),util:txt(p.util,80),pvAgora:int(p.pvAgora,0,9999),max:int(p.max,1,9999),dn:int(p.dn,0,99),rd:int(p.rd,0,99),fiel:!!p.fiel,tam:TAMANHOS.some(t=>t[0]===p.tam)?p.tam:'pequeno',elem:ELEMENTOS.some(t=>t[0]===p.elem)?p.elem:null}));
  return o;
}
let relogio;
const gravar=()=>{clearTimeout(relogio);relogio=null;if(!Contas.atual())return;if(E.tela==='avatar'&&f)Contas.guardarRato({raca:f.raca,classe:f.classe,visual:f.visual});else Contas.guardar(fichas)};
const ratoPerfil=()=>{const r=Contas.perfil().rato;return r&&typeof r==='object'?limpar({raca:r.raca,classe:r.classe,visual:r.visual}):null};
const salvar=()=>{clearTimeout(relogio);relogio=setTimeout(gravar,250)};
addEventListener('pagehide',()=>relogio&&gravar());
function avisar(t,tempo=3500){$('#avisos').innerHTML=`<div class="aviso">${e(t)}</div>`;clearTimeout(avisar.t);avisar.t=setTimeout(()=>$('#avisos').innerHTML='',tempo)}

function ir(tela,id){gravar();E.tela=tela;E.id=id||null;f=id?fichas.find(x=>x.id===id)||null:null;if(tela==='avatar')f=ratoPerfil()||limpar({raca:RACAS[0].id});if(tela==='ficha'&&!f)E.tela='ninho';desenhar();scrollTo(0,0)}
function desenhar(){
  if(E.tela==='espera'){app.innerHTML=telaEspera();return}
  const foco=document.activeElement&&document.activeElement.id;
  if(!Contas.atual()&&E.tela!=='livro') E.tela='entrada';
  if(E.tela==='entrada') app.innerHTML=telaEntrada();
  else if(E.tela==='perfil') app.innerHTML=telaPerfil();
  else if(E.tela==='avatar') app.innerHTML=telaAvatar();
  else if(E.tela==='livro') app.innerHTML=telaLivro();
  else if(E.tela==='ficha'){ajustar();app.innerHTML=telaFicha()}
  else app.innerHTML=telaNinho();
  if(foco){const x=document.getElementById(foco);x&&x.focus({preventScroll:true})}
}
// Trocar de raça pode estourar o máximo de 3: devolve os pontos que passaram.
function ajustar(){
  c=calcular(f);let mudou=false;
  for(const {id} of ATRIBUTOS) while(c.atr0[id]>3&&f.pontos[id]>0){f.pontos[id]--;c.atr0[id]--;mudou=true}
  if(mudou){c=calcular(f);salvar();avisar('O máximo inicial é 3, então alguns pontos voltaram para você distribuir.')}
}

// O rato como está agora: a cara acompanha as condições marcadas.
const desenhoVivo=x=>desenho(x,x.classe,{cond:x.pvAgora===0?[...(x.cond||[]).filter(k=>k!=='caido'),'caido']:x.cond});
const desenho=(x,classe=x.classe,muda={})=>rato(x.raca,classe,{...visualDe(x),...muda});
// Campo de senha com botão de mostrar e, quando é senha nova, a lista do que falta.
const campoSenha=(id,rot,nova)=>`<div class="campo senha"><label for="${id}">${rot}</label><div class="olho"><input id="${id}" type="password" autocomplete="${nova?'new-password':'current-password'}" maxlength="200" required ${nova?`data-forte="1" aria-describedby="${id}-r"`:''}><button type="button" data-a="verSenha" data-v="${id}" aria-pressed="false">Mostrar</button></div>${nova?`<ul class="regras" id="${id}-r">${REGRAS_SENHA.map(r=>`<li data-r="${r[0]}">${r[1]}<span class="oculto"></span></li>`).join('')}</ul>`:''}</div>`;
function conferirSenha(t){
  const p=E.tela==='perfil'?Contas.perfil():{nome:$('#u-nome').value,email:$('#u-email').value};
  REGRAS_SENHA.forEach(r=>{const li=t.closest('.campo').querySelector(`[data-r=${r[0]}]`),ok=r[2](t.value,p.nome,p.email);li.classList.toggle('ok',ok);li.querySelector('.oculto').textContent=ok?', certo':', falta'});
}
/* ---- perfil ---- */
function telaAvatar(){
  return topo('<button class="lk" id="t-volta" data-a="prontoAvatar">Voltar ao perfil</button>')+`<main class="fora perfil avatar">${editor()}<p class="rodape-av"><button class="bt sim" data-a="prontoAvatar">Pronto</button></p></main>`;
}
// A ficha que aparece no perfil: a escolhida ou, para quem não criou um rato do perfil, a primeira.
function fichaDoPerfil(){const u=Contas.perfil().usaFicha;return (u&&(fichas.find(x=>x.id===u)||(u===true&&fichas[0])))||(ratoPerfil()?null:fichas[0]||null)}
function telaPerfil(){
  const p=Contas.perfil(),meu=ratoPerfil(),q=fichaDoPerfil(),desde=p.criada&&new Date(p.criada).toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'});
  const v=(E.voltaPerfil||{}).tela;
  return topo(`<button class="lk" id="t-volta" data-a="fecharPerfil">${v==='ficha'?'Voltar à ficha':v==='livro'?'Voltar ao livro':'Voltar à toca'}</button>`)+`<main class="fora perfil"><section class="papel cartaz"><div class="foto">${q?desenhoVivo(q):meu?desenho(meu):rato()}</div><div><h1 id="pf-titulo" tabindex="-1">${e(p.nome)}</h1><p>${e(p.email)||'Ainda sem e-mail'}</p>${desde?`<p class="leve">Conta criada em ${desde}</p>`:''}<p style="margin-top:8px"><b>${fichas.length===1?'1 rato':fichas.length+' ratos'} na toca</b></p><p class="botoes"><button class="bt sim" id="pf-rato" data-a="avatar">${meu?'Mudar meu rato do perfil':'Criar meu rato do perfil'}</button>${meu&&q?'<button class="lk" id="pf-meu" data-a="meuAvatar">Usar meu rato do perfil</button>':''}${fichas[0]?`<button class="lk" id="pf-troca" data-a="trocaAvatar">${q&&p.usaFicha&&fichas.length>1?'Escolher outra ficha':'Usar o rato de uma ficha'}</button>`:''}</p></div></section>
  ${!p.email?'<p class="papel recado"><b>Sua conta ainda não tem e-mail.</b> Coloque um aqui embaixo para poder entrar com ele também. Suas fichas continuam iguais.</p>':''}${p.fraca?'<p class="papel recado"><b>Sua senha é fraca.</b> Ela é de antes das regras novas. Vale trocar aqui embaixo.</p>':''}
  <div class="formas"><form class="papel" id="fNome" novalidate><h2>Nome de usuário</h2><label class="campo"><span>Só uma conta pode usar cada nome</span><input id="pf-nome" autocomplete="nickname" autocapitalize="none" spellcheck="false" maxlength="40" value="${e(p.nome)}" required></label><p class="erro" role="alert"></p><button class="bt sim">Salvar nome</button></form>
  <form class="papel" id="fEmail" novalidate><h2>E-mail</h2><label class="campo"><span>${p.email?'Novo e-mail':'Seu e-mail'}</span><input id="pf-email" type="email" inputmode="email" autocomplete="email" autocapitalize="none" maxlength="120" value="${e(p.email)}" required></label>${campoSenha('pf-senha1','Sua senha, para confirmar')}<p class="erro" role="alert"></p><button class="bt sim">Salvar e-mail</button></form>
  <form class="papel" id="fSenha" novalidate><h2>Senha</h2><input type="text" autocomplete="username" value="${e(p.email||p.nome)}" hidden>${campoSenha('pf-antiga','Senha atual')}${campoSenha('pf-nova','Senha nova',1)}<p class="erro" role="alert"></p><button class="bt sim">Trocar senha</button></form>
  <section class="papel"><h2>Onde fica tudo</h2>${Contas.nuvem?`<p style="margin:8px 0">Suas fichas ficam na sua conta, na internet. Entre com o mesmo e-mail em outro aparelho e elas aparecem lá.</p><p>Sem internet, as mudanças ficam guardadas aqui e sobem quando ela voltar.</p>${p.confirmado?'':'<p style="margin-top:12px"><b>Seu e-mail ainda não foi confirmado.</b> Mandamos um link para ele. Confirmar garante que você consegue recuperar a senha.</p><p><button class="lk" id="pf-conf" data-a="confirmar">Já confirmei ou quero outro link</button></p>'}`:'<p style="margin:8px 0">Sua conta e suas fichas ficam guardadas só neste navegador. O e-mail não é enviado para ninguém, então ainda não dá para recuperar uma senha esquecida por ele.</p><p>Para usar um rato em outro aparelho, volte à toca e toque em "Levar para outro aparelho".</p>'}<p style="margin-top:16px"><button class="bt" data-a="sair">Sair da conta</button></p></section></div></main>`;
}
const telaEspera=()=>`<main class="fora entrada espera"><div><h1>Esgotos &amp; Ratazanas</h1>${toca()}</div><section class="papel"><h2 role="status">${E.falha?'A toca não abriu':'Abrindo a toca…'}</h2>${E.falha?`<p style="margin:10px 0 16px">${e(E.falha)}</p><button class="bt sim" data-a="recarregar">Tentar de novo</button>`:'<p style="margin-top:10px">Procurando sua conta e suas fichas.</p>'}</section></main>`;
function telaEntrada(){
  const criar=E.aba==='criar';
  return `<main class="fora entrada"><div><h1>Esgotos &amp; Ratazanas</h1>${toca()}</div>
  <form class="papel" id="fEntrada" novalidate><div class="abas" role="tablist"><button type="button" role="tab" aria-selected="${!criar}" data-a="aba" data-v="entrar">Entrar</button><button type="button" role="tab" aria-selected="${criar}" data-a="aba" data-v="criar">Criar conta</button></div>
  ${criar?`<label class="campo"><span>Nome de usuário</span><input id="u-nome" autocomplete="nickname" autocapitalize="none" spellcheck="false" maxlength="40" required></label><label class="campo"><span>E-mail</span><input id="u-email" type="email" inputmode="email" autocomplete="username" autocapitalize="none" maxlength="120" required></label>`
  :`<label class="campo"><span>${Contas.nuvem?'E-mail':'Nome de usuário ou e-mail'}</span><input id="u-email" type="${Contas.nuvem?'email':'text'}" autocomplete="username" autocapitalize="none" maxlength="120" required></label>`}
  ${campoSenha('u-senha','Senha',criar)}
  <p class="erro" id="erro" role="alert"></p><button class="bt sim" style="width:100%">${criar?'Criar conta e entrar':'Entrar na toca'}</button>${Contas.nuvem&&!criar?'<p style="text-align:center;margin-top:8px"><button type="button" class="lk" id="u-esqueci" data-a="esqueci">Esqueci minha senha</button></p>':''}
  <p class="leve" style="margin-top:14px">${Contas.nuvem?criar?'Sua conta abre em qualquer aparelho. O e-mail serve só para entrar e recuperar a senha, e os outros jogadores não veem.':'Suas fichas abrem em qualquer aparelho com a mesma conta.':'Nesta cópia do site, a conta e as fichas ficam só neste navegador. Para usar em qualquer aparelho, crie sua conta em <a href="https://esgotoseratazanas.web.app/" target="_blank" rel="noopener" style="color:inherit;overflow-wrap:anywhere">esgotoseratazanas.web.app</a>.'}</p><button type="button" class="lk" id="t-livro" data-a="livro">Ler o livro de regras</button></form></main>`;
}
const topo=x=>`<header class="topo"><div class="fora"><b>Esgotos &amp; Ratazanas</b><nav aria-label="Menu principal">${E.tela==='livro'?'':'<button class="lk" id="t-livro" data-a="livro">Livro de regras</button>'}${Contas.atual()&&!['perfil','avatar'].includes(E.tela)?`<button class="lk nome-conta" id="t-perfil" data-a="perfil" aria-label="Abrir o perfil de ${e(Contas.perfil().nome)}">${e(Contas.perfil().nome)}</button>`:''}${x}</nav></div></header>`;
/* ---- livro de regras ---- */
const tema=(t,q,aberto,de='')=>`<details class="tema" ${aberto?'open':''}><summary><h3>${marcar(t.t,q)}</h3>${de?`<span class="leve">${de}</span>`:''}</summary><div class="texto">${paginar(t.x,q)}</div></details>`;
function paginaLivro(){
  const L=livroTodo(),q=semAcento(E.busca.trim());
  if(q.length>1){
    const acha=L.flatMap(k=>k.temas.map(t=>({k,t,noNome:semAcento(t.t).includes(q),tem:semAcento(t.t+' '+t.x.replace(/\*\*/g,'')).includes(q)}))).filter(z=>z.tem).sort((a,b)=>b.noNome-a.noNome);
    return `<h1 tabindex="-1" id="lv-titulo">Procurando por "${e(E.busca.trim())}"</h1><p class="leve" role="status">${acha.length?`Aparece em ${acha.length===1?'1 tema':acha.length+' temas'}.`:'Nada com esse nome. Tente outra palavra.'}</p>${acha.map((z,i)=>tema(z.t,q,i<2,z.k.nome)).join('')}`;
  }
  const i=Math.max(0,L.findIndex(k=>k.id===E.cap)),k=L[i],an=L[i-1],pr=L[i+1];
  return `<h1 tabindex="-1" id="lv-titulo">${k.nome}</h1>${k.temas.map((t,j)=>tema(t,'',j===0)).join('')}<div class="acoes virar">${an?`<button class="bt" data-a="capitulo" data-v="${an.id}">Voltar para ${an.nome}</button>`:''}${pr?`<button class="bt sim" data-a="capitulo" data-v="${pr.id}">Seguir para ${pr.nome}</button>`:''}</div>`;
}
function telaLivro(){
  const L=livroTodo(),v=E.volta||{},volta=!Contas.atual()?'Voltar para a entrada':({ficha:'Voltar à ficha',perfil:'Voltar ao perfil',avatar:'Voltar ao meu rato'})[v.tela]||'Voltar à toca';
  return topo(`<button class="lk" id="t-volta" data-a="fecharLivro">${volta}</button>`)+`<main class="fora livro"><aside class="indice"><h2>Livro de regras</h2><label class="campo"><span>Procurar uma regra</span><input id="lv-busca" type="search" value="${e(E.busca)}" placeholder="Agarrar, veneno, interlúdio…" autocomplete="off"></label>
  <label class="campo so-cel"><span>Capítulo</span><select id="lv-cap">${L.map(k=>`<option value="${k.id}" ${k.id===E.cap?'selected':''}>${k.nome}</option>`).join('')}</select></label>
  <nav class="so-pc" aria-label="Capítulos">${L.map(k=>`<button id="lv-${k.id}" data-a="capitulo" data-v="${k.id}" ${k.id===E.cap?'aria-current="page"':''}>${k.nome}</button>`).join('')}</nav></aside><article class="papel folha" id="folha">${paginaLivro()}</article></main>`;
}
function telaNinho(){
  return topo(`<button class="lk" data-a="sair">Sair</button>`)+`<main class="fora ninho"><h1>${fichas.length?'Os ratos da sua toca':'Sua toca está vazia'}</h1>
  ${Contas.nuvem&&antigas().length?`<section class="papel recado" id="antigas"><p><b>${antigas().length===1?'Há 1 ficha guardada':`Há ${antigas().length} fichas guardadas`} só neste navegador.</b> São de antes das contas na internet. Quer colocar na sua conta?</p><div class="acoes" style="margin-top:12px"><button class="bt sim" data-a="trazerAntigas">Trazer para minha conta</button><button class="lk" data-a="naoTrazer">Não são minhas</button></div></section>`:''}
  <div class="ratos">${fichas.map(x=>{const k=calcular(x);return `<article class="cartao"><button class="abre" data-a="abrir" data-v="${x.id}"><div class="foto">${desenhoVivo(x)}</div><span class="txt"><strong>${e(x.nome)||'Rato sem nome'}</strong>${[k.raca&&k.raca.nome,k.classe?`${k.classe.nome} nível ${k.nivel}`:'Nível 0'].filter(Boolean).join(', ')}<br>${k.pv?`PV ${k.pv}, PF ${k.pf}, DN ${k.dn}`:'Ficha começada'}</span></button><div class="pe"><button class="lk" data-a="codigo" data-v="${x.id}">${Contas.nuvem?'Mandar uma cópia':'Levar para outro aparelho'}</button><button class="lk" data-a="apagar" data-v="${x.id}">Apagar</button></div></article>`}).join('')}
  <button class="novo" data-a="novo"><i>+</i>Criar um rato</button></div>
  <button class="bt" data-a="trazer">${Contas.nuvem?'Trazer rato por código':'Trazer rato de outro aparelho'}</button></main>`;
}
const campo=(id,rot,x='')=>`<label class="campo"><span>${rot}</span><input id="${id}" data-t="${id}" value="${e(f[id])}" autocomplete="off" maxlength="120" ${x}></label>`;
const area=(id,rot)=>`<label class="campo"><span>${rot}</span><textarea id="${id}" data-t="${id}" maxlength="5000">${e(f[id])}</textarea></label>`;
const hab=h=>h?`<div class="hab"><strong>${e(h[0])}</strong>${e(h[1])}</div>`:'';
const perNome=id=>achar(PERICIAS,id).nome;
const mods=r=>ATRIBUTOS.filter(a=>r.mod[a.id]).map(a=>`${sinal(r.mod[a.id])} ${a.nome}`).join(', ');
function botao(tipo,i,item,vazio,sub,desenho=''){
  return `<button class="escolher ${item?'':'vazio'}" id="b-${tipo}-${i}" data-a="escolher" data-v="${tipo}" data-i="${i}">${desenho}<span><strong>${item?e(item):vazio}</strong>${sub?e(sub):''}</span><span class="vai">${item?'Trocar':'Escolher'}</span></button>`;
}
const selo=(k,n,v)=>`<div class="selo ${k}"><b>${v??'?'}</b>${n}</div>`;
// Junta os bônus fixos: 2d6+4+1 vira 2d6+5.
const juntar1=t=>{const m=t.match(/^(\d+d\d+)((?:[+-]\d+)*)$/);if(!m)return t;const n=(m[2].match(/[+-]\d+/g)||[]).reduce((a,b)=>a+ +b,0);return m[1]+(n>0?'+'+n:n||'')};
const jogando=()=>['jogar','pestes'].includes(E.modo)&&c.raca;
const contaTxt=l=>l.map(([n,d],i)=>(i?(n<0?' − ':' + '):n<0?'−':'')+Math.abs(n)+' '+d).join('');
const ondeFalta=x=>/magia/.test(x)?'magias':/^nível|trocar|completar|código/.test(x)?'classe':'rato';
function lado(){
  const pronto=!c.falta.length;
  return `<div class="cima"><div class="foto">${desenhoVivo(f)}</div><div class="txt"><p class="nome">${e(f.nome)||'Rato sem nome'}</p><p>${[c.raca&&c.raca.nome,c.origem&&c.origem.nome].filter(Boolean).map(e).join(', ')||'Escolha uma raça para começar'}</p><p>${c.classe?`${c.classe.nome}, nível ${c.nivel}`:'Nível 0, sem classe'}</p></div></div>
  <div class="txt"><div class="selos" style="margin-top:0">${jogando()?selo('pv','Vida de '+c.pv,agora('pv'))+selo('pf','Foco de '+c.pf,agora('pf')):selo('pv','Vida',c.pv)+selo('pf','Foco',c.pf)}${selo('dn','Defesa',c.dn)}</div>
  ${c.raca?`<p class="leve">Vida: ${contaTxt(c.contaPV)}<br>Foco: ${contaTxt(c.contaPF)}<br>Defesa: ${contaTxt(c.contaDN)}</p>`:'<p class="leve">Vida e foco aparecem quando você escolher a raça.</p>'}
  <dl class="mini" style="margin-top:10px">${c.rd?`<dt>Redução de dano</dt><dd>${c.rd}</dd>`:''}<dt>Carga</dt><dd>${num(c.peso)} de ${c.carga}</dd><dt>Tampinhas</dt><dd>${c.bolsa} T$</dd></dl>${c.alertas.map(x=>`<p class="erro" style="margin-top:8px">${x}</p>`).join('')}
  <div class="falta ${pronto?'ok':''}">${pronto?'<b>Ficha pronta para jogar.</b>':`<b>Ainda falta</b><ul>${c.falta.map(x=>`<li><button class="lk" data-a="modo" data-v="${ondeFalta(x)}">${x}</button></li>`).join('')}</ul>`}</div></div>`;
}
const barrinha=()=>c.raca&&agora('pv')===0?selo('pv','Vida',0)+selo('pf','Foco',agora('pf'))+selo('dn','Defesa',c.dn)+`<p><b>${f.morte<c.turnos?`Morrendo: ${c.turnos-f.morte===1?'resta 1 turno':`restam ${c.turnos-f.morte} turnos`}`:'Seu rato morreu'}</b></p>`:selo('pv','Vida',jogando()?agora('pv'):c.pv)+selo('pf','Foco',jogando()?agora('pf'):c.pf)+selo('dn','Defesa',c.dn)+`<p>${c.falta.length?'Falta '+c.falta[0]+(c.falta.length>1?` e mais ${c.falta.length-1}`:''):'Ficha pronta para jogar'}</p>`;
function telaFicha(){
  const m=E.modo,i=ABAS.findIndex(x=>x[0]===m),prox=ABAS[i+1],corpo={rato:montagem,visual:editor,classe:telaClasse,pericias:telaPericias,equip:equipamento,magias:telaMagias,pestes:telaPestes,jogar:jogo}[m]();
  return topo(`<button class="lk" id="t-ninho" data-a="ninho">Voltar à toca</button>`)+`<main class="fora ficha"><aside class="lado" id="lado">${lado()}</aside><div>
  <nav class="modos" aria-label="Partes da ficha">${ABAS.map(([k,n])=>`<button id="m-${k}" data-a="modo" data-v="${k}" ${m===k?'aria-current="page"':''}>${n}</button>`).join('')}</nav>${corpo}${prox?`<button class="bt sim largo" data-a="modo" data-v="${prox[0]}">Seguir para ${prox[1]}</button>`:''}</div></main><div class="barrinha" id="barrinha">${barrinha()}</div>`;
}
const linhaEfeito=x=>`<small class="${x.v>0?'van':'des'}">${x.v>0?'▲':'▼'} ${nomeEfeito(x.v)}: ${e(x.de)}${x.quando?`, ${x.quando}`:''}</small>`;
const bonus=id=>c.atr[achar(PERICIAS,id).atr]+(c.niveis[id]||0)+c.efeitos.fixo[id];
function tabelaPericias(clica){
  return `<div class="pers">${ATRIBUTOS.map(a=>`<section><h3>${a.nome} ${c.atr[a.id]}</h3>${PERICIAS.filter(p=>p.atr===a.id&&(c.niveis[p.id]||!p.id.startsWith('of_'))).map(p=>{const n=c.niveis[p.id]||0,m=`<span>${p.nome}${c.efeitos.por[p.id].map(linhaEfeito).join('')}</span><i>${n?`nível ${n}`:''}</i><b>${sinal(bonus(p.id))}</b>`;
    return clica?`<button class="per ${n?'tem':''}" id="pr-${p.id}" data-a="rolar" data-v="${p.id}">${m}</button>`:`<div class="per ${n?'tem':''}">${m}</div>`}).join('')}</section>`).join('')}</div>`;
}
const legenda='<p class="leve legenda"><span class="van">▲ Vantagem soma 2</span> e <span class="des">▼ desvantagem tira 2</span> do teste. O que vale sempre já está no número. O que depende da situação você liga na hora de rolar.</p>';
const telaPericias=()=>`<section class="papel"><h2>Perícias</h2><p style="margin-top:8px">O número é o que você soma aos 2d6: atributo, nível da perícia e o que o equipamento muda. Toque para rolar.</p>${legenda}${tabelaPericias(true)}</section>`;
function montagem(){
  const o=c.origem,per=(id)=>id?[perNome(id),achar(PERICIAS,id).desc]:[null,''];
  return `<section class="papel"><h2>Quem é esse rato?</h2><div class="grade" style="margin-top:14px">${campo('nome','Nome do rato')}${campo('jogador','Jogador')}<label class="campo"><span>Gênero</span><select id="genero" data-g="1"><option value="">Escolher</option>${GENEROS.map(([k,n])=>`<option value="${k}" ${f.genero===k?'selected':''}>${n}</option>`).join('')}</select></label>${campo('pronomes','Pronomes','list="lp" placeholder="ela, ele, elu…"')}${f.genero==='outro'?campo('generoTexto','Qual gênero?'):''}${campo('idade','Idade')}
  ${campo('reino','Reino onde mora','list="reinos" placeholder="Cozinhus, Salus…"')}</div><datalist id="lp"><option value="ela/dela"><option value="ele/dele"><option value="elu/delu"><option value="qualquer pronome"></datalist><datalist id="reinos">${REINOS.map(r=>`<option value="${r}">`).join('')}</datalist>
  ${area('personalidade','Como ele se comporta?')}${area('historia','História')}${f.aparencia?area('aparencia','Aparência (texto que você já tinha escrito)'):''}</section>

  <section class="papel"><h2>Raça</h2>${c.raca?botao('raca',0,c.raca.nome,'',`${mods(c.raca)}. Vida ${c.raca.pv}, foco ${c.raca.pf}.`,desenho(f,null)):botao('raca',0,null,'Que tipo de rato você é?','Define atributos, vida e foco iniciais.')}${c.raca?hab(c.raca.hab):''}</section>

  <section class="papel"><h2>Atributos</h2><p style="margin-top:8px">Todos começam em 1. Você tem 3 pontos para distribuir, e nenhum pode passar de 3 no início.</p>
  <div class="soltas">${c.restam?tampinha().repeat(c.restam)+`<span>${c.restam===1?'1 ponto sobrando':c.restam+' pontos sobrando'}</span>`:'Todos os pontos gastos.'}</div>
  <div class="atrs">${ATRIBUTOS.map(a=>`<div class="atr"><h3>${a.nome}</h3><div class="tampa">${escudo(a.id)}<b>${c.atr0[a.id]}</b></div><div class="pm"><button id="menos-${a.id}" data-a="ponto" data-v="${a.id}" data-i="-1" aria-label="Tirar ponto de ${a.nome}" ${f.pontos[a.id]?'':'disabled'}>−</button><button id="mais-${a.id}" data-a="ponto" data-v="${a.id}" data-i="1" aria-label="Pôr ponto em ${a.nome}" ${c.restam&&c.atr0[a.id]<3?'':'disabled'}>+</button></div><small>${a.dica}${c.extraAtr[a.id]?` <b>Já com ${sinal(c.extraAtr[a.id])} ${c.mut?'de raça e mutação':'da raça'}.</b>`:''}${c.atr[a.id]!==c.atr0[a.id]?` <b>Com os níveis: ${c.atr[a.id]}.</b>`:''}</small></div>`).join('')}</div></section>

  <section class="papel"><h2>Origem</h2>${botao('origem',0,o&&o.nome,'O que você fazia antes da aventura?',o?(o.per.map(perNome).join(' e ')||'Duas perícias à sua escolha'):'Dá duas perícias e uma habilidade única.')}${o?hab(o.hab):''}
  ${o&&o.livres?c.livres.map((x,i)=>botao('livres',i,per(x)[0],`${i+1}ª perícia da origem`,per(x)[1])).join(''):''}
  ${o&&o.reforco?botao('reforco',0,per(c.reforco)[0],'Perícia da Pele de Teste','Ganha +1 em uma perícia que você já tem.'):''}
  ${o&&o.mutacao?botao('mutacao',0,c.mut&&c.mut.nome,'Habilidade dos Esgotus',c.mut?c.mut.desc:'Uma mutação poderosa, com um preço em atributo.'):''}</section>

  <section class="papel"><h2>Perícias extras</h2><p style="margin-top:8px">${c.vagas?`Sua Esperteza inicial é ${c.atr0.esp}, então você escolhe ${c.vagas===1?'1 perícia':c.vagas+' perícias'} além das da origem.`:'Com Esperteza 0, você não ganha perícias extras.'}</p>
  ${o?c.extras.map((x,i)=>botao('extras',i,per(x)[0],'Escolher perícia',per(x)[1])).join(''):c.vagas?'<p class="hab">Escolha a origem primeiro, porque a perícia extra precisa ser diferente das dela.</p>':''}</section>`;
}
function telaClasse(){
  const k=c.classe,per=(id)=>id?[perNome(id),achar(PERICIAS,id).desc]:[null,''];
  return `<section class="papel"><h2>Classe</h2><p style="margin-top:8px">Todo rato começa no nível 0, sem classe. Quem come um pedaço do Queijo Sagrado desperta uma classe e vira nível 1.</p>
  ${botao('classe',0,k&&k.nome,'Comeu o Queijo Sagrado?',k?`+${k.pv} de vida e +${k.pf} de foco, mais Vigor e Manha. ${k.per.map(perNome).join(', ')}.`:'Se ainda não comeu, deixe assim.')}${k?hab(k.hab):''}
  ${k&&k.esc?Array.from({length:k.esc.n},(_,i)=>{const x=c.escolhas[i];return botao('escolhas',i,x&&x[1],k.esc.titulo,x?x[2]:k.esc.n>1?`Escolha ${k.esc.n}.`:'')}).join(''):''}
  ${c.repetidas.length?`<p style="margin-top:18px">Você já tinha ${c.repetidas.map(perNome).join(' e ')}. Perícia repetida não sobe de nível: ${c.repetidas.length===1?'você ganha 1 ponto para pôr em outra perícia':`você ganha ${c.repetidas.length} pontos para pôr em outras perícias`}.</p>`+c.trocas.map((x,i)=>botao('trocas',i,per(x)[0],`No lugar de ${perNome(c.repetidas[i])}`,per(x)[1])).join(''):''}
  ${c.magia.deus?botao('codigo',0,c.magia.codigo&&'Código: '+c.magia.codigo.nome,'Código de honra',c.magia.codigo?'':'A promessa que você faz ao seu deus. Não dá para trocar depois sem penitência.')+(c.magia.codigo?`<div class="hab"><strong>Promessa</strong>${c.magia.codigo.promessa}<br><b>Benefício:</b> ${c.magia.codigo.ganho}</div>`:''):''}
  ${k&&c.magia.fontes.length?'<p style="margin-top:14px"><button class="bt" data-a="modo" data-v="magias">Escolher as magias</button></p>':''}
  ${k?niveis():''}
  ${k?`<div style="margin-top:16px">${area('queijo','Como ele achou o Queijo Sagrado?')}</div>`:''}</section>`;
}
const txtAtaque=a=>`Acerto ${sinal(a.acerto)}, dano ${a.dado}${a.mais?(a.mais>0?' + ':' − ')+Math.abs(a.mais):''}, crítico ${['6-6','5-6','5-5','5-4','4-4'][Math.min(4,a.margem)]}/${a.mult}x`;
// O que tem cor própria na parte do visual que está aberta: [chave, nome, cor atual, tem opção "da raça"]
function pintaveis(v,t){
  if(t==='cabelo') return v.cabelo==='nenhum'?[]:[['corCabelo','Cabelo',v.corCabelo]];
  if(t==='barba') return VISUAL.barba.some(x=>v.itens.includes(x[0]))?[['c.barba','Barba',v.cores.barba||v.corCabelo]]:[];
  if(t==='olhos') return [['corOlhos','Olhos',v.corOlhos,1]];
  if(t==='roupa') return PARTES[v.roupa].map((x,i)=>[i?'c.'+v.roupa+i:'corRoupa',x[0],corParte(v,i)]);
  if(t==='itens') return Object.keys(COR_ITEM).filter(k=>v.itens.includes(k)).map(k=>['c.'+k,COR_ITEM[k][0],corItem(v,k)]);
  return [];
}
function editor(){
  const av=E.tela==='avatar',v=visualDe(f),abas=[...(av?[['raca','Raça'],['classe','Classe']]:[]),['pelo','Pelo'],['cabelo','Cabelo'],['barba','Barba'],['olhos','Olhos'],['roupa','Roupa'],['itens','Detalhes']],t=E.vis,soma=t==='itens'||t==='barba';
  const op=([k,n])=>{const lig=soma?v.itens.includes(k):((t==='raca'||t==='classe'?f:v)[t]||'')===k,muda=soma?{itens:lig?v.itens:[...v.itens,k]}:{[t]:k};return `<button class="vis" id="vis-${k}" data-a="visual" data-v="${k}" aria-pressed="${lig}">${t==='raca'?desenho({...f,raca:k},null):desenho(f,t==='classe'?k:t==='itens'?f.classe:null,muda)}<span>${n}</span></button>`};
  const lista=(t==='raca'?RACAS.map(x=>[x.id,x.nome]):t==='classe'?[['','Sem classe'],...CLASSES.map(x=>[x.id,x.nome])]:t==='pelo'?[['','Da raça'],...CORES_PELO.map(x=>[x[0],x[0][0].toUpperCase()+x[0].slice(1)])]:VISUAL[t]).filter(x=>x[0]!=='semclasse'||(f.classe&&!av)).map(op).join('');
  const pin=pintaveis(v,t),at=pin.find(x=>x[0]===E.cor)||pin[0];
  const cor=at?`<div class="pintar">${pin.length>1?`<p class="leve">Cor de cada parte: toque na parte e depois na cor.</p><div class="partes">${pin.map(x=>`<button id="pt-${x[0].replace('.','-')}" data-a="parte" data-v="${x[0]}" aria-pressed="${x===at}"><i style="background:${COR[x[2]]}"></i>${x[1]}</button>`).join('')}</div>`:`<p class="leve">Cor: ${at[1].toLowerCase()}</p>`}
  <div class="cores">${at[3]?`<button class="cor da" data-a="cor" data-v="${at[0]}" aria-pressed="${at[2]===null}">Da raça</button>`:''}${CORES.map(x=>`<button class="cor" style="background:${x[1]}" data-a="cor" data-v="${at[0]}:${x[0]}" aria-label="${at[1]}: ${x[0]}" title="${x[0]}" aria-pressed="${at[2]===x[0]}"></button>`).join('')}</div></div>`:'';
  return `<section class="papel"><h2 id="ap-titulo" tabindex="-1">${av?'Meu rato do perfil':'Aparência'}</h2><p style="margin-top:8px">${av?'Ele aparece só no seu perfil. Não vira ficha e não muda os ratos que você usa para jogar.':'O gênero que você escolheu em Personagem sugere um visual inicial. Todas as opções servem para qualquer rato.'}</p>
  <div class="editor"><div class="espelho">${desenho(f)}</div><div><div class="abas" role="tablist" aria-label="Partes do visual">${abas.map(([k,n])=>`<button role="tab" id="aba-${k}" aria-selected="${t===k}" data-a="abaVis" data-v="${k}">${n}</button>`).join('')}</div>
  ${cor}${soma?'<p class="leve" style="margin-bottom:10px">Pode combinar quantos quiser.</p>':''}<div class="visuais">${lista}</div></div></div>${Object.keys(f.visual).length?`<button class="lk" data-a="visualPadrao">${av?'Limpar visual':'Voltar ao visual sugerido'}</button>`:''}</section>`;
}
function niveis(){
  const k=c.classe;
  return `<h3 style="margin-top:24px">Nível</h3><div class="niveis" role="group" aria-label="Nível">${[1,2,3,4,5,6].map(n=>`<button id="nv-${n}" data-a="nivel" data-i="${n}" aria-pressed="${c.nivel===n}">${n}</button>`).join('')}</div>
  ${c.nivel>1?`<p class="leve">Cada nível depois do 1 soma ${c.evo.pvn} + Vigor na vida e ${c.evo.pfn} + Manha no foco.</p>`:''}${c.degraus.map(d=>{const n=d.n;return `<div class="degrau"><h3>Nível ${n}</h3>
  ${d.ganha.includes('assin')?(d.podeMulti?botao('multi',n,d.multi?`Multiclasse: ${d.multi.nome}`:`Melhorar ${k.hab[0]}`,'',d.multi?`${d.multi.hab[0]}: ${d.multi.hab[1]}`:k.id&&c.evo.mel):hab([`Melhora de ${k.hab[0]}`,c.evo.mel])):''}
  ${d.multiEsc?d.multiEsc.map((o,i)=>botao('escMulti',n*10+i,o&&o[1],d.multi.esc.titulo,o?o[2]:'')).join(''):''}
  ${d.ganha.includes('atr')?`<p class="rot">Aumente 1 atributo</p><div class="quatro">${ATRIBUTOS.map(a=>`<button id="sa-${n}-${a.id}" data-a="sobeAtr" data-v="${a.id}" data-i="${n}" aria-pressed="${d.atr===a.id}">${a.nome}</button>`).join('')}</div>`:''}
  ${d.ganhaPer?botao('novaPer',n,d.novaPer&&perNome(d.novaPer),'Escolher perícia extra',d.novaPer?achar(PERICIAS,d.novaPer).desc:'Sua Esperteza subiu, então você ganha mais 1 perícia.'):''}
  ${d.ganha.includes('hab')?botao('habs',n,d.hab&&d.hab.nome,'Escolher habilidade',d.hab?d.hab.desc:'De classe ou geral.'):''}
  ${d.habPer?d.habPer.map((p,i)=>botao('habPer',n*10+i,p&&perNome(p),'Escolher a perícia dessa habilidade',p&&achar(PERICIAS,p).desc)).join(''):''}
  ${d.ganha.includes('per')?botao('sobe',n,d.sobe.length?`Perícias melhoradas: ${d.sobe.length} de ${d.vagasPer}`:null,`Melhorar ${d.vagasPer} perícias`,d.sobe.map(perNome).join(', ')||'Sobem 1 nível, até o máximo de 3.'):''}</div>`}).join('')}`;
}
function mochilaLista(){
  return c.mochila.map((x,i)=>{const a=c.ataques.find(y=>y.i===i),pode=x.it.arma||x.it.vaga;return `<div class="item"><div><strong>${x.it.nome}${pode&&x.uso?` <span class="sel">${x.it.arma?'na mão':'vestida'}</span>`:''}</strong>${a?txtAtaque(a)+'. '+x.it.tipo+'.':x.it.desc}${a&&a.nota?' '+a.nota:''}${a?a.avisos.map(y=>` <b class="ver">${y}</b>`).join(''):''}<br><span class="leve">Peso ${num(x.it.peso)}</span></div>
  ${x.it.esp?`<div class="mels"><p><b>Melhorias</b>, ${x.usado} de ${x.vagas} ${x.vagas===1?'espaço usado':'espaços usados'}</p>${x.mels.length?`<ul>${x.mels.map(m=>`<li><b>${m.nome}:</b> ${m.desc}</li>`).join('')}</ul>`:''}<button class="bt sim peq" id="ml-${i}" data-a="melhorar" data-i="${i}">${x.usado<x.vagas?'Pôr melhoria':'Ver melhorias'}</button></div>`:''}
  ${x.it.id==='kit'||x.it.id==='vestimenta'?`<label class="campo" style="margin:8px 0 0;max-width:320px"><span>Dá +1 em</span><select id="kp-${i}" data-k="${i}"><option value="">Escolher perícia</option>${PERICIAS.filter(p=>p.id!=='arremessar'&&p.id!=='pancadaria').map(p=>`<option value="${p.id}" ${x.m.per===p.id?'selected':''}>${p.nome}</option>`).join('')}</select></label>`:''}
  <div class="acoes">${pode?`<button class="lk" id="us-${i}" data-a="usar" data-i="${i}" aria-pressed="${!!x.uso}">${x.it.arma?(x.uso?'Guardar':'Empunhar'):x.uso?'Tirar':'Vestir'}</button>`:''}<button class="lk" id="rm-${i}" data-a="largar" data-i="${i}">${x.m.pago?'Devolver':'Tirar da mochila'}</button></div></div>`}).join('');
}
function oficinaGeral(){
  const g=[['corpo','Para armas corpo a corpo'],['longe','Para armas a distância'],['armadura','Para proteções']];
  return `<section class="papel" id="oficina"><h2>Oficina de melhorias</h2><p style="margin-top:8px">Todas as melhorias do livro. Cada arma ou proteção aceita um número de espaços. Você tem ${c.bolsa} T$.</p>
  ${g.map(([k,n])=>`<h3 class="sub">${n}</h3>${MELHORIAS.filter(m=>m.para===k).map(m=>{
    const alvos=c.mochila.map((x,i)=>({x,i})).filter(({x})=>melhoriasDe(x.it).includes(m));
    return `<div class="linha"><div><strong>${m.nome}</strong>${m.desc}<span class="leve"> ${m.preco} T$, ${m.esp===1?'1 espaço':m.esp+' espaços'}.</span></div><div class="acoes">${alvos.map(({x,i})=>x.mels.includes(m)?`<span class="sel">Em ${x.it.nome.replace(/ \(.*/,'')}</span>`:`<button class="bt peq" id="of-${m.id}-${i}" data-a="melhorar" data-i="${i}" data-v="${m.id}">Pôr em ${x.it.nome.replace(/ \(.*/,'')}</button>`).join('')||'<span class="leve">Nada na sua mochila aceita esta.</span>'}</div></div>`}).join('')}`).join('')}</section>`;
}
// Tampinhas mudam durante a partida: 1 por vez, ou o valor inteiro com Ganhei e Gastei.
const bolsinha=()=>`<div class="bolsinha"><div class="outros"><span>Tampinhas (T$)</span><button id="ta-" data-a="tampas" data-i="-1" aria-label="Tirar 1 tampinha" ${c.bolsa>0?'':'disabled'}>−</button><b aria-live="polite">${c.bolsa}</b><button id="ta+" data-a="tampas" data-i="1" aria-label="Somar 1 tampinha">+</button></div><div class="quanto"><label class="campo"><span>Quantas?</span><input id="ta-n" type="number" inputmode="numeric" min="1" max="9999" placeholder="Ex.: 15"></label><button class="bt" id="ta-ganhei" data-a="tampasDe" data-i="1">Ganhei</button><button class="bt" id="ta-gastei" data-a="tampasDe" data-i="-1">Gastei</button></div></div>`;
function equipamento(){
  return `<section class="papel" id="equip"><h2>Equipamento</h2><p style="margin-top:8px">Seu rato começa com ${c.inicial} T$. Carga: ${num(c.peso)} de ${c.carga}.</p>
  ${bolsinha()}${c.alertas.map(x=>`<p class="erro">${x}</p>`).join('')}
  ${mochilaLista()}<button class="bt sim" id="b-loja" data-a="loja" style="margin:16px 0">Pegar equipamento</button>${area('itens','Anotações da mochila')}</section>${oficinaGeral()}`;
}
/* ---- magias ---- */
const nomeEsc=id=>achar(ESCOLAS,id).nome;
const cartaMagia=(m,s,joga)=>`<div class="magia ${m.esc}"><p class="fita">${nomeEsc(m.esc)}, nível ${m.n}</p><strong>${m.nome}</strong><p class="leve">${m.acao}. Custa ${CUSTO_MAGIA[m.n]} PF.</p><p>${m.efeito}</p>${m.res?`<p><b>Resistência:</b> ${m.res}</p>`:''}${joga?`<div class="acoes"><button class="bt sim peq" id="lm-${m.id}" data-a="conjurar" data-v="${m.id}">Conjurar</button></div>`:''}</div>`;
// Botões de lista e de nível. acesso diz até que nível cada lista está liberada.
function filtros(acesso,min,at,ac,pre){
  const ls=ESCOLAS.filter(x=>acesso[x.id]>=min);
  return `${ls.length>1?`<p class="rot">Lista</p><div class="partes">${ls.map(x=>`<button id="${pre}l-${x.id}" data-a="${ac}" data-v="${x.id}" data-i="0" aria-pressed="${at.esc===x.id}">${x.nome}</button>`).join('')}</div>`:''}
  <p class="rot">Nível</p><div class="partes">${[1,2,3].map(n=>{const ok=n>=min&&n<=acesso[at.esc];return `<button id="${pre}n-${n}" data-a="${ac}" data-v="" data-i="${n}" aria-pressed="${at.n===n}" ${ok?'':'disabled'}>Nível ${n}</button>`}).join('')}</div>`;
}
const acerta=(at,acesso,min=1)=>{const esc=acesso[at.esc]>=min?at.esc:(ESCOLAS.find(x=>acesso[x.id]>=min)||{}).id;return {esc,n:Math.max(min,Math.min(at.n,acesso[esc]||1))}};
function grimorioDaClasse(){
  const ac=c.magia.acesso;if(!Object.keys(ac).length) return '';
  E.gr=acerta(E.gr,ac);const l=MAGIAS.filter(m=>m.esc===E.gr.esc&&m.n===E.gr.n),preso=c.classe&&c.magia.fontes.some(s=>s.id==='classe')&&ac[E.gr.esc]<3;
  return `<section class="papel"><h2>Magias que você pode aprender</h2>${filtros(ac,1,E.gr,'grimorio','gr')}${preso?`<p class="leve">Níveis mais altos abrem quando a habilidade ${c.classe.hab[0]} melhora.</p>`:''}<h3 class="sub">${nomeEsc(E.gr.esc)}, nível ${E.gr.n}</h3><div class="magias">${l.map(m=>cartaMagia(m)).join('')}</div></section>`;
}
function telaMagias(){
  const g=c.magia, usa=g.magico;
  const fonte=s=>{
    const vz=s.vazias, dica=s.id==='mente'?`Magias aprendidas fora da classe, com Aprendiz de Magia ou pergaminhos, de qualquer lista. Cabem ${Math.max(0,c.atr.esp)} ${c.atr.esp===1?'espaço':'espaços'}, o valor da sua Esperteza${s.obriga?`, e ${s.obriga===1?'1 magia':s.obriga+' magias'} de Aprendiz de Magia para escolher`:''}. Até nível ${s.max}.`:`${s.qtd+(s.fixas||[]).length===1?'1 magia':s.qtd+(s.fixas||[]).length+' magias'}${s.listas.length&&s.listas.length<8?' de '+s.listas.map(nomeEsc).join(', '):s.listas.length?' de qualquer lista':''}, ${s.min===s.max&&s.max>1?`todas de nível ${s.max}`:`até nível ${s.max}`}.`;
    return `<section class="papel" id="f-${s.id}"><h2>${s.nome}</h2><p style="margin-top:8px">${dica}</p>${!s.listas.length?`<p class="erro">${s.falta||'Escolha a divindade na aba Classe.'}</p>`:''}
    ${(s.fixas||[]).map(id=>{const m=achar(MAGIAS,id);return `<div class="hab"><strong>${m.nome}</strong>Toda pessoa da classe conhece. ${m.efeito}</div>`}).join('')}
    ${s.listas.length?s.lista.map((m,i)=>botao('magia-'+s.id,i,m&&m.nome,s.id==='mente'&&i>=s.obriga?'Espaço livre':'Escolher magia',m?`${nomeEsc(m.esc)}, nível ${m.n}. ${m.efeito}`:'')).join(''):''}</section>`};
  const cj=Object.values(g.conj);
  return `<section class="papel"><h2>Magias</h2>${usa?`<p style="margin-top:8px">Para conjurar, role 2d6 mais a sua perícia de magia. A dificuldade é 10 mais o custo da magia.</p>
  <div class="contas">${cj.map(x=>`<div><b>${sinal(bonus(x.per))}</b>${x.nome}</div><div><b>${x.resist}</b>Dificuldade para resistir</div>`).join('')}<div><b>${[1,2,3].map(n=>10+CUSTO_MAGIA[n]+g.extra).join(' / ')}</b>Dificuldade por nível</div><div><b>1 / 3 / 6</b>Foco por nível</div></div>
  ${g.natural?'<p class="leve">Foco Natural: para resistir às suas magias, a base é 9 mais o custo da magia.</p>':''}${g.semItem.length?`<p class="erro">Falta na mochila para conjurar: ${g.semItem.map(id=>achar(ITENS,id).nome).join(', ')}.</p>`:''}`:`<p style="margin-top:8px">${c.classe?`${c.classe.nome} não aprende magia pela classe.`:'Seu rato ainda não tem classe.'} Para aprender magias de nível 1, pegue a habilidade Aprendiz de Magia, a partir do nível 2, ou um pergaminho em Equipamento.</p>`}
  ${c.habs.some(h=>h.id==='mago_secundario')?botao('escola2',0,f.escola2&&nomeEsc(f.escola2),'Escola secundária','Do Estudo Secundário.'):''}</section>
  ${g.fontes.map(fonte).join('')}
  ${g.mago?`<section class="papel"><h2>Complementos</h2><p style="margin-top:8px">Deixe 2 ativos. Dá para trocar em cada interlúdio, e cada um vale uma vez por turno.</p>${COMPLEMENTOS.map(x=>{const lig=g.complementos.includes(x);return `<button class="escolher" id="co-${x.id}" data-a="complemento" data-v="${x.id}" aria-pressed="${lig}" ${!lig&&g.complementos.length>1?'disabled':''}><span><strong>${x.nome} (${x.custo})</strong>${x.desc}</span><span class="vai">${lig?'Ativo':'Ativar'}</span></button>`}).join('')}</section>`:''}
  ${grimorioDaClasse()}`;
}
const agora=(q)=>Math.min(f[q+'Agora']??Infinity,c[q]);
function jogo(){
  if(!c.raca) return `<section class="papel"><h2>Falta a raça</h2><p style="margin:8px 0 14px">Escolha a raça em Personagem para liberar a vida e o foco.</p><button class="bt sim" data-a="modo" data-v="rato">Escolher a raça</button></section>`;
  const conta=(q,t)=>`<div class="conta ${q}"><h2>${t}</h2><div class="n"><button id="${q}-" data-a="conta" data-v="${q}" data-i="-1" aria-label="Perder 1">−</button><b aria-live="polite">${agora(q)}<small> / ${c[q]}</small></b><button id="${q}+" data-a="conta" data-v="${q}" data-i="1" aria-label="Ganhar 1">+</button></div><div class="barra"><i style="width:${c[q]?agora(q)/c[q]*100:0}%"></i></div>${q==='pv'&&c.rec.temp?`<p class="temp"><button id="tp-" data-a="temp" data-i="-1" aria-label="Tirar 1 de vida temporária">−</button><b>+${c.rec.temp} temporária</b><button id="tp+" data-a="temp" data-i="1" aria-label="Somar 1 de vida temporária">+</button></p>`:''}</div>`;
  const habs=[c.raca.hab,c.origem&&c.origem.hab,c.mut&&[c.mut.nome,c.mut.desc],c.classe&&c.classe.hab,c.magia.codigo&&['Código de honra: '+c.magia.codigo.nome,`${c.magia.codigo.promessa} Benefício: ${c.magia.codigo.ganho}`],...c.escolhas.map(x=>[x[1],x[2]]),...c.degraus.filter(d=>d.multi).flatMap(d=>[d.multi.hab,...(d.multiEsc||[]).filter(Boolean).map(o=>[o[1],o[2]])]),...c.habs.map(h=>[h.nome,h.desc])].filter(Boolean);
  return `<div class="vida ${agora('pv')?'':'zerou'}">${conta('pv','Pontos de vida')}${conta('pf','Pontos de foco')}</div><p style="margin:-8px 0 22px"><button class="bt" id="desc" data-a="encher">Descansar e encher tudo</button>${c.rec.temp?'':'<button class="lk" id="tp-mais" data-a="temp" data-i="1">Somar vida temporária</button>'}</p>
  ${morrendo()}${barrasClasse()}<section class="papel" id="tampas"><h2>Tampinhas</h2><p style="margin-top:8px">O que você ganhar ou gastar na partida. Compras feitas em Equipamento já descontam sozinhas.</p>${bolsinha()}</section>${defesaAgora()}
  <section class="papel"><h2>Atacar</h2><p style="margin-top:8px">Toque em um ataque para rolar o acerto e o dano.</p>${c.ataques.map((a,i)=>`<button class="escolher" id="atq-${i}" data-a="atacar" data-i="${i}"><span><strong>${a.nome}</strong>${txtAtaque(a)}</span><span class="vai">Rolar</span></button>`).join('')}</section>
  ${c.magia.sabe.length?`<section class="papel"><h2>Conjurar</h2><p style="margin-top:8px">${c.rec.sangue&&E.pagaVida?'Você está pagando as magias com vida. O custo sai sozinho quando você rola.':'O foco é gasto sozinho quando você rola.'}</p>${c.magia.complementos.length?`<p class="rot">Complementos da próxima magia</p><div class="partes">${c.magia.complementos.map(x=>`<button id="cp-${x.id}" data-a="usarComp" data-v="${x.id}" aria-pressed="${E.comp.includes(x.id)}">${x.nome} (${x.id==='barata'?'−1 PF':x.custo})</button>`).join('')}</div>`:''}${[1,2,3].map(n=>{const l=c.magia.sabe.filter(x=>x.m.n===n).sort((a,b)=>a.m.id<b.m.id?-1:1);return l.length?`<h3 class="sub">Nível ${n}, ${CUSTO_MAGIA[n]} PF</h3><div class="magias">${l.map(x=>cartaMagia(x.m,x.s,1)).join('')}</div>`:''}).join('')}</section>`:''}
  <section class="papel"><h2>Rolar dados</h2><p style="margin-top:8px">Quantos dados?</p><div class="partes">${[1,2,3,4,5,6].map(n=>`<button id="qd-${n}" data-a="qtdDado" data-i="${n}" aria-pressed="${E.qtd===n}">${n}</button>`).join('')}</div><div class="soltos">${[4,6,8,10,12,20].map(l=>`<button id="dl-${l}" data-a="dadoLivre" data-i="${l}">${dado(l,l)}<b>d${l}</b></button>`).join('')}</div></section>
  <section class="papel"><h2>Condições</h2><p style="margin-top:8px">Marque o que seu rato está sofrendo. As perícias, os ataques, a defesa e a cara dele mudam sozinhos.</p><div class="cara"><div class="retrato ${E.mudou?'mudou':''}">${desenhoVivo(f)}</div><div class="partes">${CONDICOES.map(x=>`<button id="cd-${x.id}" data-a="cond" data-v="${x.id}" aria-pressed="${f.cond.includes(x.id)}">${x.nome}</button>`).join('')}</div></div>${CONDICOES.filter(x=>f.cond.includes(x.id)).map(x=>hab([x.nome,x.desc])).join('')}</section>
  ${f.pestes.length?`<section class="papel"><h2>Suas pestes</h2>${f.pestes.map((p,i)=>{const k=calcularPeste(p,c);return `<button class="escolher" id="jp-${i}" data-a="verPeste" data-i="${i}">${desenhoPeste(p.tipo)}<span><strong>${e(k.nome)}</strong>Vida ${k.agora} de ${k.pv}, DN ${k.dn}, RD ${k.rd}</span><span class="vai">Abrir</span></button>`}).join('')}</section>`:''}
  <section class="papel"><h2>Rolar perícia</h2>${legenda}${tabelaPericias(true)}</section>
  <section class="papel"><h2>Habilidades</h2>${habs.map(hab).join('')||'<p style="margin-top:8px">Nenhuma ainda.</p>'}</section>`;
}

// Zero de vida: cada queijinho é um turno. Acabaram, o rato morre.
function morrendo(){
  if(agora('pv')>0) return '';
  const t=c.turnos,foi=Math.min(t,f.morte),resta=t-foi,sumiu=E.sumiu;E.sumiu=null;
  const q=Array.from({length:t},(_,i)=>i>=resta?`<span class="foi ${sumiu!==null&&i===sumiu?'agora':''}">${queijinho()}${i===sumiu?'<i></i><i></i><i></i><i></i><i></i>':''}</span>`:`<span class="${sumiu==='todos'?'chega':''} ${i===resta-1?'ultimo':''}" style="--i:${i}">${queijinho()}</span>`).join('');
  return `<section class="papel morrendo" id="morrendo"><div class="caido n${Math.min(3,foi)}">${resta?desenhoVivo(f):desenho(f,f.classe,{cond:['morto']})}</div><div><h2>${resta?'Morrendo':'Seu rato morreu'}</h2>
  <div class="turnos" role="img" aria-label="${resta===1?'Resta 1 turno':`Restam ${resta} turnos`} de vida">${q}</div>
  <p aria-live="polite">${resta?`${resta===1?'<b>Último turno.</b>':`<b>Restam ${resta} turnos.</b>`} Enquanto isso, ele fica caído e vulnerável. Um teste de Fortitude DT 15 tira ele dessa com 1 de vida.`:'Os turnos acabaram sem ninguém chegar a tempo.'}</p>
  <div class="acoes" style="margin-top:12px">${resta?`<button class="bt sim" id="mo-f" data-a="resistir">Testar Fortitude</button><button class="bt" id="mo-t" data-a="turnoMorte" data-i="1">Passou um turno</button>`:'<button class="bt sim" id="mo-r" data-a="reviver">Trazer de volta com 1 de vida</button>'}${foi?'<button class="lk" id="mo-v" data-a="turnoMorte" data-i="-1">Voltar um turno</button>':''}</div></div></section>`;
}
/* ---- barras de classe ---- */
const GOTA={furia:'M12 1C13 6 20 9 20 16a8 7.5 0 0 1-16 0C4 12 7 11 7 7c2 1 3 2 3 4 2-2 3-5 2-10z',saque:'M12 2a10 10 0 1 0 .01 0zM12 6a6 6 0 1 1-.01 0z',sangue:'M12 1C15 7 20 11 20 16a8 7.5 0 0 1-16 0C4 11 9 7 12 1z'};
const pinos=(t,n,max)=>`<div class="pinos">${Array.from({length:max},(_,i)=>`<svg class="${i<n?'cheio':''}" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${GOTA[t]}"/></svg>`).join('')}</div>`;
const usar=(a,nome,txt,pode=true,v='',liga)=>`<button id="rc-${a}${v}" data-a="rec" data-v="${a}${v?':'+v:''}" ${pode?'':'disabled'} ${liga===undefined?'':`aria-pressed="${liga}"`}><b>${nome}</b><span>${txt}</span></button>`;
function barrasClasse(){
  const {furia:u,saque:s,sangue:g,estrategista:l}=c.rec,pf=agora('pf'),pv=agora('pv');let h='';
  const topoR=(t,nome,n,max,frase)=>`<div class="rec-topo"><h2>${nome}</h2><div class="n"><button id="rc-${t}-" data-a="rec" data-v="${t}:-1" aria-label="Tirar 1 de ${nome}" ${n?'':'disabled'}>−</button><b aria-live="polite">${n}<small> / ${max}</small></b><button id="rc-${t}+" data-a="rec" data-v="${t}:1" aria-label="Somar 1 de ${nome}" ${n<max?'':'disabled'}>+</button></div></div>${pinos(t,n,max)}<p class="vale">${frase}</p>`;
  if(u) h+=`<section class="recurso furia" id="rc-furia">${topoR('furia','Fúria',u.n,u.max,u.max<1?'Sua Força está em 0, então a fúria não enche. O limite dela é a sua Força.':u.n?`Agora: <b>+${u.dano} de dano</b> e <b>+${u.rd} de RD</b>${u.ira?', <b>+2 na margem de ameaça</b>':''}. Você está descontrolado.`:'Vazia. Ela enche quando você apanha ou acerta um crítico.')}
  <div class="usos">${usar('furiaMais','Levei dano','Ganha 1 de fúria',u.n<u.max,'dano')}${usar('furiaMais','Acertei um crítico','Ganha 1 de fúria',u.n<u.max,'critico')}${u.temIra?u.ira?usar('iraAtaque','Atacar outro alvo','2 PF, após acertar',pf>=2):usar('ira','Ira Infinita',`Com 4 de fúria: +${Math.floor(pv/2)} de vida temporária e +2 de margem`,u.podeIra):''}</div>
  <details><summary>Como funciona</summary><ul><li>Cada ponto vale +${u.passo} de dano e +1 de RD${u.primitiva?', e a Resistência Primitiva soma mais 1 de RD a partir de 2 pontos':''}. O dano já entra nos seus ataques.</li><li>O máximo é a sua Força, ${u.max}.</li><li>Com 1 ponto ou mais, você fica descontrolado: não se afasta de ninguém e ataca quem alcançar${u.controlada?'. Com Fúria Controlada, você não ataca aliados':''}.</li><li>${u.mente?'Com Mente Selvagem, você pode usar habilidades que gastam PF mesmo descontrolado.':'Descontrolado, você não usa habilidades que gastam PF. A Mente Selvagem libera isso.'}</li>${u.ferro?`<li>Vontade de Ferro: ao ganhar o primeiro ponto, você recebe ${u.ferro} de vida temporária.</li>`:''}<li>Ela não se gasta. Volta a zero em cada cena nova.</li></ul></details></section>`;
  if(s){const t=n=>s.n>=n&&s.resta>=n;
    h+=`<section class="recurso saque" id="rc-saque">${topoR('saque','Saque',s.n,s.max,s.max<1?'Sua Manha está em 0, então o saque não enche. O limite dele é a sua Manha.':`${[s.dano&&`<b>+${s.dano} de dano</b> no próximo ataque`,s.defCena&&'<b>+1 de defesa</b> até ser atacado',s.defTurno&&'<b>+1 na DN</b> até o próximo turno',s.bebado&&'<b>+2 de acerto</b> e saque em dobro',s.rei&&`Rei dos Piratas: <b>+1 em ${achar(ATRIBUTOS,s.rei).nome}</b>`].filter(Boolean).join(', ')||'Cada ataque que acerta rende saque para gastar aqui.'}`)}
    <p class="leve">Neste turno você ainda pode gastar ${s.resta} de ${s.limite}.</p>
    <div class="usos">${usar('saqueMais','Acertei um ataque',`Ganha ${s.bebado?2:1}`,s.n<s.max)}${usar('saqueDano','+2 de dano','1 saque, no próximo ataque',t(1))}${usar('saqueAtrapalha','Atrapalhar alguém','1 saque, desvantagem no próximo teste do alvo',t(1))}${s.mel>0?usar('saqueDef','+1 de defesa','1 saque, até ser atacado ou acabar a cena',!s.defCena&&t(1)):''}${s.defCena?usar('saqueDefFim','Fui atacado','Acaba o +1 de defesa'):''}${s.mel>1?usar('saqueDn','+1 na DN','2 saques, até o próximo turno',!s.defTurno&&t(2)):''}${s.sujo!==null?usar('sujo','Pirata Sujo',`1 PF vira 1 saque, mais ${s.sujo} neste turno`,s.sujo>0&&pf>0&&s.n<s.max):''}${s.podeBeber?usar('beber','Bebedeira','Bêbado, 1 PF por turno: +2 de acerto e saque em dobro',!s.bebado&&pf>0):''}${s.rei?usar('tripulacao','Comandar a tripulação','2 saques, um aliado age no seu turno',t(2)):''}</div>
    ${s.podeRei&&!s.rei?`<p class="rot">Rei dos Piratas: 2 saques, +1 em um atributo</p><p class="leve">${s.reiUsado?'Já usado nesta cena.':'Uma vez por cena. Manter custa 1 saque por turno.'}</p><div class="partes">${ATRIBUTOS.map(a=>`<button id="rc-rei${a.id}" data-a="rec" data-v="rei:${a.id}" ${!s.reiUsado&&t(2)?'':'disabled'}>${a.nome}</button>`).join('')}</div>`:''}
    <div class="acoes"><button class="bt peq" id="rc-turno" data-a="rec" data-v="turno">Começar meu turno</button></div>
    <details><summary>Como funciona</summary><ul><li>Cada ataque que acerta dá 1 saque, até a sua Manha, ${s.max}.</li><li>Você gasta até ${s.limite} por turno. Toque em "Começar meu turno" para liberar de novo.</li><li>O dano comprado entra sozinho no próximo ataque que você rolar aqui.</li><li>O livro não diz que o saque some entre cenas, então ele fica guardado. Use o − se o Mestre pedir para zerar.</li></ul></details></section>`}
  if(g) h+=`<section class="recurso sangue" id="rc-sangue"><div class="rec-topo"><h2>Sangue</h2><div class="n"><button id="rc-sangue-" data-a="rec" data-v="sangue:-1" aria-label="Tirar 1 de Sangue" ${g.n?'':'disabled'}>−</button><b aria-live="polite">${g.n}<small> de vida presa</small></b><button id="rc-sangue+" data-a="rec" data-v="sangue:1" aria-label="Perder 1 de vida em Sangue" ${pv?'':'disabled'}>+</button></div></div><div class="barra"><i style="width:${Math.min(100,g.n/c.pv*100)}%"></i></div>
  <p class="vale">${[g.rd&&`<b>+${g.rd} de RD</b>`,g.dano&&`<b>+${g.dano} de dano físico</b>`].filter(Boolean).join(' e ')||'É a vida que você gastou em Magia no Sangue. Ela só volta com descanso.'}</p>
  <div class="usos">${c.magia.sabe.length?usar('pagar','Pagar magias com vida',`+1d${g.dado} no dano ou na cura`,true,'',!!E.pagaVida):''}${g.flagelar===null?'':[2,4].filter(n=>n<=g.flagelar).map(n=>usar('flagelar',`Flagelar: ${n} de vida`,`+${n/2} de dano físico até o fim da cena`,!g.dano&&pv>=n,n)).join('')}${g.vampiro&&g.vampiro.ganha?usar('vampiro','Vampírico',`Causei dano com sangue: +${g.vampiro.ganha} de vida temporária`,c.rec.temp<g.vampiro.max):''}</div>
  <details><summary>Como funciona</summary><ul><li>Ligue "Pagar magias com vida" e conjure: o custo sai da vida em vez do foco.</li><li>Essa vida fica presa. Curas não passam desse limite até você descansar.</li>${g.temDor?`<li>Abraçar a Dor: +1 de RD a cada 3 de vida perdidos assim na cena. Você perdeu ${g.dor}.</li>`:''}${g.flagelar!==null&&g.flagelar<2?'<li>Flagelar precisa de Vigor 2 para render dano.</li>':''}${g.sobrecarga?'<li>Sobrecarga Sangrenta: se a magia derrubar você a 0, ela ganha +1d6 para cada magia que você conhece.</li>':''}</ul></details></section>`;
  if(l){
    const nomePer=l.per&&achar(PERICIAS,l.per).nome,custo=l.plano?'Grátis pelo plano, com bônus dobrado':'2 PF e uma ação completa',pode=l.plano||pf>=2;
    h+=`<section class="recurso estrategista" id="rc-estrategista"><h2>Estrategista</h2>
    <p class="vale">${[l.prever&&'<b>Combate avaliado</b>: você pode prever o inimigo',l.avalia&&`<b>+${l.avalia*2} em ${nomePer}</b> até o fim da cena`,l.brecha&&`<b>+${l.dados}d8 de dano</b> nos ataques`,l.plano&&'<b>Plano pronto</b>: avalie a próxima cena de graça, com o dobro do bônus'].filter(Boolean).join('. ')||'Avalie a cena para ganhar um bônus'}.</p>
    <div class="usos">${l.prever?usar('prever','Prever o inimigo',`1 PF: a ação dele tem desvantagem${l.prever>1?' dupla, −4':', −2'}`,pf>0):usar('avCombate','Avaliar combate',custo,pode)}${usar('avInvestiga',l.avalia?'Trocar de perícia':'Avaliar investigação',l.avalia?`Nova avaliação. ${custo}`:custo,pode)}${usar('plano','Planejar no interlúdio',l.plano?'O plano já está pronto':'2 PF: a próxima cena começa com bônus dobrado',!l.plano&&pf>=2)}${usar('brecha','Furtivo ou alvo vulnerável',`+${l.dados}d8 de dano enquanto estiver ligado`,true,'',l.brecha)}${l.fraqueza?usar('fraqueza','Apontar Fraqueza','1 PF e ação de movimento: teste Investigar, DT 8',pf>0):''}</div>
    <details><summary>Como funciona</summary><ul><li>Combate: cada vez que prever uma ação, gaste 1 PF e avise o Mestre. O inimigo faz aquela ação com desvantagem.</li><li>Investigação: a Vantagem entra sozinha na perícia escolhida, até você tocar em "Começar cena nova".</li><li>Interlúdio: o plano fica guardado até a próxima cena de combate ou investigação.</li><li>Ligue "Furtivo ou alvo vulnerável" antes de atacar. O dado extra não multiplica no crítico, porque só os dados da arma multiplicam.</li><li>Em qualquer emboscada, sua ou contra você, você age primeiro em um turno extra na primeira rodada.</li></ul></details></section>`}
  return h?`<div class="recursos">${h}<p><button class="bt" id="rc-cena" data-a="rec" data-v="cena">Começar cena nova</button></p></div>`:'';
}
// Mexe na fúria e cuida do que vem junto: descontrole e Vontade de Ferro.
function mudaFuria(i){
  const u=c.rec.furia,r=f.rec,n=Math.max(0,Math.min(u.max,u.n+i));r.furia=n;
  if(!u.n&&n){if(!f.cond.includes('descontrolado'))f.cond.push('descontrolado');if(u.ferro)r.temp=(r.temp||0)+u.ferro}
  if(u.n&&!n){f.cond=f.cond.filter(x=>x!=='descontrolado');r.ira=false}
}
function sangrar(n){const r=f.rec;f.pvAgora=agora('pv')-n;r.sangue=(r.sangue||0)+n;r.dor=(r.dor||0)+n;if(!f.pvAgora){f.morte=0;E.sumiu=null}}
// A avaliação custa 2 PF, a não ser que haja um plano do interlúdio, que dobra o bônus.
function avaliar(){const r=f.rec,p=c.rec.estrategista.plano;if(p)r.plano=false;else f.pfAgora=agora('pf')-2;return p?2:1}
function escolherAvaliacao(){
  abrir('Vantagem em qual perícia?',`<div class="rola"><div class="ops">${PERICIAS.map(p=>`<button class="op" id="av-${p.id}" data-a="rec" data-v="avPer:${p.id}" ${c.rec.estrategista.per===p.id?'disabled':''}><span><strong>${p.nome}</strong>${sinal(bonus(p.id))} agora</span></button>`).join('')}</div></div>`);
}
const REC={
  avCombate(){f.rec.prever=avaliar();avisar('Combate avaliado. Agora você pode prever ações do inimigo.')},
  avInvestiga(){escolherAvaliacao()}, avPer(v){const n=avaliar();f.rec.avPer=v;f.rec.avalia=n;jan.close();avisar(`+${n*2} em ${achar(PERICIAS,v).nome} até o fim da cena.`)},
  prever(){f.pfAgora=agora('pf')-1;avisar(`Previsto! A ação do inimigo tem ${c.rec.estrategista.prever>1?'desvantagem dupla, −4':'desvantagem, −2'}.`)},
  plano(){f.pfAgora=agora('pf')-2;f.rec.plano=true}, brecha(){f.rec.brecha=!f.rec.brecha},
  fraqueza(){f.pfAgora=agora('pf')-1;avisar(`Teste Investigar, DT 8. Se passar, o próximo ataque de um aliado tem Vantagem e +${c.rec.estrategista.dados}d8 de dano.`)},
  furia:v=>mudaFuria(+v), furiaMais:()=>mudaFuria(1),
  ira(){f.rec.ira=true;f.rec.temp=(f.rec.temp||0)+Math.floor(agora('pv')/2)},
  iraAtaque(){f.pfAgora=agora('pf')-2;avisar('Gastou 2 PF. Role o ataque no outro alvo.')},
  saque(v){f.rec.saque=Math.max(0,Math.min(c.rec.saque.max,c.rec.saque.n+ +v))},
  saqueMais(){REC.saque(c.rec.saque.bebado?2:1)},
  gasta(n){f.rec.saque=c.rec.saque.n-n;f.rec.usados=(f.rec.usados||0)+n},
  saqueDano(){REC.gasta(1);f.rec.dano=(f.rec.dano||0)+2}, saqueAtrapalha(){REC.gasta(1);avisar('O próximo teste do alvo tem desvantagem, −2.')},
  saqueDef(){REC.gasta(1);f.rec.defCena=true}, saqueDefFim(){f.rec.defCena=false}, saqueDn(){REC.gasta(2);f.rec.defTurno=true},
  sujo(){f.pfAgora=agora('pf')-1;REC.saque(1);f.rec.sujo=(f.rec.sujo||0)+1}, beber(){f.pfAgora=agora('pf')-1;f.rec.bebado=true},
  rei(v){REC.gasta(2);f.rec.rei=v;f.rec.reiUsado=true}, tripulacao(){REC.gasta(2);avisar('Um aliado da tripulação faz uma ação padrão com você.')},
  turno(){
    const r=f.rec,s=c.rec.saque;let t='Seu turno começou.';r.usados=r.sujo=0;r.defTurno=r.bebado=false;
    if(s.rei){if(s.n>0){r.saque=s.n-1;t='Seu turno começou. O Rei dos Piratas gastou 1 saque.'}else{r.rei=null;t='Sem saque para manter: o Rei dos Piratas acabou.'}}
    avisar(t);
  },
  sangue(v){if(+v>0)sangrar(1);else{const r=f.rec;r.sangue=Math.max(0,(r.sangue||0)-1);r.dor=Math.max(0,(r.dor||0)-1);f.pvAgora=Math.min(c.pv,agora('pv')+1);if(f.pvAgora===1)f.morte=0}},
  pagar(){E.pagaVida=!E.pagaVida}, flagelar(v){sangrar(+v);f.rec.flagelo=v/2},
  vampiro(){const g=c.rec.sangue.vampiro;f.rec.temp=Math.min(g.max,(f.rec.temp||0)+g.ganha)},
  cena(){if(c.rec.furia)mudaFuria(-99);const {saque,sangue,plano}=f.rec;f.rec=limparRec({saque,sangue,plano});avisar('Cena nova. Os bônus da cena passada acabaram.')}
};
function defesaAgora(){
  const p=c.posturas,o=c.opcaoDn;
  return `<section class="papel" id="defesa"><h2>Defesa agora</h2><div class="dnagora"><b class="${f.def.length||f.dnExtra?'mudou':''}">${c.dn}</b><p>${contaTxt(c.contaDN)}${c.rd?`<br>Redução de dano: ${c.rd}`:''}</p></div>
  ${o?`<p class="rot">Calcular a DN com</p><div class="partes">${['lig',o.dn].map(a=>`<button id="db-${a}" data-a="dnBase" data-v="${a}" aria-pressed="${c.baseDn===a}">${achar(ATRIBUTOS,a).nome} ${c.atr[a]}</button>`).join('')}</div>`:''}
  ${p.todas.length?`<p class="rot">${p.max>1?'Posturas ativas, até 2':'Postura ativa'}</p><p class="leve">Trocar no combate custa 1 PF e uma reação.</p><div class="partes">${p.todas.map(x=>`<button id="po-${x.id}" data-a="postura" data-v="${x.id}" aria-pressed="${p.ativas.includes(x)}">${x.nome}: ${x.txt}</button>`).join('')}</div>`:''}
  ${c.defesas.length?`<p class="rot">Ligue o que estiver valendo</p><div class="partes">${c.defesas.map(x=>`<button id="df-${x.id}" data-a="defesa" data-v="${x.id}" aria-pressed="${x.liga}">${x.nome} ${sinal(x.v)}<span class="leve">${x.quando}</span></button>`).join('')}</div>`:''}
  <div class="outros"><span>Outros bônus, como magias de aliados</span><button id="de-" data-a="dnExtra" data-i="-1" aria-label="Tirar 1 da DN">−</button><b>${sinal(f.dnExtra)}</b><button id="de+" data-a="dnExtra" data-i="1" aria-label="Somar 1 na DN">+</button></div></section>`;
}
/* ---- pestes ---- */
function telaPestes(){
  const feral=mestreFeral(c),l=f.pestes.map((p,i)=>cartaPeste(p,i)).join('');
  return `<section class="papel"><h2>Pestes e montarias</h2><p style="margin-top:8px">Mascotes, montarias, ajudantes e barcos. Eles não se compram, são conquistados na história. Para uma peste usar a utilidade dela, gaste uma ação de movimento e passe em Adestrar Pestes DT 10.</p>${feral&&!f.pestes.some(p=>p.fiel)?'<p class="hab"><b>Companheiro Fiel:</b> adicione um ajudante e marque como companheiro. A vida, a defesa e o dano dele crescem com você.</p>':''}
  <button class="bt sim" id="b-peste" data-a="maisPeste" style="margin-top:14px">Adicionar peste</button></section><div class="pestes">${l}</div>`;
}
function cartaPeste(p,i){
  const k=calcularPeste(p,c),morta=k.agora===0,ut=k.barco?[]:Object.keys(UTILIDADES).filter(u=>k.util.normalize('NFD').toLowerCase().includes(u));
  return `<article class="papel peste ${morta?'morta':''}" id="pe-${i}"><div class="quem"><div class="foto">${desenhoPeste(p.tipo)}</div><div><h3>${e(k.nome)}</h3><p class="leve">${k.fiel?'Companheiro fiel, ':''}${k.nome===k.b.nome?k.b.tipo:`${k.b.nome}`}${k.fiel?`, ${TAMANHOS.find(t=>t[0]===p.tam)[1].toLowerCase()}`:''}</p><div class="placas"><span class="dn"><b>${k.dn}</b>DN</span><span class="rdp"><b>${k.rd}</b>RD</span>${k.dano?`<span class="pv"><b>${k.dano}${k.extra?'+'+k.extra:''}</b>Dano${k.vezes>1?' x2':''}</span>`:''}</div></div></div>
  <div class="conta pv"><div class="n"><button id="pv-${i}-" data-a="vidaPeste" data-v="-1" data-i="${i}" aria-label="${e(k.nome)} perde 1 de vida">−</button><b aria-live="polite">${k.agora}<small> / ${k.pv}</small></b><button id="pv-${i}+" data-a="vidaPeste" data-v="1" data-i="${i}" aria-label="${e(k.nome)} ganha 1 de vida">+</button></div><div class="barra"><i style="width:${k.agora/k.pv*100}%"></i></div></div>
  ${morta?`<p class="erro">${k.barco?'Afundou.':'Morreu. Quem tinha vínculo com ela fica frustrado.'}</p>`:''}
  <dl class="mini">${k.mov?`<dt>Movimento</dt><dd>${e(k.mov)}</dd>`:''}${k.util?`<dt>${k.b.tipo==='Montaria'||k.barco?'Leva':'Utilidade'}</dt><dd>${e(k.util)}</dd>`:''}</dl>
  ${k.contaDN.length>1||k.contaPV.length>1?`<p class="leve">DN: ${contaTxt(k.contaDN)}<br>Vida: ${contaTxt(k.contaPV)}</p>`:''}${ut.map(u=>`<p class="leve">${UTILIDADES[u]}</p>`).join('')}${p.nota?`<p class="nota">${e(p.nota)}</p>`:''}
  <div class="acoes">${morta?`${!k.barco&&!f.cond.includes('frustrado')?`<button class="bt peq" id="fr-${i}" data-a="frustrar">Ficar frustrado</button>`:''}`:k.fiel?`<button class="bt sim peq" id="ca-${i}" data-a="comandar" data-v="atacar" data-i="${i}">Atacar, 1 PF</button><button class="bt peq" id="cd-${i}" data-a="comandar" data-v="defender" data-i="${i}">Defender, 1 PF</button><button class="bt peq" id="cr-${i}" data-a="comandar" data-v="rastrear" data-i="${i}">Rastrear, 1 PF</button>`:''}${!morta&&ut.length?`<button class="bt peq" id="cu-${i}" data-a="comandar" data-v="usar" data-i="${i}">Usar utilidade</button>`:''}<button class="bt peq" id="aj-${i}" data-a="ajustarPeste" data-i="${i}">Ajustar</button></div></article>`;
}
function maisPeste(){
  const g=[['Ajudante','Ajudantes'],['Montaria','Montarias'],['Embarcação','Barcos'],['Própria','Outra']];
  abrir('Adicionar peste',`<div class="rola"><div class="ops">${g.map(([t,n])=>`<h3>${n}</h3>`+PESTES.filter(p=>p.tipo===t).map(p=>`<button class="op" data-a="novaPeste" data-v="${p.id}">${desenhoPeste(p.id)}<span><strong>${p.nome}</strong>${t==='Própria'?'Você dá o nome e os números.':`Vida ${p.pv}, DN ${p.dn}, RD ${p.rd}.<small>${p.mov}. ${p.util}.</small>`}</span></button>`).join('')).join('')}</div></div>`);
}
function ajustarPeste(i){
  const p=f.pestes[i],b=achar(PESTES,p.tipo),cp=(k,r,x,v)=>`<label class="campo"><span>${r}</span><input id="pj-${k}" data-p="${k}" data-i="${i}" value="${e(v)}" autocomplete="off" ${x}></label>`,num=(k,r,v)=>cp(k,r,`type="number" inputmode="numeric" min="${k==='max'?1:0}" max="999"`,p[k]??v);
  const pode=mestreFeral(c)&&['Ajudante','Própria'].includes(b.tipo),limite=c.habs.some(h=>h.id==='feral_amigos')?2:1,cheio=!p.fiel&&f.pestes.filter(x=>x.fiel).length>=limite;
  manter(`Ajustar ${e(p.nome.trim()||b.nome)}`,`<div class="rola">${cp('nome','Nome','maxlength="60" placeholder="'+b.nome+'"',p.nome)}<div class="tres">${num('max','Vida base',b.pv)}${num('dn','DN base',b.dn)}${num('rd','RD base',b.rd)}</div>
  ${pode?`<p class="rot">Companheiro Fiel</p><div class="partes"><button id="pj-fiel" data-a="mudaPeste" data-v="fiel" data-i="${i}" aria-pressed="${p.fiel}" ${cheio?'disabled':''}>É meu companheiro</button></div>${cheio?'<p class="leve">Você já tem um companheiro. Com Amigo dos Animais, dá para ter dois.</p>':''}${p.fiel?`<p class="rot">Tamanho</p><div class="partes">${TAMANHOS.map(t=>`<button id="pj-${t[0]}" data-a="mudaPeste" data-v="tam:${t[0]}" data-i="${i}" aria-pressed="${p.tam===t[0]}">${t[1]}</button>`).join('')}</div>`:''}`:''}
  ${c.habs.some(h=>h.id==='feral_magico')&&b.tipo!=='Embarcação'?`<p class="rot">Aliado Mágico</p><div class="partes">${ELEMENTOS.map(t=>`<button id="pj-${t[0]}" data-a="mudaPeste" data-v="elem:${t[0]}" data-i="${i}" aria-pressed="${p.elem===t[0]}">${t[1]}: ${t[2]}</button>`).join('')}</div>`:''}
  ${cp('mov','Movimento','maxlength="80"',p.mov??b.mov)}${cp('util',b.tipo==='Montaria'||b.tipo==='Embarcação'?'Quanto leva':'Utilidade','maxlength="80" placeholder="Informar, fios, luz, carga"',p.util??b.util)}
  <label class="campo"><span>Anotações</span><textarea id="pj-nota" data-p="nota" data-i="${i}" maxlength="2000">${e(p.nota)}</textarea></label><button class="lk" data-a="soltarPeste" data-i="${i}">Tirar da ficha</button></div><div class="rodape"><button class="bt sim" data-a="fechar">Pronto</button></div>`);
  jan.className='curta';
}
function comandar(cmd,i){
  const k=calcularPeste(f.pestes[i],c),pago=cmd!=='usar',nomes={atacar:'ataca',defender:'defende',rastrear:'rastreia',usar:'usa a utilidade'};
  if(pago&&!gastar(1)) return semFoco('Comandar a peste',1);
  const x=d6(6),y=d6(6),crit=x+y===12,falha=x+y===2,b=bonus('adestrar'),tot=x+y+b+(crit?2:falha?-2:0),dt=cmd==='defender'||cmd==='usar'?10:0;
  const dn=cmd==='atacar'?Array.from({length:k.vezes},()=>[k.dano,k.extra].filter(Boolean).map(rolarDado)):[],dano=dn.map(g=>g.reduce((s,z)=>s+z.soma,0));
  abrir(`${e(k.nome)} ${nomes[cmd]}`,`<div class="rola"><div class="dados">${dado(6,x)}${dado(6,y)}</div>${dn.length?`<div class="dados menor">${dn.flat().map(z=>z.html).join('')}</div>`:''}<div class="depois"><div class="dupla ${dn.length?'':'uma'}"><p><span class="total">${tot}</span>Adestrar Pestes</p>${dn.length?`<p><span class="total">${dano.join(' e ')}</span>Dano</p>`:''}</div>${dt?`<p class="grita">${tot>=dt?'Conseguiu!':'Não obedeceu.'}</p>`:''}<p style="text-align:center">${x+y} dos dados, ${sinal(b)} de Adestrar Pestes${crit?', +2 do acerto crítico':falha?', −2 da falha crítica':''}.${dt?` Dificuldade ${dt}.`:cmd==='atacar'?' Compare com a DN do alvo.':''}</p>${cmd==='defender'?'<p style="text-align:center">Se conseguir, a peste recebe o dano no lugar do aliado.</p>':''}${pago?`<p class="gasto">Gastou 1 PF. Restam ${agora('pf')}.</p>`:''}</div></div>`,1);girar();
}

/* ---- janela de opções ---- */
function abrir(titulo,corpo,curta){
  jan.className=curta?'curta':'';
  jan.innerHTML=`<div class="cab"><h2 id="jt">${titulo}</h2><button data-a="fechar" aria-label="Fechar">×</button></div>${corpo}`;
  if(!jan.open) jan.showModal();
  const r=jan.querySelector('.rola'),m=r&&r.querySelector('[aria-pressed=true]');if(r)r.scrollTop=0;if(m)m.scrollIntoView({block:'center'});
}
const op=(v,nome,desc,forte,peq,sel,des,trava)=>`<button class="op" data-a="pegar" data-v="${v}" aria-pressed="${!!sel}" ${trava?'disabled':''}>${des||''}<span><strong>${e(nome)}</strong>${e(desc)}${forte?`<em>${e(forte)}</em>`:''}${peq?`<small>${e(peq)}</small>`:''}</span></button>`;
const busca='<div class="busca"><input id="procura" type="search" placeholder="Procurar" aria-label="Procurar" autocomplete="off"></div>';
function escolher(tipo,i){
  alvo={tipo,i}; const lista=(t,h,b)=>abrir(t,(b?busca:'')+`<div class="rola"><div class="ops">${h}</div></div>`);
  if(tipo==='raca') return lista('Escolha a raça',RACAS.map(r=>op(r.id,r.nome,r.desc,`${mods(r)}. Vida ${r.pv}, foco ${r.pf}.`,r.hab&&`${r.hab[0]}: ${r.hab[1]}`,f.raca===r.id,rato(r.id))).join(''));
  if(tipo==='origem') return lista('Escolha a origem',ORIGENS.map(o=>op(o.id,o.nome,o.desc,o.per.map(perNome).join(' e ')||'Duas perícias à sua escolha',`${o.hab[0]}: ${o.hab[1]}`,f.origem===o.id)).join(''),1);
  if(tipo==='classe'){
    const gr={Combatente:'Combatentes: muita vida, pouco foco',Especialista:'Especialistas: equilibrados e cheios de perícias',Arcanista:'Arcanistas: pouca vida, muito foco'};
    return lista('Escolha a classe',op('','Nível 0, sem classe','Ainda não comeu o Queijo Sagrado.','','',!f.classe)+Object.keys(gr).map(g=>`<h3>${gr[g]}</h3>`+CLASSES.filter(k=>k.tipo===g).map(k=>op(k.id,k.nome,k.desc,`+${k.pv} vida, +${k.pf} foco. ${k.per.map(perNome).join(', ')}.`,`${k.hab[0]}: ${k.hab[1]}`,f.classe===k.id,desenho(f,k.id))).join('')).join(''));
  }
  if(tipo==='mutacao') return lista('Habilidades dos Esgotus',MUTACOES.map(m=>op(m.id,m.nome,m.desc,`Custo: −1 ${achar(ATRIBUTOS,m.custo).nome}`,'',f.mutacao===m.id)).join(''));
  if(tipo==='codigo') return lista('Código de honra',CODIGOS.filter(x=>x.deus===c.magia.deus).map(x=>op(x.id,x.nome,x.promessa,'Benefício: '+x.ganho,'',f.codigo===x.id)).join(''));
  if(tipo==='escola2') return lista('Escola secundária',ESCOLAS.slice(0,5).filter(x=>x.id!==(c.escolhas[0]||[])[0]).map(x=>op(x.id,x.nome,'','','',f.escola2===x.id)).join(''),1);
  if(tipo.startsWith('magia-')){const s=c.magia.fontes.find(x=>x.id===tipo.slice(6)),m=s.lista[i];if(m)E.pk={esc:m.esc,n:m.n};return escolherMagia()}
  const dg=n=>c.degraus.find(d=>d.n===n);
  if(tipo==='multi'){const d=dg(i);return lista(`Nível ${i}`,op('',`Melhorar ${c.classe.hab[0]}`,c.evo.mel,'','',!d.multi)+'<h3>Ou multiclasse: a assinatura de outra classe</h3>'+CLASSES.filter(k=>k!==c.classe).map(k=>op(k.id,k.nome,`${k.hab[0]}: ${k.hab[1]}`,'','',d.multi===k,desenho(f,k.id),c.degraus.some(x=>x!==d&&x.multi===k))).join(''))}
  if(tipo==='escMulti'){const d=dg(Math.floor(i/10)),j=i%10;return lista(d.multi.esc.titulo,d.multi.esc.op.map(o=>{const outro=d.multiEsc.some((x,y)=>y!==j&&x===o),sem=o[3]&&!c.niveis[o[3]];return op(o[0],o[1],o[2],outro?'Você já escolheu esta.':sem?'Você ainda não tem essa perícia.':'','',d.multiEsc[j]===o,'',outro||sem)}).join(''))}
  if(tipo==='habs'){const d=dg(i),gr=[[c.classe.id,`Habilidades de ${c.classe.nome}`],...Object.entries(GRUPOS_HAB)];
    const req=h=>{if(!h.req)return '';if(h.req==='magica')return 'Requer classe mágica.';if(h.req.startsWith('e:')){const o=c.classe.esc.op.find(x=>x[0]===h.req.slice(2));return `Requer ${o[1]}.`}return `Requer ${achar(HAB,h.req).nome}.`};
    return lista('Escolha a habilidade',gr.map(([g,n])=>`<h3>${n}</h3>`+HAB.filter(h=>h.de===g).map(h=>{const ja=!h.repete&&c.degraus.some(x=>x!==d&&x.hab===h),livre=d.hab===h||(!ja&&(d.antesHab.includes(h.req)||!h.req||h.req==='magica'||h.req.startsWith('e:'))&&d.serve(h));return op(h.id,h.nome,h.desc,[h.custo?`Custo: −1 ${achar(ATRIBUTOS,h.custo).nome}.`:'',ja?'Você já tem esta.':req(h)].filter(Boolean).join(' '),'',d.hab===h,'',!livre)}).join('')).join(''),1)}
  if(tipo==='habPer'){const d=dg(Math.floor(i/10)),j=i%10,at=d.habPer[j];return lista('Escolha a perícia',PERICIAS.filter(d.habPode).map(p=>{const nao=p.id!==at&&(d.hab.escolhe==='esp'?c.niveis[p.id]:c.niveis[p.id]>=3);return op(p.id,p.nome,p.desc,nao?'Não dá para melhorar esta.':'','',p.id===at,'',nao)}).join(''))}
  if(tipo==='sobe') return subir(i);
  if(tipo==='escolhas'){const k=c.classe.esc,ja=c.escolhas[i];return lista(k.titulo,k.op.map(o=>{const outro=c.escolhas.some((x,j)=>j!==i&&x[0]===o[0]),sem=o[3]&&!c.niveis[o[3]];return op(o[0],o[1],o[2],outro?'Você já escolheu esta.':sem?'Você ainda não tem essa perícia.':'','',ja&&ja[0]===o[0],'',outro||sem)}).join(''))}
  const atualP=tipo==='reforco'?c.reforco:tipo==='novaPer'?dg(i).novaPer:c[tipo][i];
  const pode=p=>tipo==='reforco'?!!c.niveis[p]:tipo==='trocas'||tipo==='novaPer'?!c.niveis[p]||p===atualP:tipo==='livres'?!c.livres.some((x,j)=>j!==i&&x===p):!c.deOrigem.includes(p)&&!c.extras.some((x,j)=>j!==i&&x===p);
  lista('Escolha a perícia',ATRIBUTOS.map(a=>{const l=PERICIAS.filter(p=>p.atr===a.id&&(tipo!=='reforco'||pode(p.id)));return l.length?`<h3>${a.nome}</h3>`+l.map(p=>op(p.id,p.nome,p.desc,pode(p.id)?'':'Você já tem esta.','',atualP===p.id,'',!pode(p.id))).join(''):''}).join(''),1);
}
function escolherMagia(){
  const s=c.magia.fontes.find(x=>x.id===alvo.tipo.slice(6)),at=s.lista[alvo.i],ac=Object.fromEntries(s.listas.map(k=>[k,s.max]));E.pk=acerta(E.pk,ac,s.min);
  const foco=jan.open&&document.activeElement&&document.activeElement.id;
  abrir('Escolha a magia',`<div class="busca">${filtros(ac,s.min,E.pk,'filtroMagia','pk')}</div><div class="rola"><div class="ops"><h3>${nomeEsc(E.pk.esc)}, nível ${E.pk.n}</h3>${MAGIAS.filter(m=>m.esc===E.pk.esc&&m.n===E.pk.n).map(m=>{const ja=m!==at&&c.magia.sabe.some(x=>x.m===m);return op(m.id,m.nome,m.efeito,`${m.acao}. ${CUSTO_MAGIA[m.n]} PF.`,ja?'Você já conhece esta.':m.res?'Resistência: '+m.res:'',m===at,'',ja)}).join('')}${at?op('','Deixar vazio','Esquecer a magia deste espaço.'):''}</div></div>`);
  const x=foco&&document.getElementById(foco);x&&x.focus({preventScroll:true});
}
function pegar(v){
  const {tipo,i}=alvo;
  if(tipo==='extras'){f.extras=[...c.extras];f.extras[i]=v}
  else if(tipo==='livres'){f.livres=[...c.livres];f.livres[i]=v}
  else if(tipo.startsWith('magia-')){const s=c.magia.fontes.find(x=>x.id===tipo.slice(6)),l=s.lista.map(m=>m&&m.id);l[i]=v||null;f.magias[s.id]=l}
  else if(tipo==='trocas'){f.trocas=[...c.trocas];f.trocas[i]=v}
  else if(tipo==='escolhas'){const l=c.escolhas.map(x=>x[0]);l[i<l.length?i:l.length]=v;f.escolhas=l}
  else if(tipo==='habs'){if(f.habs[i]!==v)delete f.habPer[i];f.habs[i]=v}
  else if(tipo==='novaPer') f.novaPer[i]=v;
  else if(tipo==='multi'){if(f.multi[i]!==v)delete f.escMulti[i];if(v)f.multi[i]=v;else delete f.multi[i]}
  else if(tipo==='habPer'||tipo==='escMulti'){const n=Math.floor(i/10),d=c.degraus.find(x=>x.n===n),l=tipo==='habPer'?[...d.habPer]:d.multiEsc.map(o=>o&&o[0]);l[i%10]=v;f[tipo][n]=l}
  else{if(tipo==='classe'&&f.classe!==v){f.escolhas=[];f.magias=f.magias.mente?{mente:f.magias.mente}:{};f.complementos=[];f.escola2=null;f.trocas=[];for(const k of ['habs','habPer','multi','escMulti','sobe','novaPer'])f[k]={}}f[tipo]=v||null}
  jan.close();desenhar();salvar();const b=document.getElementById(`b-${tipo}-${i}`);b&&b.focus({preventScroll:true});
}
// Redesenha uma janela que continua aberta, sem perder a rolagem nem o foco.
function manter(titulo,corpo){
  const r=jan.querySelector('.rola'),y=r?r.scrollTop:0,ab=jan.open,foco=ab&&document.activeElement&&document.activeElement.id,q=ab&&$('#procura')?$('#procura').value:'';
  abrir(titulo,corpo);
  if(ab){const x=foco&&document.getElementById(foco);x&&x.focus({preventScroll:true});if(q&&$('#procura')){$('#procura').value=q;filtrar(q)}jan.querySelector('.rola').scrollTop=y}
}
function subir(n){
  const d=c.degraus.find(x=>x.n===n),cheio=d.sobe.length>=d.vagasPer;
  manter(`Nível ${n}: perícias`,`<div class="busca"><b>${d.sobe.length} de ${d.vagasPer} escolhidas.</b> Cada uma sobe 1 nível.</div><div class="rola"><div class="ops">${PERICIAS.filter(p=>d.podeSubir.includes(p.id)).map(p=>{const s=d.sobe.includes(p.id),a=d.antesPer[p.id];return `<button class="op" id="sb-${p.id}" data-a="subirUma" data-v="${p.id}" data-i="${n}" aria-pressed="${s}" ${!s&&cheio?'disabled':''}><span><strong>${p.nome}</strong>${s?`Nível ${a} para ${a+1}`:`Nível ${a}`}</span></button>`}).join('')}</div></div><div class="rodape"><button class="bt sim" data-a="fechar">Pronto</button></div>`);
}
function loja(){
  const grupos=[...new Set(ITENS.map(i=>i.grupo))],tem=id=>f.mochila.filter(m=>m.id===id).length;
  const desc=i=>i.arma?`${i.tipo}. Dano ${i.dado==='desarmado'?'desarmado + 2':i.dado+(i.mais?` + ${i.mais}`:'')+(i.atr?` + ${achar(ATRIBUTOS,i.atr).nome}`:'')}, crítico ${['6-6','5-6','5-5'][i.margem]}/${i.mult}x.${i.nota?' '+i.nota:''}`:i.desc;
  manter('Equipamento',`${busca}<div class="busca"><b>${c.bolsa} T$</b> para gastar. Carga ${num(c.peso)} de ${c.carga}.</div><div class="rola"><div class="ops">${grupos.map(g=>`<h3>${g}</h3>`+ITENS.filter(i=>i.grupo===g).map(i=>`<div class="op"><span><strong>${i.nome}</strong>${desc(i)}<small>Peso ${num(i.peso)}${i.esp?`, ${i.esp===1?'1 espaço':i.esp+' espaços'} de melhoria`:''}${tem(i.id)?`. <b>Na mochila: ${tem(i.id)}</b>`:''}</small><span class="acoes">${i.preco!==null?`<button class="bt sim peq" id="cp-${i.id}" data-a="pegarItem" data-v="${i.id}" data-i="1" ${c.bolsa<i.preco?'disabled':''}>Comprar por ${i.preco} T$</button>`:''}<button class="bt peq" id="gn-${i.id}" data-a="pegarItem" data-v="${i.id}" data-i="0">${i.preco===null?'Conquistei':'Ganhei'}</button></span></span></div>`).join('')).join('')}</div></div><div class="rodape"><button class="bt sim" data-a="fechar">Pronto</button></div>`);
}
function oficina(i,foco){
  const x=c.mochila[i];
  manter(`Melhorar ${x.it.nome}`,`<div class="busca"><b>${x.usado} de ${x.vagas} espaços usados.</b> Você tem ${c.bolsa} T$.</div><div class="rola"><div class="ops">${melhoriasDe(x.it).map(m=>{const k=x.m.mel.find(y=>y.id===m.id),cabe=x.usado+m.esp<=x.vagas&&!(m.id==='ponta'&&x.it.mult>=4);return `<div class="op" ${k?'aria-pressed="true"':''}><span><strong>${m.nome}</strong>${m.desc}<small>${m.esp===1?'1 espaço':m.esp+' espaços'}</small><span class="acoes">${k?`<button class="bt peq" id="mt-${m.id}" data-a="tirarMel" data-v="${m.id}" data-i="${i}">Tirar</button>`:`<button class="bt sim peq" id="mc-${m.id}" data-a="porMel" data-v="${m.id}" data-i="${i}" ${cabe&&c.bolsa>=m.preco?'':'disabled'}>Comprar por ${m.preco} T$</button><button class="bt peq" id="mg-${m.id}" data-a="ganharMel" data-v="${m.id}" data-i="${i}" ${cabe?'':'disabled'}>Ganhei</button>`}</span></span></div>`}).join('')}</div></div><div class="rodape"><button class="bt sim" data-a="fechar">Pronto</button></div>`);
  const alvoM=foco&&(document.getElementById('mc-'+foco)||document.getElementById('mt-'+foco));if(alvoM)alvoM.closest('.op').scrollIntoView({block:'center'});
}
function porMelhoria(v,i,pago){f.mochila[i].mel.push({id:v,pago});desenhar();salvar();oficina(i)}
// Sorteio pelo gerador de segurança do aparelho. Descarta a sobra para todas as faces terem a mesma chance.
const d6=n=>{const b=new Uint32Array(1),teto=Math.floor(2**32/n)*n;do crypto.getRandomValues(b);while(b[0]>=teto);return 1+b[0]%n};
const cara=k=>['000010000','100000001','100010001','101000101','101010101','101101101'][k-1].split('').map(z=>`<i class="${z==='1'?'':'x'}"></i>`).join('');
// Cada dado tem a forma do dado de verdade: [contorno, arestas, cor, altura do número]
const FORMAS={4:['M50 6L96 88H4Z','M50 6L50 60L4 88M50 60L96 88','#8a3414',66],8:['M50 3L93 30V72L50 97L7 72V30Z','M50 3L16 68H84ZM16 68L7 72M84 68L93 72M50 97L16 68M50 97L84 68','#2f5548',50],10:['M50 3L95 42V60L50 97L5 60V42Z','M50 3L22 56L50 70L78 56ZM22 56L5 60M78 56L95 60M50 70V97','#27506b',46],12:['M50 3L79 12L97 37V65L79 89L50 97L21 89L3 65V37L21 12Z','M50 24L75 42L66 72H34L25 42ZM50 24V3M75 42L97 37M66 72L79 89M34 72L21 89M25 42L3 37','#5b3566',53],20:['M50 3L92 27V73L50 97L8 73V27Z','M50 22L76 68H24ZM50 22V3M50 22L8 27M50 22L92 27M76 68L92 27M76 68L92 73M76 68L50 97M24 68L50 97M24 68L8 73M24 68L8 27','#7a1616',55]};
const face=(l,v)=>{if(l===6)return cara(v);const [c1,c2,cor,y]=FORMAS[l];return `<svg viewBox="0 0 100 100"><path d="${c1}" fill="${cor}" stroke="#1a120c" stroke-width="4" stroke-linejoin="round"/><path d="${c2}" fill="none" stroke="#f3e8c8" stroke-opacity=".38" stroke-width="2" stroke-linejoin="round"/><text x="50" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${l===20||l===12?27:l===4?30:34}">${v}</text></svg>`};
const dado=(l,v)=>`<span class="dado ${l===6?'d6':'dp'}" data-l="${l}" role="img" aria-label="${v} no d${l}">${face(l,v)}</span>`;
// "2d6+4", "1d4/2": rola, desenha e soma.
function rolarDado(t){const m=t.match(/^(\d+)d(\d+)(\/2)?(.*)$/),v=Array.from({length:+m[1]},()=>d6(+m[2])),val=v.map(z=>m[3]?Math.ceil(z/2):z);return {v,val,html:v.map(z=>dado(+m[2],z)).join(''),soma:Math.max(0,val.reduce((a,b)=>a+b,0)+(m[4].match(/[+-]\d+/g)||[]).reduce((a,b)=>a+ +b,0))}}
// Animação: as faces trocam enquanto o dado rola, e o resultado só aparece quando ele para. O valor já foi sorteado antes.
function girar(){
  const r=jan.querySelector('.rola'),ds=[...jan.querySelectorAll('.dados:not(.parado) .dado')];
  if(!ds.length||matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  r.classList.add('girando');const passo=Math.min(130,700/ds.length);
  ds.forEach((d,i)=>{const fim=d.innerHTML,l=+d.dataset.l;let u=0;d.classList.add('rola-dado');d.style.setProperty('--t',(600+i*passo)+'ms');
    const t=setInterval(()=>{let n;do n=1+Math.floor(Math.random()*l);while(n===u);u=n;d.innerHTML=face(l,n)},75);
    setTimeout(()=>{clearInterval(t);d.innerHTML=fim;d.classList.replace('rola-dado','parou');if(i===ds.length-1)r.classList.remove('girando')},600+i*passo)});
}
// Quem sabe se acertou é a mesa, então a pessoa confirma e a barra enche.
function ganhoDoAtaque(crit){
  const u=c.rec.furia,s=c.rec.saque,l=[];
  if(u&&crit&&u.n<u.max) l.push('<button class="bt" data-a="ganhou" data-v="furiaMais">Acertei: +1 de fúria</button>');
  if(s&&s.n<s.max) l.push(`<button class="bt" data-a="ganhou" data-v="saqueMais">Acertei: +${Math.min(s.max-s.n,s.bebado?2:1)} de saque</button>`);
  return (s&&s.dano?`<p class="leve" style="text-align:center">O dano já conta +${s.dano} do saque.</p>`:'')+(l.length?`<p class="ganhos">${l.join('')}</p>`:'');
}
function atacar(i){
  const a=c.ataques[i],x=d6(6),y=d6(6),crit=x+y>=12-Math.min(4,a.margem),seis=x+y===12,falha=x+y===2,tot=x+y+a.acerto+(seis?2:falha?-2:0);
  const [,q,l,meio]=a.dado.match(/^(\d+)d(\d+)(\/2)?$/),n=q*(crit?a.mult:1),r=rolarDado(`${n}d${l}${meio||''}`),es=c.rec.estrategista,ex=es&&es.brecha?rolarDado(`${es.dados}d8`):null,dano=Math.max(0,r.soma+a.mais+(ex?ex.soma:0));
  abrir(a.nome,`<div class="rola"><div class="dados">${dado(6,x)}${dado(6,y)}</div><div class="dados menor">${r.html}${ex?ex.html:''}</div><div class="depois"><div class="dupla"><p><span class="total">${tot}</span>Acerto</p><p><span class="total">${dano}</span>Dano</p></div><p style="text-align:center">Acerto: ${x+y} dos dados, ${sinal(a.acerto)} de bônus${seis?', +2 do acerto crítico':falha?', −2 da falha crítica':''}<br>Dano: ${n}d${l}${meio||''} (${r.v.join(' + ')}${meio?', metade':''})${a.mais?`, ${sinal(a.mais)} de bônus`:''}${ex?`, +${ex.soma} do Estrategista (${es.dados}d8)`:''}</p>${crit?'<p class="grita">Dano crítico!</p>':falha?'<p class="grita">Falha crítica!</p>':''}${a.avisos.map(z=>`<p class="erro" style="text-align:center">${z}</p>`).join('')}${ganhoDoAtaque(crit)}</div><p style="text-align:center;margin-top:16px"><button class="bt sim" data-a="atacar" data-i="${i}">Atacar de novo</button></p></div>`,1);girar();
  // O saque gasto em dano vale para um ataque só.
  if(f.rec.dano){f.rec.dano=0;desenhar();salvar()}
}
function dadoLivre(l){
  const r=rolarDado(`${E.qtd}d${l}`);
  abrir(`${E.qtd}d${l}`,`<div class="rola"><div class="dados ${E.qtd>2?'menor':''}">${r.html}</div><div class="depois"><p class="total">${r.soma}</p>${E.qtd>1?`<p style="text-align:center">${r.v.join(' + ')}</p>`:''}</div><p style="text-align:center;margin-top:16px"><button class="bt sim" data-a="dadoLivre" data-i="${l}">Rolar de novo</button></p></div>`,1);girar();
}
function resistir(){
  const x=d6(6),y=d6(6),crit=x+y===12,falha=x+y===2,b=bonus('fortitude'),tot=x+y+b+(crit?2:falha?-2:0),ok=tot>=15;
  if(ok){f.pvAgora=1;f.morte=0;if(!f.cond.includes('caido'))f.cond.push('caido')}else{f.morte=Math.min(c.turnos,f.morte+1);E.sumiu=c.turnos-f.morte}
  const resta=c.turnos-f.morte;
  abrir('Fortitude, DT 15',`<div class="rola"><div class="dados">${dado(6,x)}${dado(6,y)}</div><div class="depois"><p class="total">${tot}</p><p class="grita">${ok?'Ele aguentou!':resta?'Ainda não foi.':'Seu rato morreu.'}</p><p style="text-align:center">${x+y} dos dados, ${sinal(b)} de Fortitude${crit?', +2 do acerto crítico':falha?', −2 da falha crítica':''}.<br>${ok?'Ele volta com 1 de vida, caído.':resta===1?'Resta 1 turno.':resta?`Restam ${resta} turnos.`:'Os turnos acabaram.'}</p></div><p style="text-align:center;margin-top:16px"><button class="bt sim" data-a="fechar">${ok?'Ufa':'Fechar'}</button></p></div>`,1);girar();salvar();
  // A ficha atrás só muda quando a janela fecha, para a pessoa ver o queijinho sumir.
  jan.addEventListener('close',desenhar,{once:true});
}
const gastar=n=>{if(agora('pf')<n)return false;f.pfAgora=agora('pf')-n;desenhar();salvar();return true};
const semFoco=(t,n)=>abrir(t,`<div class="rola"><p class="grita">Foco insuficiente</p><p style="text-align:center">Custa ${n} PF e você tem ${agora('pf')}. Nada foi gasto nem rolado.</p><p style="text-align:center;margin-top:16px"><button class="bt sim" data-a="fechar">Entendi</button></p></div>`,1);
// O resultado fica na tela, e a pessoa liga ou desliga vantagens sem rolar de novo.
let rol=null;
function rolar(id,novo=true){
  const p=achar(PERICIAS,id),n=c.niveis[id]||0,a=achar(ATRIBUTOS,p.atr); if(novo||!rol||rol.id!==id) rol={id,x:d6(6),y:d6(6),liga:[],m:0};
  const {x,y}=rol,falha=x===1&&y===1,crit=x+y===12,ef=c.efeitos.por[id],fixos=ef.filter(z=>!z.quando),sit=ef.filter(z=>z.quando);
  const tot=x+y+bonus(id)+(crit?2:falha?-2:0)+rol.m+sit.reduce((s,z,i)=>s+(rol.liga.includes(i)?z.v:0),0);
  abrir(p.nome,`<div class="rola"><div class="dados ${novo?'':'parado'}">${dado(6,x)}${dado(6,y)}</div><div class="depois"><p class="total">${tot}</p><p style="text-align:center">${x+y} dos dados, ${sinal(c.atr[p.atr])} ${a.nome}, ${sinal(n)} da perícia${crit?', +2 do acerto crítico':falha?', −2 da falha crítica':''}</p>${crit?'<p class="grita">Acerto crítico!</p>':falha?'<p class="grita">Falha crítica!</p>':''}</div>
  ${fixos.length?`<div class="efs">${fixos.map(linhaEfeito).join('')}</div>`:''}
  <div class="partes liga">${sit.map((z,i)=>`<button id="lg-${i}" data-a="ligar" data-i="${i}" aria-pressed="${rol.liga.includes(i)}">${nomeEfeito(z.v)}: ${e(z.de)}, ${z.quando}</button>`).join('')}<button id="lg-v" data-a="dar" data-i="2" aria-pressed="${rol.m===2}">Vantagem +2</button><button id="lg-d" data-a="dar" data-i="-2" aria-pressed="${rol.m===-2}">Desvantagem −2</button></div>
  <p style="text-align:center;margin-top:16px"><button class="bt sim" data-a="rolar" data-v="${id}">Rolar de novo</button></p></div>`,1);if(novo)girar();
}
let mag=null;
const CUSTO_COMP={barata:-1,forte:1,longa:1,rapida:2,oculta:2};
// O foco sai sozinho na hora de rolar. Sem foco suficiente, nem rola.
function conjurar(id,novo=true){
  const {m,s}=c.magia.sabe.find(x=>x.m.id===id),k=c.magia.conj[s.per],base=CUSTO_MAGIA[m.n],dt=dtMagia(m,c.magia);
  if(novo){
    const usa=c.magia.complementos.filter(x=>E.comp.includes(x.id)),custo=Math.max(1,base+usa.reduce((t,x)=>t+CUSTO_COMP[x.id],0));
    const vida=!!(c.rec.sangue&&E.pagaVida&&s.per==='magico');
    if(vida&&agora('pv')<custo) return abrir(m.nome,`<div class="rola"><p class="grita">Vida insuficiente</p><p style="text-align:center">Custa ${custo} de vida e você tem ${agora('pv')}. Nada foi gasto nem rolado.</p><p style="text-align:center;margin-top:16px"><button class="bt sim" data-a="fechar">Entendi</button></p></div>`,1);
    if(!vida&&agora('pf')<custo) return semFoco(m.nome,custo);
    const x=d6(6),y=d6(6),tot=x+y+bonus(s.per)+(x+y===12?2:x+y===2?-2:0),livre=tot>=dt+5&&c.habs.some(h=>h.id==='magia_canal');
    mag={id,x,y,tot,usa,gasto:livre?0:custo,livre,vida,dano:null};E.comp=[];if(mag.gasto&&vida){sangrar(mag.gasto);desenhar();salvar()}else if(mag.gasto)gastar(mag.gasto);else desenhar();
  }
  const {x,y,tot,usa}=mag,crit=x+y===12,falha=x+y===2,ok=tot>=dt,forte=usa.some(z=>z.id==='forte'),dd=dadoMagia(m,c.atr),dadoTxt=dd&&juntar1(dd+(forte&&c.atr.esp?'+'+c.atr.esp:''));
  abrir(m.nome,`<div class="rola"><div class="dados ${novo?'':'parado'}">${dado(6,x)}${dado(6,y)}</div><div class="${novo?'depois':''}"><p class="total">${tot}</p><p class="grita">${ok?'A magia saiu!':'A magia falhou.'}</p><p class="gasto">${mag.livre?'Canalização Eficiente: não gastou foco.':mag.gasto?mag.vida?`Gastou ${mag.gasto} de vida. Restam ${agora('pv')}.`:`Gastou ${mag.gasto} PF. Restam ${agora('pf')}.`:mag.vida?'A vida voltou para você.':'O foco voltou para você.'}</p><p style="text-align:center">Dificuldade ${dt}. ${x+y} dos dados, ${sinal(bonus(s.per))} de ${k.nome}${crit?', +2 do acerto crítico':falha?', −2 da falha crítica':''}.${usa.length?`<br>Com ${usa.map(z=>z.nome).join(' e ')}.`:''}</p></div>
  <div class="hab">${m.efeito}${m.res?`<br><b>Resistência ${c.magia.natural?9+base:k.resist}:</b> ${m.res}`:''}</div>${mag.dano?`<div class="dados menor ${mag.danoNovo?'':'parado'}">${mag.dano.html}</div><p class="depois" style="text-align:center">${dadoTxt}${mag.vida?` + 1d${c.rec.sangue.dado} do sangue`:''}: <b class="medio">${mag.dano.soma}</b></p>`:''}
  <div class="acoes" style="justify-content:center;margin-top:14px">${dadoTxt?`<button class="bt sim" id="mg-dd" data-a="dadoMagia" data-v="${id}" data-t="${dadoTxt}">Rolar ${dadoTxt}${mag.vida?` + 1d${c.rec.sangue.dado}`:''}</button>`:''}<button class="bt" id="mg-de" data-a="conjurar" data-v="${id}">Conjurar de novo, ${base} ${c.rec.sangue&&E.pagaVida&&s.per==='magico'?'de vida':'PF'}</button>${mag.gasto?'<button class="lk" id="mg-vo" data-a="devolver">Devolver o custo</button>':''}</div></div>`,1);
  if(novo||mag.danoNovo){mag.danoNovo=false;girar()}
}
const codificar=x=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(x))));
const abrirCodigo=t=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/\s/g,'')),q=>q.charCodeAt(0))));

/* ---- toques e digitação ---- */
const A={
  aba(v){const n=$('#u-email').value;E.aba=v;desenhar();$('#u-email').value=n},
  verSenha(v){const t=$('#'+v),b=t.nextElementSibling,ver=t.type==='password';t.type=ver?'text':'password';b.textContent=ver?'Esconder':'Mostrar';b.setAttribute('aria-pressed',ver)},
  perfil(){E.voltaPerfil={tela:E.tela,id:E.id,y:scrollY};gravar();E.tela='perfil';desenhar();scrollTo(0,0);$('#pf-titulo').focus({preventScroll:true})},
  avatar(){E.vis='raca';ir('avatar');salvar();$('#ap-titulo').focus({preventScroll:true})},
  prontoAvatar(){gravar();Contas.usarFicha(false);E.vis='cabelo';ir('perfil');$('#pf-rato').focus({preventScroll:true})},
  meuAvatar(){Contas.usarFicha(false);desenhar();$('#pf-rato').focus({preventScroll:true})},
  trocaAvatar(){
    const q=fichaDoPerfil();
    abrir('Qual rato vai no perfil?',`<div class="visuais quais">${fichas.map(x=>`<button class="vis" data-a="fichaAvatar" data-v="${x.id}" aria-pressed="${x===q}">${desenhoVivo(x)}<span>${e(x.nome)||'Rato sem nome'}</span></button>`).join('')}</div>`,true);
  },
  fichaAvatar(v){if(jan.open)jan.close();Contas.usarFicha(v);desenhar();$('#pf-rato').focus({preventScroll:true})},
  fecharPerfil(){const v=E.voltaPerfil||{};if(v.tela==='livro'){E.tela='livro';desenhar()}else ir(v.tela==='ficha'?'ficha':'ninho',v.id);if(v.y)scrollTo(0,v.y)},
  async sair(){gravar();f=null;E.tela='entrada';const p=Contas.sair();fichas=[];E.aba='entrar';await p;ir('entrada')},
  recarregar(){location.reload()},
  async esqueci(){const er=$('#erro'),b=$('#u-esqueci');b.disabled=true;er.textContent='';try{await Contas.recuperar($('#u-email').value);avisar('Se houver uma conta com esse e-mail, o link para trocar a senha chega em alguns minutos. Olhe também o spam.',9000)}catch(x){er.textContent=x.message}b.disabled=false},
  async confirmar(){const b=$('#pf-conf');b.disabled=true;try{const ok=await Contas.confirmarEmail();desenhar();avisar(ok?'E-mail confirmado!':'Mandamos outro link. Olhe também o spam.',6000)}catch(x){avisar(x.message);b.disabled=false}},
  trazerAntigas(){
    const l=antigas(),tem=new Set(fichas.map(x=>x.id));l.forEach(x=>{const n=limpar(x);if(tem.has(n.id))n.id=limpar({}).id;tem.add(n.id);fichas.push(n)});
    const r=ratoAntigo();if(r&&!Contas.perfil().rato)Contas.guardarRato(r);
    gravar();try{localStorage.setItem('er.trazidas','1')}catch{}desenhar();avisar(l.length===1?'Rato guardado na sua conta.':l.length+' ratos guardados na sua conta.');
  },
  naoTrazer(){try{localStorage.setItem('er.trazidas','1')}catch{}desenhar()},
  ninho(){ir('ninho')},
  livro(){E.volta={tela:E.tela,id:E.id,y:scrollY};gravar();E.tela='livro';E.busca='';desenhar();scrollTo(0,0);$('#lv-titulo').focus({preventScroll:true})},
  fecharLivro(){const v=E.volta||{};ir(!Contas.atual()?'entrada':['ficha','perfil','avatar'].includes(v.tela)?v.tela:'ninho',v.id);if(v.y)scrollTo(0,v.y)},
  capitulo(v){E.cap=v;E.busca='';desenhar();const n=$('#folha');if(n.getBoundingClientRect().top<0)n.scrollIntoView();$('#lv-titulo').focus({preventScroll:true})},
  abrir(v){E.modo=calcular(fichas.find(x=>x.id===v)).falta.length?'rato':'jogar';ir('ficha',v)},
  novo(){const n=limpar({});fichas.push(n);E.modo='rato';ir('ficha',n.id)},
  modo(v){E.modo=v;desenhar();const n=$('.modos');if(n&&n.getBoundingClientRect().top<0)n.scrollIntoView()},
  escolher(v,i){escolher(v,i)}, pegar, rolar:v=>rolar(v), conjurar:v=>conjurar(v),
  ligar(v,i){rol.liga=rol.liga.includes(i)?rol.liga.filter(x=>x!==i):[...rol.liga,i];rolar(rol.id,false);$('#lg-'+i).focus()},
  dar(v,i){rol.m=rol.m===i?0:i;rolar(rol.id,false);$(i>0?'#lg-v':'#lg-d').focus()},
  devolver(){if(mag.vida){const r=f.rec;r.sangue=Math.max(0,(r.sangue||0)-mag.gasto);r.dor=Math.max(0,(r.dor||0)-mag.gasto);f.pvAgora=Math.min(c.pv,agora('pv')+mag.gasto);f.morte=0}else f.pfAgora=agora('pf')+mag.gasto;mag.gasto=0;desenhar();salvar();conjurar(mag.id,false)},
  dadoMagia(v){mag.dano=rolarDado($('#mg-dd').dataset.t);if(mag.vida){const x=rolarDado('1d'+c.rec.sangue.dado);mag.dano.html+=x.html;mag.dano.soma+=x.soma}mag.danoNovo=true;conjurar(v,false);const r=jan.querySelector('.rola');r.scrollTop=r.scrollHeight},
  usarComp(v){E.comp=E.comp.includes(v)?E.comp.filter(x=>x!==v):[...E.comp,v];desenhar()},
  qtdDado(v,i){E.qtd=i;desenhar()}, dadoLivre:(v,i)=>dadoLivre(i), resistir,
  turnoMorte(v,i){f.morte=Math.max(0,Math.min(c.turnos,f.morte+i));if(i>0)E.sumiu=c.turnos-f.morte;desenhar();salvar()},
  reviver(){f.pvAgora=1;f.morte=0;desenhar();salvar()},
  dnBase(v){f.dnBase=v;desenhar();salvar()}, dnExtra(v,i){f.dnExtra=Math.max(-20,Math.min(20,f.dnExtra+i));desenhar();salvar()},
  defesa(v){f.def=f.def.includes(v)?f.def.filter(x=>x!==v):[...f.def,v];desenhar();salvar()},
  postura(v){const a=c.posturas.ativas.map(p=>p.id);f.postura=a.includes(v)?a.filter(x=>x!==v):[...a,v].slice(-c.posturas.max);desenhar();salvar()},
  verPeste(v,i){E.modo='pestes';desenhar();$('#pe-'+i).scrollIntoView({block:'center'})},
  maisPeste, novaPeste(v){if(f.pestes.length>=40)return avisar('A ficha não aguenta mais pestes.');f.pestes.push({tipo:v,nome:'',nota:'',mov:null,util:null,pvAgora:null,max:null,dn:null,rd:null,fiel:false,tam:'pequeno',elem:null});const i=f.pestes.length-1;if(mestreFeral(c)&&achar(PESTES,v).tipo==='Ajudante'&&!f.pestes.some(p=>p.fiel))f.pestes[i].fiel=true;desenhar();salvar();if(v==='propria')ajustarPeste(i);else{jan.close();$('#pe-'+i).scrollIntoView({block:'center'})}},
  ajustarPeste:(v,i)=>ajustarPeste(i), comandar,
  vidaPeste(v,i){const k=calcularPeste(f.pestes[i],c);f.pestes[i].pvAgora=Math.max(0,Math.min(k.pv,k.agora+ +v));desenhar();salvar()},
  mudaPeste(v,i){const p=f.pestes[i],[k,x]=v.split(':');if(k==='fiel')p.fiel=!p.fiel;else p[k]=k==='elem'&&p.elem===x?null:x;desenhar();salvar();ajustarPeste(i)},
  soltarPeste(v,i){f.pestes.splice(i,1);jan.close();desenhar();salvar();avisar('Peste tirada da ficha.')},
  frustrar(){f.cond.push('frustrado');desenhar();salvar();avisar('Frustrado marcado nas condições.')},
  grimorio(v,i){if(v)E.gr.esc=v;else E.gr.n=i;desenhar()}, filtroMagia(v,i){if(v)E.pk.esc=v;else E.pk.n=i;escolherMagia()}, cond(v){f.cond=f.cond.includes(v)?f.cond.filter(x=>x!==v):[...f.cond,v];E.mudou=true;desenhar();E.mudou=false;salvar()},
  complemento(v){f.complementos=f.complementos.includes(v)?f.complementos.filter(x=>x!==v):[...f.complementos,v];desenhar();salvar()},
  parte(v){E.cor=v;desenhar()}, fechar(){jan.close()},
  ponto(v,i){f.pontos[v]+=i;desenhar();salvar()},
  rec(v){const i=v.indexOf(':');REC[i<0?v:v.slice(0,i)](i<0?'':v.slice(i+1));desenhar();salvar()},
  ganhou(v){REC[v]();desenhar();salvar();const g=jan.querySelector(`[data-v=${v}]`);if(g)g.outerHTML='<b class="grita">Somado na barra!</b>'},
  temp(v,i){f.rec.temp=Math.max(0,Math.min(999,(f.rec.temp||0)+i));desenhar();salvar()},
  conta(q,i){const antes=agora(q);if(q==='pv'&&i<0&&f.rec.temp){f.rec.temp--;desenhar();return salvar()}
    const teto=q==='pv'&&c.rec.sangue?Math.max(antes,c.pv-c.rec.sangue.n):c[q];if(i>0&&antes>=teto&&teto<c[q])return avisar('O resto da vida está preso no Sangue. Só volta com descanso.');
    f[q+'Agora']=Math.max(0,Math.min(teto,antes+i));if(q==='pv'&&(antes===0)!==(f.pvAgora===0)){f.morte=0;E.sumiu=f.pvAgora?null:'todos'}desenhar();salvar()},
  // Descansar também encerra a cena.
  encher(){f.pvAgora=f.pfAgora=null;f.morte=0;if(c.rec.furia)mudaFuria(-99);f.rec=limparRec({saque:f.rec.saque,plano:f.rec.plano});desenhar();salvar()},
  abaVis(v){E.vis=v;desenhar()},
  visual(v){const k=E.vis,at=visualDe(f);if(k==='raca'||k==='classe')f[k]=v||null;else if(k==='itens'||k==='barba')f.visual.itens=at.itens.includes(v)?at.itens.filter(x=>x!==v):[...at.itens,v];else f.visual[k]=v||null;desenhar();salvar()},
  cor(v){const [k,x]=v.split(':');if(k.startsWith('c.'))f.visual.cores={...f.visual.cores,[k.slice(2)]:x};else f.visual[k]=x||null;desenhar();salvar()},
  visualPadrao(){f.visual={};desenhar();salvar()},
  nivel(v,i){f.nivel=i;desenhar();salvar()},
  sobeAtr(v,i){f.sobeAtr[i]=v;desenhar();salvar()},
  subirUma(v,i){const d=c.degraus.find(x=>x.n===i);f.sobe[i]=d.sobe.includes(v)?d.sobe.filter(x=>x!==v):[...d.sobe,v];desenhar();salvar();subir(i)},
  tampas(v,i){if(c.bolsa+i<0&&i<0)return avisar(`Você só tem ${Math.max(0,c.bolsa)} T$.`);f.ajuste=Math.max(-9999,Math.min(9999,f.ajuste+i));desenhar();salvar()},
  tampasDe(v,i){const n=Math.min(9999,Math.floor(+$('#ta-n').value)||0);if(n<1){$('#ta-n').focus();return avisar('Escreva quantas tampinhas.')}if(i<0&&n>c.bolsa)return avisar(`Você só tem ${Math.max(0,c.bolsa)} T$.`);A.tampas('',i*n);avisar(`${i>0?'Ganhou':'Gastou'} ${n} T$. Agora você tem ${c.bolsa}.`)},
  loja, atacar:(v,i)=>atacar(i), melhorar:(v,i)=>oficina(i,v),
  porMel:(v,i)=>porMelhoria(v,i,true), ganharMel:(v,i)=>porMelhoria(v,i,false),
  tirarMel(v,i){const m=f.mochila[i];m.mel=m.mel.filter(x=>x.id!==v);desenhar();salvar();oficina(i)},
  pegarItem(v,pago){const it=achar(ITENS,v);if(f.mochila.length>=200)return avisar('A mochila não aguenta mais nada.');
    f.mochila.push({id:v,pago:!!pago,mel:[],uso:!!it.vaga&&!c.mochila.some(x=>x.uso&&x.it.vaga===it.vaga)});desenhar();salvar();loja()},
  usar(v,i){const m=f.mochila[i],it=achar(ITENS,m.id);const liga=!m.uso;if(liga&&it.vaga)f.mochila.forEach(x=>{if(achar(ITENS,x.id).vaga===it.vaga)x.uso=false});m.uso=liga;desenhar();salvar()},
  largar(v,i){f.mochila.splice(i,1);desenhar();salvar()},
  apagar(v){const x=fichas.find(y=>y.id===v);abrir('Apagar rato',`<div class="rola"><p>Apagar <b>${e(x.nome)||'este rato'}</b>? A ficha some ${Contas.nuvem?'da sua conta, em todos os aparelhos,':'deste aparelho'} e não dá para desfazer.</p><div class="acoes" style="margin-top:18px"><button class="bt nao" data-a="apagarMesmo" data-v="${v}">Apagar</button><button class="bt" data-a="fechar">Ficar com ele</button></div></div>`,1)},
  apagarMesmo(v){fichas=fichas.filter(x=>x.id!==v);gravar();jan.close();desenhar()},
  codigo(v){abrir(Contas.nuvem?'Mandar uma cópia':'Levar para outro aparelho',`<div class="rola"><p>${Contas.nuvem?'Mande este código para alguém. A pessoa usa "Trazer rato por código" na toca dela e recebe uma cópia. Nos seus aparelhos você não precisa disso: é só entrar na conta.':'Copie este código e, no outro aparelho, use "Trazer rato de outro aparelho". Ele leva uma cópia: o que você mudar depois não passa sozinho.'}</p><label class="campo" style="margin-top:12px"><span>Código da ficha</span><textarea id="cod" readonly style="font:14px/1.4 monospace">${codificar(fichas.find(x=>x.id===v))}</textarea></label><button class="bt sim" data-a="copiar">Copiar código</button></div>`,1)},
  async copiar(){const t=$('#cod');t.select();try{await navigator.clipboard.writeText(t.value);avisar('Código copiado.');jan.close()}catch{avisar('Não deu para copiar sozinho. O código está selecionado, copie por ele.')}},
  trazer(){abrir('Trazer um rato',`<div class="rola"><label class="campo"><span>Cole o código da ficha</span><textarea id="cod" style="font:14px/1.4 monospace"></textarea></label><p class="erro" id="erroCod" role="alert"></p><button class="bt sim" data-a="colar">Trazer para a toca</button></div>`,1)},
  colar(){try{const x=abrirCodigo($('#cod').value);if(!x||typeof x!=='object'||!x.pontos)throw 0;const n=limpar({...x,id:null});fichas.push(n);gravar();jan.close();desenhar();avisar('Rato na toca.')}catch{$('#erroCod').textContent='Esse código não abriu. Confira se copiou inteiro.'}}
};
document.addEventListener('click',ev=>{
  if(ev.target===jan){jan.close();return}
  const b=ev.target.closest('[data-a]');if(b&&!b.disabled)A[b.dataset.a](b.dataset.v,+b.dataset.i);
});
function filtrar(texto){const q=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),b=q(texto);jan.querySelectorAll('.ops>.op').forEach(o=>o.hidden=!q(o.textContent).includes(b));jan.querySelectorAll('.ops>h3').forEach(h=>{let n=h.nextElementSibling,ha=false;while(n&&n.tagName!=='H3'){ha=ha||!n.hidden;n=n.nextElementSibling}h.hidden=!ha});}
document.addEventListener('input',ev=>{
  const t=ev.target;
  if(t.id==='procura') return filtrar(t.value);
  if(t.dataset.forte) return conferirSenha(t);
  if((t.id==='u-nome'||t.id==='u-email')&&E.aba==='criar') return conferirSenha($('#u-senha'));
  if(t.id==='lv-busca'){E.busca=t.value;$('#folha').innerHTML=paginaLivro();return}
  if(t.id==='lv-cap') return A.capitulo(t.value);
  if(!f) return;
  if(t.dataset.t){f[t.dataset.t]=t.value;salvar();if(t.dataset.t==='nome'){c=calcular(f);$('#lado').innerHTML=lado();$('#barrinha').innerHTML=barrinha()}}
  if(t.dataset.k){f.mochila[+t.dataset.k].per=t.value||null;desenhar();salvar()}
  if(t.dataset.p){const p=f.pestes[+t.dataset.i],k=t.dataset.p;if(['max','dn','rd'].includes(k)){if(t.value==='')return;p[k]=Math.max(k==='max'?1:0,Math.min(999,Math.floor(+t.value)||0))}else p[k]=t.value;desenhar();salvar()}
  if(t.dataset.g){f.genero=t.value||null;desenhar();salvar()}
});
document.addEventListener('submit',async ev=>{
  ev.preventDefault();const fo=ev.target,b=fo.querySelector('.bt'),er=fo.querySelector('.erro'),val=id=>$('#'+id).value;
  if(['fNome','fEmail','fSenha'].includes(fo.id)){
    b.disabled=true;er.textContent='';
    try{
      if(fo.id==='fNome') await Contas.mudarNome(val('pf-nome')); else if(fo.id==='fEmail') await Contas.mudarEmail(val('pf-email'),val('pf-senha1')); else await Contas.mudarSenha(val('pf-antiga'),val('pf-nova'));
      if(E.tela==='perfil')desenhar();avisar({fNome:'Nome salvo.',fEmail:Contas.nuvem?'Mandamos um link para o e-mail novo. A troca vale depois que você abrir o link.':'E-mail salvo. Ele também serve para entrar.',fSenha:'Senha trocada.'}[fo.id],fo.id==='fEmail'?8000:3500);
    }catch(x){er.textContent=x.message;b.disabled=false}
    return;
  }
  if(fo.id!=='fEntrada')return;
  b.disabled=true;
  try{if(E.aba==='criar')await Contas.criar(val('u-nome'),val('u-email'),val('u-senha'));else await Contas.entrar(val('u-email'),val('u-senha'));fichas=Contas.fichas().map(limpar);ir('ninho');if(!Contas.persiste())avisar('Este navegador não deixa guardar dados. Copie o código da ficha antes de fechar.')}
  catch(x){$('#erro').textContent=x.message;b.disabled=false}
});
function comecar(d){
  E.aba=Contas.temConta()?'entrar':'criar';
  if(d&&d.tela==='livro'){E.tela='livro';E.cap=d.cap||'comeco';E.volta=d.volta||null;if(Contas.atual())fichas=Contas.fichas().map(limpar);desenhar();if(d.y)scrollTo(0,d.y);return}
  if(Contas.atual()){fichas=Contas.fichas().map(limpar);E.modo=d&&ABAS.some(x=>x[0]===d.modo)?d.modo:'rato';if(d&&['perfil','avatar'].includes(d.tela)){E.voltaPerfil=d.voltaPerfil||null;E.volta=d.volta||null;if(d.tela==='avatar')E.vis='raca';ir(d.tela)}else ir(d&&d.tela==='ficha'?'ficha':'ninho',d&&d.id);if(d&&d.y)scrollTo(0,d.y)}
  else desenhar();
}
// Outra tela ou outro aparelho mudou a conta: mostra o que chegou sem tirar a pessoa de onde está.
function chegou(saiu){
  if(saiu===true||!Contas.atual()){f=null;fichas=[];E.aba='entrar';if(E.tela!=='livro')E.tela='entrada';return desenhar()}
  const mexendo=relogio&&E.tela==='ficha'?f:null;fichas=Contas.fichas().map(limpar);
  // Quem está mudando a ficha neste instante não perde o que acabou de fazer.
  if(mexendo){const i=fichas.findIndex(x=>x.id===mexendo.id);if(i>=0)fichas[i]=mexendo}
  if(E.tela==='ficha'){f=fichas.find(x=>x.id===E.id)||null;if(!f){if(jan.open)jan.close();ir('ninho');return avisar('Essa ficha foi apagada em outro aparelho.')}}
  if(['ficha','ninho'].includes(E.tela))desenhar();
}
async function ligar(d){
  if(window.NUVEM){
    E.tela='espera';desenhar();
    try{
      if(!window.Fogo)await new Promise((ok,nao)=>{const s=document.createElement('script');s.src='firebase.js';s.onload=ok;s.onerror=()=>nao(Error('Não consegui carregar uma parte do site. Confira a internet.'));document.head.append(s)});
      Contas=NaNuvem(window.NUVEM);await Contas.iniciar(limpar,chegou);
    }catch(x){E.falha=x.message;return desenhar()}
    addEventListener('offline',()=>Contas.atual()&&avisar('Sem internet. O que você mudar fica guardado aqui e sobe depois.',6000));
    addEventListener('online',()=>Contas.atual()&&avisar('A internet voltou. Salvando na sua conta.'));
    E.tela='';
  }
  comecar(d);
}
const h=window.claude&&window.claude.hot;
if(h&&h.snapshot) h.snapshot(()=>{gravar();return {tela:E.tela,id:E.id,modo:E.modo,cap:E.cap,volta:E.volta,voltaPerfil:E.voltaPerfil,y:scrollY}});
if(h&&h.ready) h.ready(ligar); else ligar(h&&h.data);
}
