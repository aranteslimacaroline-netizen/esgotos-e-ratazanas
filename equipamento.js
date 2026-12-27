// Armas, proteção e tralhas do capítulo 2. dado: dados de dano, mais: bônus fixo, atr: atributo somado ao dano.
// margem: quanto o crítico desce a partir do 6-6. mult: multiplicador do crítico.
const ITENS = [
  ...[
  ['agulha','Agulha (espada)','Uma mão','1d6',0,'for',0,2,1,1,4],
  ['anzol','Anzol (foice)','Uma mão','1d4',0,null,0,3,.5,2,5],
  ['caco','Caco afiado (adaga)','Leve','1d4',0,'for',1,2,.5,2,3,{leve:1,nota:'Pode usar Ligeireza para acertar.'}],
  ['agulhona','Agulha grande (espada longa)','Duas mãos','1d6',2,'for',0,2,1.5,1,6],
  ['espiral','Lâmina espiral (foice)','Duas mãos','1d4',0,'for',0,3,1,1,7],
  ['croche','Agulha de crochê (lança)','Duas mãos','1d6',0,'for',2,2,1.5,1,8],
  ['tesoura','Lâmina de tesouro (machado)','Pesada, duas mãos','1d8',0,'for',0,2,2,1,8,{pesada:1}],
  ['lapis','Lápis com apontador (martelo)','Pesada, duas mãos','1d10',0,'for',0,2,3,1,10,{pesada:1}],
  ['elastico','Elástico (chicote)','Especial','1d4',0,'lig',2,2,.5,2,10,{nota:'Ao acertar, teste Acrobacia para tentar amarrar o alvo.'}],
  ['soqueiras','Soqueiras','Especial','desarmado',2,'for',0,2,0,2,2,{nota:'Continua contando como ataque desarmado.'}],
  ['chips','Arco de chips','Distância média, duas mãos','1d6',0,null,0,2,.5,2,3,{longe:1}],
  ['antena','Arco de antena (arco longo)','Distância média, duas mãos','1d6',2,null,0,2,1,1,4,{longe:1}],
  ['ratoeira','Disparador de ratoeira (besta)','Tecnológica, distância média, duas mãos','1d4',2,null,2,3,1.5,2,8,{longe:1,tec:1,nota:'2 disparos. Pode usar Engenhoquice no lugar de Arremessar.'}],
  ['polvora','Disparador de pólvora (pistola)','Exótica, distância média, uma mão','1d6',2,null,1,2,.5,1,null,{longe:1,nota:'5 disparos. Proibida na maioria dos reinos: não dá para comprar.'}]
  ].map(([id,nome,tipo,dado,mais,atr,margem,mult,peso,esp,preco,x])=>({id,nome,tipo,dado,mais,atr,margem,mult,peso,esp,preco,grupo:x&&x.longe?'Armas a distância':'Armas corpo a corpo',arma:1,...(x||{})})),
  {id:'leve',nome:'Proteção leve',grupo:'Proteções',desc:'Trapos ou couro. +1 na DN.',dn:1,vaga:'armadura',peso:1,preco:3},
  {id:'media',nome:'Proteção média',grupo:'Proteções',desc:'Pedaços de plástico ou nozes. +2 na DN. Desvantagem em Esgueirar-se.',dn:2,vaga:'armadura',peso:1.5,preco:5},
  {id:'pesada',nome:'Proteção pesada',grupo:'Proteções',desc:'Pedaços de metal e latas. +2 na DN e RD 1. Desvantagem em Esgueirar-se, Acrobacia e Atletismo.',dn:2,rd:1,vaga:'armadura',peso:2,preco:10},
  {id:'escudinho',nome:'Escudo pequeno',grupo:'Proteções',desc:'+1 de RD ao bloquear. Ocupa uma mão.',vaga:'escudo',peso:.5,preco:10},
  {id:'escudao',nome:'Escudo grande',grupo:'Proteções',desc:'+1 na DN e +2 de RD ao bloquear. Ocupa uma mão. Desvantagem em Acrobacia.',dn:1,vaga:'escudo',peso:1,preco:20},
  ...[
  ['caixa','Caixa de fósforo vazia','Aumenta a carga em +2.',0,2],['luz','Fonte de luz','Serve para iluminar.',.1,2],['frasco','Frasco de vidro','Armazena líquidos.',.1,2],
  ['alcool','Álcool','Altamente inflamável. Deixa bêbado (Fortitude DT 10 + 2 por bebida).',.1,2],['baralho','Baralho de cartas','+1 de PF em interlúdio.',.1,2],['corda','Corda (elásticos)','Prender, escalar e fabricar.',.5,3],
  ['racao','Ração','Alimento para um rato.',.5,4],['socorro','Kit de socorro','Cura 1d6 de PV com Remediador (DT 12).',.5,4],['guiso','Guizo de peste','Atrai pestes domáveis.',.1,5],
  ['saco','Saco de dormir','Dormir em terreno precário conta como neutro.',.5,8],['kit','Kit de perícia','+1 em uma perícia, menos Arremessar e Pancadaria. Só pode ter um.',.5,8],['vestimenta','Vestimenta','+1 em uma perícia, menos Arremessar e Pancadaria. Só pode ter uma.',0,10],
  ['mistura','Recipiente de mistura portátil','Cria poções (Química) em interlúdios.',2,10],['funileira','Funileira portátil','Cria remédios (Botânica) em interlúdios.',2,10],['bancada','Bancada de criação portátil','Cria ferramentas (Forja) em interlúdios.',3,15]
  ].map(([id,nome,desc,peso,preco])=>({id,nome,desc,peso,preco,grupo:'Tralhas de aventura'})),
  ...[
  ['cfogo','Componentes de fogo','Permite usar magias de Fogo.',1,5],['cagua','Componentes de água','Permite usar magias de Água.',1,5],['cterra','Componentes de terra','Permite usar magias de Terra.',1,5],['celetrico','Componentes elétricos','Permite usar magias de Eletricidade.',1,5],
  ['instrumento','Instrumento','Permite usar magias Hipnóticas.',1,5],['simbolo','Símbolo religioso','Permite usar magias Divinas.',.5,5],['sucata','Sucata','Para gambiarras e forja.',.2,1],['cmistura','Componentes de mistura','Para fazer poções.',.2,1],['ervas','Ervas medicinais','Para fazer remédios.',.1,1]
  ].map(([id,nome,desc,peso,preco])=>({id,nome,desc,peso,preco,grupo:'Componentes'})),
  ...[
  ['pcura','Poção de Cura','Cura 1d10 + Manha de vida.',.1,5],['pfoco','Poção de Foco','Recupera 1d6 + Manha de foco.',.1,6],['patributo','Poção de Atributo','Aumenta 1 atributo por uma cena.',.1,15],['pexplosao','Poção de Explosão','2d6 de dano em uma área curta.',.1,8],['pveneno','Poção de Veneno','Envenena. O alvo resiste com Fortitude DT 12.',.1,5],
  ['catalisador','Catalisador','A DT de conjuração diminui em 1.',.5,20],['instabilizador','Instabilizador','DT de conjuração +1 e DT de resistência +1.',.5,20],['perg1','Pergaminho de nível 1','Aprende uma magia de nível 1.',.1,30],['perg2','Pergaminho de nível 2','Aprende uma magia de nível 2.',.1,60],['perg3','Pergaminho de nível 3','Aprende uma magia de nível 3.',.1,100]
  ].map(([id,nome,desc,peso,preco])=>({id,nome,desc,peso,preco,grupo:'Poções e itens mágicos'}))
];


// Melhorias. para: corpo, longe ou armadura. pode: restrição extra. Os outros campos entram no cálculo.
const MELHORIAS = [
  ['lixa','Afiada com lixa','corpo','+2 de dano.',1,10,{dano:2}],
  ['fita','Empunhadura de fita','corpo','+1 na rolagem de acerto.',1,10,{acerto:1}],
  ['chumbo','Balanceamento de chumbo','corpo','+1 na margem de ameaça.',1,15,{margem:1}],
  ['serrilhada','Lâmina serrilhada','corpo','Ao acertar, gaste 1 PF para causar sangramento.',2,20],
  ['pomo','Pomo pesado','corpo','Ao acertar, gaste 1 PF: o alvo testa Fortitude contra sua DT de Força.',2,20],
  ['guarda','Guarda de metal','corpo','+1 na DN enquanto você empunha a arma. Só armas de 2 mãos ou pesadas.',2,25,{dn:1,pode:i=>/Duas|Pesada/.test(i.tipo)}],
  ['haste','Haste de picolé','corpo','Aumenta o alcance para curto (3 metros). Só armas de 1 mão.',1,25,{pode:i=>/Uma mão|Leve/.test(i.tipo)}],
  ['caneleta','Canaleta de veneno','corpo','Permite pôr veneno na arma.',1,25],
  ['pena','Leve como pena','corpo','A arma é considerada leve. Só armas de 1 mão.',1,25,{leve:1,pode:i=>/Uma mão/.test(i.tipo)}],
  ['ponta','Ponta perfurante','corpo','Aumenta o multiplicador de crítico em +1, em armas com menos que 4x.',2,35,{mult:1}],
  ['mira','Mira de vidro','longe','+1 na rolagem de acerto.',1,15,{acerto:1}],
  ['mola','Mola ou elástico duplo','longe','+2 de dano.',1,15,{dano:2}],
  ['penas','Penas de pombo','longe','Aumenta o alcance para longo (13 metros).',2,20],
  ['agulhas','Pontas de agulha','longe','Ignora 1 de RD.',2,20],
  ['veloz','Veloz','longe','Soma sua Ligeireza no dano.',1,20,{danoAtr:'lig'}],
  ['carregador','Carregador de molas','longe','Gaste 1 PF para atacar como ação de movimento. Só armas tecnológicas.',2,30,{pode:i=>i.tec}],
  ['adorno','Adorno brilhante','armadura','Vantagem em Lábia para negociações.',1,45],
  ['forro','Forro de algodão','armadura','Tira a desvantagem em Esgueirar-se.',1,35],
  ['couro','Reforço de couro','armadura','+1 de RD.',1,35,{rd:1}],
  ['placas','Placas deslizantes','armadura','+1 de DN.',2,35,{dn:1}],
  ['juntas','Juntas articuladas','armadura','Vantagem ao usar Reflexos como resistência. Só armadura leve.',1,20,{pode:i=>i.id==='leve'}],
  ['isolamento','Isolamento','armadura','+1 de RD contra magia. Só armadura média ou pesada.',1,20,{pode:i=>i.id!=='leve'}]
].map(([id,nome,para,desc,esp,preco,x])=>({id,nome,para,desc,esp,preco,...(x||{})}));
{const e={leve:2,media:1,pesada:1};for(const i of ITENS) if(e[i.id]) i.esp=e[i.id]}
const melhoriasDe = i => MELHORIAS.filter(m=>m.para===(i.arma?(i.longe?'longe':'corpo'):i.vaga==='armadura'?'armadura':'')&&(!m.pode||m.pode(i)));
