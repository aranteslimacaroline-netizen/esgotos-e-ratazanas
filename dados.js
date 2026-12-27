// Regras de Esgotos & Ratazanas 1.0. Todo texto e número de regra mora aqui.
const ATRIBUTOS = [
  {id:'for', nome:'Força', cor:'#c3271b', dica:'Dano corpo a corpo e quanto você carrega.'},
  {id:'vig', nome:'Vigor', cor:'#6f8a26', dica:'Pontos de vida, venenos e doenças.'},
  {id:'lig', nome:'Ligeireza', cor:'#2f7f8c', dica:'Defesa natural e velocidade.'},
  {id:'esp', nome:'Esperteza', cor:'#d99a00', dica:'Quantas perícias extras você ganha.'},
  {id:'man', nome:'Manha', cor:'#8a4a78', dica:'Lábia, percepção, força de vontade e foco.'}
];

const RACAS = [
  {id:'camundongo', nome:'Camundongo', desc:'Sobrevive não pela força, mas pela capacidade de parecer inofensivo.', mod:{man:1,lig:1}, pv:6, pf:5},
  {id:'ratazana', nome:'Ratazana', desc:'Grande, forte e resistente, resolve problemas com os dentes e com o peso.', mod:{for:1,vig:1}, pv:8, pf:3},
  {id:'laboratorio', nome:'Rato de Laboratório', desc:'São mais inteligentes e compreendem melhor o mundo dos humanos.', mod:{esp:1,vig:1}, pv:5, pf:6},
  {id:'telhado', nome:'Rato de Telhado', desc:'Acrobatas naturais, acostumados a viver longe do chão.', mod:{lig:1,man:1}, pv:7, pf:4},
  {id:'esgoto', nome:'Rato de Esgoto', desc:'Nascidos na imundície, mas o ambiente cobra seu preço.', mod:{lig:1,vig:-1}, pv:6, pf:4, hab:['Imunidade a Veneno','Você é imune a todos os venenos e toxinas.']},
  {id:'bambu', nome:'Rato-de-Bambu', desc:'Vive em túneis de bambu, possui dentes enormes, mas é praticamente cego.', mod:{lig:1,esp:-1}, pv:7, pf:3, hab:['Dentes de Madeira','Ataques desarmados causam +2 de dano.']}
];

const PERICIAS = [
  ['atletismo','Atletismo','for','Movimentos que exigem força bruta: escalar, nadar contra a correnteza, se pendurar.'],
  ['pancadaria','Pancadaria','for','Lutar, empurrar ou imobilizar um oponente.'],
  ['fortitude','Fortitude','vig','Resistir a veneno, doença, exaustão, fome e sede, e prender a respiração.'],
  ['acrobacia','Acrobacia','lig','Equilíbrio e amortecer quedas.'],
  ['arremessar','Arremessar','lig','Pontaria com atiradeiras e com objetos jogados.'],
  ['cavalgar','Cavalgar','lig','Controlar montarias, como uma barata gigante ou um pombo amigável.'],
  ['esgueirar','Esgueirar-se','lig','Andar em silêncio, se esconder nas sombras, seguir alguém sem ser notado.'],
  ['iniciativa','Iniciativa','lig','Define quem age primeiro no combate.'],
  ['patinhas','Patinhas Leves','lig','Arrombar fechaduras, desarmar ratoeiras ou bater carteira.'],
  ['reflexos','Reflexos','lig','Desviar de armadilhas, explosões e desabamentos.'],
  ['magico','Conhecimento Mágico','esp','Entender o supersticioso, o místico e o inexplicável. Identifica magias arcanas.'],
  ['engenhoquice','Engenhoquice','esp','Entender, criar ou consertar gambiarras com Tralhas Humanas.'],
  ['investigar','Investigar','esp','Procurar pistas, comida escondida e passagens secretas.'],
  ['of_botanica','Ofício (Botânica)','esp','Analisar ervas e fabricar remédios.'],
  ['of_culinaria','Ofício (Culinária)','esp','Criar comidas durante interlúdios.'],
  ['of_forja','Ofício (Forja)','esp','Fabricar armas e armaduras com sucata.'],
  ['of_mecanica','Ofício (Mecânica)','esp','Analisar e desmontar engenhocas humanas.'],
  ['of_quimica','Ofício (Química)','esp','Fabricar poções e bombas caseiras.'],
  ['of_construcao','Ofício (Construção)','esp','Construir e manter bases.'],
  ['of_navegacao','Ofício (Navegação)','esp','Navegar em barcos.'],
  ['remediador','Remediador','esp','Primeiros socorros. Sem kit, você testa com desvantagem.'],
  ['sabedoria','Sabedoria da Colônia','esp','Política das colônias, rotas seguras, lendas e fraquezas de inimigos comuns.'],
  ['sobrevivencia','Sobrevivência','esp','Rastrear, achar abrigo e comida, se orientar fora dos canos.'],
  ['artes','Artes','man','Avaliar tralhas humanas, criar arte e entender a cultura das colônias.'],
  ['adestrar','Adestrar Pestes','man','Acalmar, influenciar ou comandar animais menores.'],
  ['faro','Faro','man','Notar perigos, farejar mentiras ou sentir queijo à distância.'],
  ['intimidar','Intimidar','man','Coagir com ameaças, rosnados ou postura.'],
  ['labia','Lábia','man','Convencer, negociar, enganar e mentir.'],
  ['religiao','Religião','man','Rituais, mitos e conexão com o divino. Identifica magias divinas.'],
  ['vontade','Vontade','man','Resistir ao medo, ao controle mental e à intimidação.']
].map(([id,nome,atr,desc])=>({id,nome,atr,desc}));

const ORIGENS = [
  ['agricultor','Agricultor de Cogumelos','Você entende da terra, do mofo e do que cresce no escuro.',['of_botanica','remediador'],'Dedo-Verde','Ao fabricar remédios usando Ofício (Botânica), você pode gastar 1 PF para fazer um remédio adicional.'],
  ['artista','Artista','Você é um artista e sabe performar em qualquer situação.',['artes','labia'],'Performático','Uma vez por cena, você pode substituir qualquer teste por Artes, caso esteja performando para alguém.'],
  ['amigo','Amigo das Pestes','Desde a infância você tem facilidade com as pestes. Hoje, uma pequena peste te segue por todos os lugares.',['cavalgar','adestrar'],'Mascote Fiel','Você começa o jogo com um ajudante à sua escolha. Caso ele morra, você fica frustrado até um descanso.'],
  ['batedor','Batedor do Cano','Você se esgueira pelos canos mais escuros e perigosos para mapear rotas e encontrar comida.',['faro','esgueirar'],'Sentinela','Você tem Vantagem em testes de Iniciativa de qualquer combate que comece com uma emboscada.'],
  ['cerebro','Cérebro','Sua mente está sempre 10 passos à frente, com planos mirabolantes para garantir a supremacia dos ratos.',['engenhoquice','sabedoria'],'Plano Mirabolante','Uma vez por sessão, gaste 1 Foco para bolar um plano. Você e até dois aliados ganham Vantagem no primeiro teste que fizerem como parte direta dele. Se o plano falhar, você fica frustrado até um interlúdio.'],
  ['ratatouille','Ratatouille','Você não come qualquer migalha, você cria. Uma boa refeição é a maior forma de arte.',['of_culinaria','faro'],'Mestre-Cuca','Ao fazer um alimento usando Ofício (Culinária), você pode gastar 1 PF para fazer um alimento adicional.'],
  ['curandeiro','Curandeiro','Você aprendeu com os mais velhos a estancar sangue e quais fungos podem curar.',['remediador','investigar'],'Primeiros Socorros','Ao realizar um teste de Remediador para estabilizar um aliado morrendo, você pode gastar 1 ponto de foco para curar 1d6 de vida dele.'],
  ['diplomata','Diplomata','Nem todo problema se resolve na mordida. Você sabe exatamente o que dizer para sair de uma enrascada.',['labia','intimidar'],'Eu Conheço um Cara','Uma vez por sessão, você pode declarar que "conhece um cara" em uma nova área, que pode lhe dever um pequeno favor.'],
  ['engnato','Engenhoqueiro Nato','Sua mente é feita para desmontar, entender e remontar as tralhas humanas em gambiarras úteis.',['engenhoquice','arremessar'],'Gambiarra','Quando você faz um teste de Engenhoquice para criar algo, pode gastar 1 Foco para declarar que "encontrou" os componentes ali por perto.'],
  ['estrangeiro','Estrangeiro','Você veio de outra terra além dos horizontes, carregando histórias e costumes únicos.',[],'Costumes Únicos','Uma vez por cena, você pode gastar 2 PF para substituir o atributo de um teste por qualquer outro, caso consiga justificar.',{livres:2}],
  ['experimento','Experimento','Você escapou de uma gaiola, mas as marcas ficaram. É mais resistente que os outros, mas também mais assombrado.',['fortitude','vontade'],'Pele de Teste','Escolha uma perícia em que você já seja treinado para ganhar +1 nela.',{reforco:1}],
  ['ferreiro','Ferreiro do Lixão','A maioria dos ratos encontra uma agulha. Você forja uma. Seu trabalho é funcional, brutal e só seu.',['of_forja','engenhoquice'],'Obra-Prima Pessoal','Você declara um item de equipamento como sua Obra-Prima. Ele ganha permanentemente 1 Espaço de Melhoria adicional. Se perder o item, gaste um interlúdio e 10 T$ para transferir esse status para um novo.'],
  ['estimacao','Rato de Estimação','Você fugiu ou foi abandonado, e agora está no mundo real. É mais fofinho e sabe ler.',['labia','fortitude'],'Eu Sei Ler!','Você é semialfabetizado e lê rótulos de comida, veneno e outras Tralhas Humanas. Se passar em um teste de Investigar DT 12, tem uma noção básica do que é.'],
  ['jerry','Jerry','Alguns ratos evitam o Gato. Você o provoca, foge, se esconde e faz o monstro parecer um idiota.',['labia','acrobacia'],'Fuga Estratégica','Você pode gastar 1 PF para ganhar uma ação de movimento extra no seu primeiro turno.'],
  ['ladrao','Ladrão de Migalhas','Você é o rato que entra na cozinha humana e sai com o prêmio sem que ninguém veja.',['esgueirar','patinhas'],'Mãos Leves','Uma vez por sessão, se falhar em Patinhas Leves para roubar algo, você pode escolher falhar sem ser detectado. O item não é roubado, mas ninguém percebe a tentativa.'],
  ['splinter','Mestre Splinter','Você é mestre de uma arte marcial, talvez aprendida em um livro velho ou com um rato sensei.',['pancadaria','sabedoria'],'Mestre Rato','Uma vez por cena, você pode gastar 1 Foco para dar um conselho sábio. Um aliado que o ouvir ganha +1 no próximo teste de acerto.'],
  ['nasalus','Nascido em Salus','Você nasceu, ou foi forçado a lutar, em Salus, o lendário Coliseu de Lixo.',['pancadaria','atletismo'],'Grito de Guerra','Uma vez por combate, gaste 1 Foco como ação livre para fazer um teste de Intimidar. Se for bem-sucedido, o alvo perde a próxima ação.'],
  ['naesgotus','Nascido de Esgotus','Você nasceu excluído do resto da sociedade. Seu corpo se adaptou às águas tóxicas e ao gás constante.',['esgueirar','reflexos'],'Adaptação','Escolha uma das Habilidades dos Esgotus. Você sofre a penalidade dela.',{mutacao:1}],
  ['pinky','Pinky','Você é… especial. Talvez não o mais esperto do ninho, mas tem entusiasmo sem limites e uma sorte absurda.',['acrobacia','fortitude'],'Narf!','Uma vez por cena, ao errar um teste de perícia, você pode escolher falhar. O Mestre deve lhe dar uma pista útil sobre o que não fazer, e os próximos testes ganham Vantagem.'],
  ['profeta','Profeta do Queijo','Você ouve os sussurros dos deuses. Alguns o chamam de louco, mas você vê coisas que os outros não veem.',['vontade','sabedoria'],'A Grande Ratazana Me Disse','Uma vez por sessão, faça ao Mestre uma única pergunta de "sim" ou "não" sobre a situação atual. Ele deve responder honestamente.'],
  ['roedor','Roedor de Livro','Você é um sabe-tudo que prefere conhecimento e lógica, e adora corrigir os outros.',['sabedoria','investigar'],'Na Verdade…','Uma vez por cena, quando um aliado falha em um teste de Esperteza, você pode gastar 1 Foco para ele rolar novamente, enquanto você o corrige de forma pedante.'],
  ['inverno','Sobrevivente do Inverno','Você sobreviveu ao inverno mais rigoroso e aprendeu a suportar o frio intenso.',['sobrevivencia','fortitude'],'Casca Grossa','Você ganha RD 2 para todo dano de gelo e fogo.'],
  ['stuart','Stuart','Você foi criado em uma caixa humana. É civilizado, entende os gigantes e aprendeu a montar em pássaros.',['cavalgar','adestrar'],'Membro da Família','Escolha até 3 aliados como sua família. Perto deles, você recebe +1 em todos os testes. Se um deles morrer, você perde 1d4 de foco e fica frustrado até um descanso.']
].map(([id,nome,desc,per,hab,habDesc,x])=>({id,nome,desc,per,hab:[hab,habDesc],...(x||{})}));

const MUTACOES = [
  ['braco','Braço Extra','for','Um terceiro braço funcional cresceu em seu torso. Você segura um objeto extra e pode realizar um ataque extra em uma única ação padrão.'],
  ['toque','Toque do Esgoto','for','Ao causar dano com um ataque desarmado, o alvo faz Fortitude DT 15. Se falhar, fica envenenado e sofre 1d4 de dano por turno.'],
  ['olhos','Olhos Brilhantes','lig','Você enxerga perfeitamente na escuridão total.'],
  ['gigantismo','Gigantismo','lig','Seus Pontos de Vida Máximos aumentam permanentemente pelo triplo do seu Vigor.'],
  ['metabolismo','Metabolismo Acelerado','vig','No início do seu turno, se tiver menos da metade dos PV e pelo menos 1, você recupera 2 PV, até chegar na metade da vida.'],
  ['acido','Sangue Ácido','vig','Quando um inimigo acertar você corpo a corpo, seu sangue espirra nele e ele sofre 1d4 de dano.'],
  ['colmeia','Mente Colmeia','esp','Você sente quando um aliado a distância média está ferido ou com uma condição. Uma vez por cena, transmite a ele uma emoção ou frase curta.'],
  ['cranio','Crânio de Vidro','esp','Gaste 1 PF para adicionar +2 em um teste de conjuração de um aliado a uma distância curta.'],
  ['feromonio','Feromônio de Alfa','man','Quando um aliado a distância curta precisar resistir com Vontade, você pode testar primeiro. Se passar, ele ganha +2.'],
  ['marcacao','Marcação Química','man','Marque objetos com seus fluidos. Por 24 horas você sabe onde estão e se alguém tocou neles. Até uma quantidade igual à sua Manha.']
].map(([id,nome,custo,desc])=>({id,nome,custo,desc}));

const DEUSES = {dorime:'Dorime',emirod:'emiroD',ratazana:'A Grande Ratazana'};

const CLASSES = [
  {id:'barbaro',nome:'Bárbaro',tipo:'Combatente',desc:'Um combatente selvagem que se recusa a morrer e usa sua Fúria para sobreviver a ferimentos mortais.',pv:8,pf:2,per:['pancadaria','fortitude','intimidar'],
   hab:['Fúria','Você começa toda cena com 0 de fúria. Ao acertar um crítico ou sofrer dano, ganha 1 de fúria, até o seu nível de Força. Cada ponto dá +1 de dano e +1 de RD. Com pelo menos 1 de fúria, você fica descontrolado.']},
  {id:'guerreiro',nome:'Guerreiro',tipo:'Combatente',desc:'O mestre do combate disciplinado, o rato que aprendeu a usar armas e a lutar com técnica.',pv:7,pf:3,per:['pancadaria','atletismo','fortitude','iniciativa'],
   hab:['Foco de Batalha','Você conhece 2 posturas de combate e pode alternar entre elas gastando 1 PF e uma reação.'],
   esc:{titulo:'Posturas',n:2,op:[['ofensiva','Postura Ofensiva','+2 no dano da arma.'],['defensiva','Postura Defensiva','+1 na DN.'],['arco','Postura de Arco','+1 no acerto. Requer Arremessar.','arremessar'],['imediata','Postura Imediata','+1 na iniciativa.']]}},
  {id:'lutador',nome:'Lutador',tipo:'Combatente',desc:'Não precisa de uma agulha rapieira: suas patas são armas mais precisas e mortais.',pv:6,pf:2,per:['pancadaria','acrobacia','iniciativa','reflexos'],
   hab:['Esgoto Marcial','Seu ataque desarmado causa 1d6, e você segue um caminho marcial.'],
   esc:{titulo:'Caminho marcial',n:1,op:[['forca','Caminho da Força Bruta','Uma vez por turno, ao acertar com Pancadaria, gaste 1 PF para adicionar 1 dado de dano.'],['chao','Caminho do Chão','Vantagem em Pancadaria para agarrar e imobilizar. Contra alvos caídos ou imobilizados, seu ataque desarmado causa +1d4.'],['agilidade','Caminho da Agilidade','Uma vez por combate, como ação livre, gaste 2 PF para ganhar uma ação padrão adicional.'],['calma','Caminho da Calma','Uma vez por combate, com uma ação padrão e 4 PF, entre em calmaria: cada acerto recupera 1 PF e 1d4 PV, ou use Descontrole para causar o dobro de dano e sair dela. Você também pode usar Ligeireza no lugar de Força com Pancadaria.']]}},
  {id:'paladino',nome:'Paladino',tipo:'Combatente',desc:'Um combatente divino, escolhido por um deus que lhe dá uma aura para proteger todos.',pv:7,pf:3,per:['pancadaria','religiao','fortitude'],
   hab:['Aura Divina','Ativar a aura gasta 2 de foco, mais 1 por turno para manter. Todos os aliados a distância média ganham o efeito.'],
   esc:{titulo:'Divindade',n:1,op:[['dorime',DEUSES.dorime,'Você e seus aliados recuperam 1d4 de vida, cada um no seu turno.'],['emirod',DEUSES.emirod,'Você e seus aliados causam +2 de dano extra.'],['ratazana',DEUSES.ratazana,'Você e seus aliados recebem +1 de acerto nos ataques.']]}},
  {id:'engenhoqueiro',nome:'Engenhoqueiro',tipo:'Especialista',desc:'O rato que entende a tecnologia humana como um sistema que ele pode explorar.',pv:4,pf:5,per:['engenhoquice','arremessar','of_mecanica','magico','sabedoria','faro','vontade'],
   hab:['Esquemas de Gambiarra','Você não lança magias arcanas, você as constrói. Conhece 3 esquemas (magias de nível 1) e, em interlúdios, gasta uma sucata e testa Engenhoquice para montar gambiarras de uso único que qualquer rato pode ativar.']},
  {id:'feral',nome:'Feral',tipo:'Especialista',desc:'Uma mistura de rato com monstro. Você entende as feras e elas entendem você.',pv:5,pf:4,per:['sabedoria','faro','sobrevivencia','adestrar','arremessar','reflexos'],
   hab:['Companheiro Fiel','Você doma um animal da tabela de ajudantes. Gastando 1 PF e uma reação, comanda a peste para atacar, defender ou rastrear, usando Adestrar Pestes.']},
  {id:'ladino',nome:'Ladino',tipo:'Especialista',desc:'Mestre em ataques furtivos, armadilhas e exploração.',pv:4,pf:4,per:['esgueirar','patinhas','acrobacia','faro','pancadaria','reflexos','labia'],
   hab:['Estrategista','Gaste 2 PF e uma ação completa para avaliar a cena. No combate, você pode prever ações do inimigo por 1 PF, e elas têm desvantagem. Na investigação, você ganha Vantagem em uma perícia até o fim da cena. No interlúdio, você faz um plano, e a próxima cena já começa com esses bônus dobrados. Ataques contra inimigos vulneráveis, ou quando você está furtivo, causam 1d8 extra. Em emboscadas, você sempre age primeiro, em um turno extra.']},
  {id:'pirata',nome:'Pirata',tipo:'Especialista',desc:'Um rato que domina os rios e oceanos que circulam todo o reino de Casus.',pv:4,pf:4,per:['sabedoria','faro','of_navegacao','atletismo','arremessar','pancadaria'],
   hab:['Capitão do Mar','Em uma construção de navegação, some sua Ligeireza na DN dela e ataque sem desvantagem. Cada acerto dá um saque, até o total da sua Manha. Gaste saques (até 2 por turno) para +2 de dano no próximo ataque ou desvantagem no próximo teste de um alvo.']},
  {id:'bardo',nome:'Bardo',tipo:'Arcanista',desc:'Não luta com força, mas usa sua voz para inspirar aliados ou zombar de inimigos.',pv:3,pf:6,per:['labia','reflexos','artes','faro'],
   hab:['Alma Artística','Você conhece Canto de Encorajamento e mais duas magias hipnóticas. Conjura com Artes (Manha) e segue uma escola de artes.'],
   esc:{titulo:'Escola de artes',n:1,op:[['musica','Escola de Música','No início do combate, aliados a curta distância ganham 1d8 + Manha de PV temporários. Dá a perícia Sabedoria da Colônia.',null,'sabedoria'],['danca','Escola de Danças','Quando um aliado próximo for atacado, gaste 1 PF e sua reação para trocar de lugar com ele. Os dois ganham +1 DN. Dá a perícia Esgueirar-se.',null,'esgueirar'],['poesia','Escola de Poesia','Gaste 2 PF e teste Lábia ou Intimidar contra alguém. Se ganhar, deixe o alvo abalado ou com Vantagem até o fim do turno dele. Dá a perícia Intimidar.',null,'intimidar']]}},
  {id:'clerigo',nome:'Clérigo',tipo:'Arcanista',desc:'Usa a palavra de seu Deus para curar seus aliados ou ferir seus oponentes.',pv:3,pf:6,per:['religiao','remediador','vontade','sabedoria','labia'],
   hab:['Pacto Divino','Você declara lealdade a uma divindade e segue um código de honra dela. Conhece 2 magias divinas de nível 1 e conjura com Religião (Manha).'],
   esc:{titulo:'Divindade',n:1,op:[['dorime',DEUSES.dorime,'Missa da Fartura: em um interlúdio, gaste 1 PF. Você e os aliados que participarem ganham PF e PV temporários iguais ao dobro da sua Manha.'],['emirod',DEUSES.emirod,'Olhar do Vazio: em um interlúdio, gaste 1 PF. O alvo testa Vontade (DT 8 + sua Manha). Se passar, as curas nele dobram. Se falhar, caem pela metade, até o próximo interlúdio.'],['ratazana',DEUSES.ratazana,'Toque Regenerativo: gastando 1 PF em um interlúdio, um aliado que você tocar recupera 2d6 PV.']]}},
  {id:'feiticeiro',nome:'Feiticeiro',tipo:'Arcanista',desc:'Amaldiçoado com um poder que vive em seu sangue, conjura mágicas com a própria vida.',pv:3,pf:6,per:['magico','faro','fortitude','religiao','vontade'],
   hab:['Magia no Sangue','Você conhece 3 magias de nível 1 e não precisa de componentes. Pode pagar o foco de uma magia com pontos de vida: o dano ou a cura aumenta em 1d6, mas essa vida só volta com um descanso. Conjura com Conhecimento Mágico (Esperteza).']},
  {id:'mago',nome:'Mago',tipo:'Arcanista',desc:'Usa o que os ratos consideram magia, como misturar produtos para criar bolas de fogo.',pv:2,pf:7,per:['magico','investigar','sabedoria','of_quimica','vontade'],
   hab:['Especialização Arcana','Você conhece 3 magias da sua escola focada e deixa 2 complementos ativos, que pode trocar a cada interlúdio. Conjura com Conhecimento Mágico (Esperteza).'],
   esc:{titulo:'Escola focada',n:1,op:[['fogo','Fogo','Lista de magias de Fogo.'],['agua','Água','Lista de magias de Água.'],['terra','Terra','Lista de magias de Terra.'],['eletricidade','Eletricidade','Lista de magias de Eletricidade.'],['hipnotica','Hipnótica','Lista de magias Hipnóticas.']]}}
];

const REINOS = ['Cozinhus','Banheirus','Salus','Esgotus','Antigo Quartus','Exterior'];
const TAMPINHAS = [10,15,20,35,45,60,80]; // nível 6 definido pela mesa, o PDF para no 5
const GENEROS = [['mulher','Mulher'],['homem','Homem'],['mulhertrans','Mulher trans'],['homemtrans','Homem trans'],['travesti','Travesti'],['nb','Não-binárie'],['fluido','Gênero fluido'],['agenero','Agênero'],['outro','Outro (escrever)'],['privado','Prefiro não dizer']];

// Monta todos os números da ficha a partir das escolhas.
const achar = (lista,id) => lista.find(x=>x.id===id) || null;
function calcular(f){
  const raca=achar(RACAS,f.raca), origem=achar(ORIGENS,f.origem), classe=achar(CLASSES,f.classe), nivel=classe?f.nivel:0, evo=classe&&EVOLUCAO[classe.id];
  const mut=origem&&origem.mutacao?achar(MUTACOES,f.mutacao):null;
  const atr={}, extraAtr={}, atr0={};
  for(const {id} of ATRIBUTOS){
    extraAtr[id]=((raca&&raca.mod[id])||0)-(mut&&mut.custo===id?1:0);
    atr[id]=atr0[id]=1+f.pontos[id]+extraAtr[id];
  }
  const restam=3-ATRIBUTOS.reduce((s,a)=>s+f.pontos[a.id],0);
  const niveis={}; const treinar=id=>{niveis[id]=1};
  let deOrigem=[]; const livres=[], extras=[], repetidas=[], trocas=[];
  if(origem){
    deOrigem=[...origem.per];
    for(let i=0;i<(origem.livres||0);i++){const p=f.livres[i],ok=p&&!deOrigem.includes(p)?p:null;livres.push(ok);if(ok)deOrigem.push(ok)}
    deOrigem.forEach(treinar);
  }
  const vagas=Math.max(0,atr0.esp);
  for(let i=0;i<vagas;i++){const p=f.extras[i],ok=p&&!niveis[p]?p:null;extras.push(ok);if(ok)treinar(ok)}
  // Perícia de classe que o rato já tem não sobe de nível: vira um ponto para outra perícia.
  let escolhas=[]; const daClasse=p=>niveis[p]?repetidas.push(p):treinar(p);
  if(classe){
    classe.per.forEach(daClasse);
    if(classe.esc) escolhas=f.escolhas.map(x=>classe.esc.op.find(o=>o[0]===x)).filter((o,i,l)=>o&&l.indexOf(o)===i).slice(0,classe.esc.n);
    escolhas.forEach(o=>o[4]&&daClasse(o[4]));
    repetidas.forEach((_,i)=>{const p=f.trocas[i],ok=p&&!niveis[p]?p:null;trocas.push(ok);if(ok)treinar(ok)});
  }
  escolhas=escolhas.filter(o=>!o[3]||niveis[o[3]]);
  let reforco=null;
  if(origem&&origem.reforco&&niveis[f.reforco]){reforco=f.reforco;niveis[reforco]++}

  // Um degrau por nível, do 2 até o nível atual.
  const degraus=[], habs=[]; let melhoras=0;
  const tem=r=>!r||(r==='magica'?classe.tipo==='Arcanista':r.startsWith('e:')?escolhas.some(o=>o[0]===r.slice(2)):habs.some(h=>h.id===r));
  for(let n=2;n<=nivel;n++){
    const d={n,ganha:RECOMPENSAS[n].filter(g=>!(n===6&&g==='hab'&&SEM_HAB_6.includes(classe.id)))};
    if(d.ganha.includes('assin')){
      d.podeMulti=n===3||!!evo.multi6; const m=d.podeMulti&&f.multi[n]!==classe.id&&!degraus.some(x=>x.multi&&x.multi.id===f.multi[n])?achar(CLASSES,f.multi[n]):null;
      d.multi=m; if(!m) melhoras++;
      if(m&&m.esc){d.multiEsc=[];for(let i=0;i<m.esc.n;i++){const o=m.esc.op.find(o=>o[0]===(f.escMulti[n]||[])[i]);const ok=o&&!d.multiEsc.includes(o)&&(!o[3]||niveis[o[3]])?o:null;d.multiEsc.push(ok);if(ok&&ok[4]&&!niveis[ok[4]])treinar(ok[4])}}
    }
    if(d.ganha.includes('atr')){const a=f.sobeAtr[n];d.atr=a&&atr[a]<5?a:null;if(d.atr)atr[d.atr]++;
      // Esperteza que sobe depois também dá perícia extra.
      if(d.atr==='esp'&&atr.esp>0){const p=f.novaPer[n];d.ganhaPer=true;d.novaPer=p&&!niveis[p]?p:null;if(d.novaPer)treinar(d.novaPer)}}
    if(d.ganha.includes('hab')){
      d.serve=h=>(h.de===classe.id||GRUPOS_HAB[h.de])&&tem(h.req)&&(h.repete||!habs.some(x=>x.id===h.id))&&!(h.de==='mut'&&mut&&h.id==='mut_'+mut.id);
      const h=achar(HAB,f.habs[n]); d.hab=h&&d.serve(h)?h:null; d.antesHab=habs.map(x=>x.id);
      if(d.hab){habs.push(d.hab);
        if(d.hab.custo) atr[d.hab.custo]--;
        if(d.hab.treina) niveis[d.hab.treina]=Math.min(3,(niveis[d.hab.treina]||0)+1);
        if(d.hab.ganha&&!niveis[d.hab.ganha]) treinar(d.hab.ganha);
        if(d.hab.escolhe){d.habPer=[];d.habPode=p=>d.hab.escolhe==='classe'?classe.per.includes(p.id):p.atr==='esp';
          for(let i=0;i<(d.hab.n||1);i++){const p=achar(PERICIAS,(f.habPer[n]||[])[i]);const novas=d.hab.escolhe==='esp';const ok=p&&d.habPode(p)&&!d.habPer.includes(p.id)&&(novas?!niveis[p.id]:niveis[p.id]<3)?p.id:null;d.habPer.push(ok);if(ok)niveis[ok]=(niveis[ok]||0)+1}}
      }
    }
    if(d.ganha.includes('per')){
      d.podeSubir=Object.keys(niveis).filter(p=>niveis[p]<3);
      d.vagasPer=Math.min(d.podeSubir.length,Math.max(0,classe.per.length-1+atr.esp));
      d.sobe=[...new Set(f.sobe[n]||[])].filter(p=>d.podeSubir.includes(p)).slice(0,d.vagasPer);
      d.antesPer={...niveis}; d.sobe.forEach(p=>niveis[p]++);
    }
    degraus.push(d);
  }

  // Mochila
  const mochila=[]; let gasto=0,peso=0,cargaExtra=0,dnEquip=0,rd=0;
  const ferreiro=origem&&origem.id==='ferreiro'; let obra=false;
  for(const m of f.mochila){const it=achar(ITENS,m.id);if(!it)continue;
    const mels=m.mel.map(x=>achar(MELHORIAS,x.id)).filter(Boolean),usado=mels.reduce((s,x)=>s+x.esp,0);
    if(usado>(it.esp||0)) obra=true;
    if(m.pago) gasto+=it.preco||0; m.mel.forEach(x=>{if(x.pago)gasto+=(achar(MELHORIAS,x.id)||{}).preco||0});
    peso+=it.peso; if(it.id==='caixa') cargaExtra+=2;
    const uso=m.uso&&(it.vaga||it.arma);
    if(uso){dnEquip+=(it.dn||0);rd+=(it.rd||0);mels.forEach(x=>{dnEquip+=x.dn||0;rd+=x.rd||0})}
    mochila.push({m,it,mels,usado,uso});
  }
  mochila.forEach(x=>{x.vagas=(x.it.esp||0)+(ferreiro&&x.it.esp&&(!obra||x.usado>x.it.esp)?1:0)});
  peso=Math.round(peso*10)/10;
  const vestido=mochila.some(x=>x.uso&&x.it.vaga==='armadura');

  const posturas=posturasDe(f,{classe,escolhas,degraus,habs,melhoras,niveis}), somaP=q=>posturas.ativas.reduce((s,p)=>s+(p[q]||0),0);
  const magia=magiasDe(f,{classe,nivel,escolhas,degraus,habs,melhoras,atr,niveis,mochila}), efeitos=efeitosDe(f,{origem,classe,escolhas,degraus,habs,melhoras,mochila,posturas:posturas.ativas},magia.codigo);

  const contaPV=[], contaPF=[], soma=c=>c.reduce((s,x)=>s+x[0],0);
  if(raca){contaPV.push([raca.pv,'raça'],[atr.vig,'vigor']);contaPF.push([raca.pf,'raça'],[atr.man,'manha'])}
  if(raca&&classe){contaPV.push([classe.pv,'classe'],[atr.vig,'vigor']);contaPF.push([classe.pf,'classe'],[atr.man,'manha'])}
  if(raca&&nivel>1){contaPV.push([(nivel-1)*(evo.pvn+atr.vig),`níveis 2 a ${nivel}`]);contaPF.push([(nivel-1)*(evo.pfn+atr.man),`níveis 2 a ${nivel}`])}
  if(raca&&mut&&mut.id==='gigantismo') contaPV.push([atr.vig*3,'gigantismo']);
  if(raca) habs.forEach(h=>{if(h.pv)contaPV.push([h.pv(atr),h.nome]);if(h.pf)contaPF.push([h.pf(atr),h.nome])});
  // Barras de classe. O Rei dos Piratas sobe um atributo só enquanto dura, sem mexer no máximo de vida, foco e saque.
  const rec=recursosDe(f,{classe,degraus,habs,melhoras,atr}), {furia,saque,sangue}=rec;
  if(saque&&saque.rei) atr[saque.rei]++;
  rd+=(furia?furia.rd:0)+(sangue?sangue.rd:0);
  const danoRec=(furia?furia.dano:0)+(saque?saque.dano:0)+(sangue?sangue.dano:0), margemRec=furia&&furia.ira?2:0;
  // Pele Grossa troca o cálculo de vez. Armadura da Fé deixa escolher: sem escolha, vale o maior.
  habs.forEach(h=>{rd+=h.rd||0});
  const fixa=habs.find(h=>h.dn&&!h.dnPode), opcao=habs.find(h=>h.dnPode), troca=fixa||(opcao&&(f.dnBase?f.dnBase===opcao.dn:atr[opcao.dn]>=atr.lig)?opcao:null), baseDn=troca?troca.dn:'lig';
  const contaDN=[[8,'base'],[atr[baseDn],achar(ATRIBUTOS,baseDn).nome.toLowerCase()+(troca?` (${troca.nome})`:'')]];
  habs.forEach(h=>{if(h.dnMais)contaDN.push([h.dnMais,h.nome]);if(h.casco&&!vestido)contaDN.push([atr.vig,h.nome])});
  if(dnEquip) contaDN.push([dnEquip,'equipamento']);
  posturas.ativas.forEach(p=>p.dn&&contaDN.push([p.dn,'Postura '+p.nome]));
  const defesas=defesasDe({classe,escolhas,degraus,habs,melhoras,niveis,codigo:magia.codigo});
  defesas.forEach(d=>{d.liga=(f.def||[]).includes(d.id);if(d.liga)contaDN.push([d.v,d.nome])});
  if(saque&&saque.defCena) contaDN.push([1,'saque na defesa']);
  if(saque&&saque.defTurno) contaDN.push([1,'saque na DN']);
  if(f.dnExtra) contaDN.push([f.dnExtra,'outros']);
  if(efeitos.dn) contaDN.push([efeitos.dn,'vulnerável']);
  const carga=atr.for*2+2+cargaExtra+habs.reduce((s,h)=>s+(h.carga||0),0);

  // Ataques: o desarmado e as armas da mochila
  const calma=escolhas.some(o=>o[0]==='calma')&&classe.id==='lutador', fe=habs.some(h=>h.id==='clerigo_fe');
  const lut=classe&&classe.id==='lutador'?classe:degraus.some(d=>d.multi&&d.multi.id==='lutador');
  const dadoLivre=lut?['1d6','1d8','1d10'][classe.id==='lutador'?Math.min(2,melhoras):0]:'1d4/2', bambu=raca&&raca.id==='bambu'?2:0;
  const maior=l=>l.reduce((a,b)=>atr[b]>atr[a]?b:a);
  const ataque=(it,mels=[],i=null)=>{
    const s=k=>mels.reduce((t,m)=>t+(m[k]||0),0), livre=!it||it.dado==='desarmado', leve=it&&(it.leve||mels.some(m=>m.leve));
    const per=it&&it.longe?'arremessar':'pancadaria', op=it&&it.longe?['lig']:['for',...(leve||calma?['lig']:[]),...(fe?['man']:[])], a=maior(op);
    const da=it&&!livre&&it.atr!=='for'?it.atr:calma?maior(['for','lig']):'for';
    const mais=(it?it.mais:0)+(livre?bambu:0)+(it&&it.longe?0:atr[da]||0)+s('dano')+(it?somaP('dano'):0)+danoRec+(mels.some(m=>m.danoAtr)?atr.lig:0);
    const avisos=[]; let des=efeitos.fixo[per]+efeitos.cego; efeitos.por[per].forEach(x=>x.quando||avisos.push(`${nomeEfeito(x.v)}: ${x.de}.`)); if(efeitos.cego)avisos.push('Desvantagem dupla −4: Cego.');
    if(it&&it.pesada&&atr.vig<3){des-=2;avisos.push('Desvantagem −2: esta arma pede Vigor 3.')} if(it&&it.tec&&atr.esp<3){des-=2;avisos.push('Desvantagem −2: esta arma pede Esperteza 3.')}
    return {i,nome:it?it.nome:'Ataque desarmado',tipo:it?it.tipo:'Garras e dentes',per,atrAcerto:a,acerto:atr[a]+(niveis[per]||0)+s('acerto')+(it&&it.longe?somaP('acertoLonge'):0)+(saque&&saque.bebado?2:0)+des,dado:livre?dadoLivre:it.dado,mais,margem:(it?it.margem:0)+s('margem')+somaP('margem')+margemRec,mult:Math.min(4,(it?it.mult:2)+s('mult')),nota:it&&it.nota,avisos,mels};
  };
  const ataques=[ataque(null),...mochila.map((x,i)=>x.it.arma?ataque(x.it,x.mels,i):null).filter(Boolean)];

  const falta=[], qtd=(n,um,mais)=>n===1?um:mais.replace('#',n), vazios=l=>l.filter(x=>!x).length;
  if(!f.nome.trim()) falta.push('dar um nome');
  if(!raca) falta.push('escolher a raça');
  if(restam>0) falta.push(qtd(restam,'gastar 1 ponto de atributo','gastar # pontos de atributo'));
  if(!origem) falta.push('escolher a origem');
  const vz=vazios(livres)+vazios(extras), vt=vazios(trocas);
  if(origem&&vz) falta.push(qtd(vz,'escolher 1 perícia','escolher # perícias'));
  if(vt) falta.push(qtd(vt,'trocar 1 perícia repetida','trocar # perícias repetidas'));
  if(origem&&origem.reforco&&!reforco) falta.push('escolher a perícia da Pele de Teste');
  if(origem&&origem.mutacao&&!mut) falta.push('escolher a habilidade dos Esgotus');
  if(classe&&classe.esc&&escolhas.length<classe.esc.n) falta.push('completar: '+classe.esc.titulo.toLowerCase());
  degraus.forEach(d=>{const x=[];
    if(d.ganha.includes('hab')&&!d.hab||d.habPer&&vazios(d.habPer)) x.push('habilidade');
    if(d.ganhaPer&&!d.novaPer) x.push('perícia extra');
    if(d.ganha.includes('per')&&d.sobe.length<d.vagasPer) x.push('perícias');
    if(d.ganha.includes('atr')&&!d.atr) x.push('atributo');
    if(d.multiEsc&&vazios(d.multiEsc)) x.push('multiclasse');
    if(x.length) falta.push(`nível ${d.n}: ${x.join(' e ')}`)});
  if(magia.deus&&!magia.codigo) falta.push('escolher o código de honra');
  const mg=magia.fontes.reduce((s,x)=>s+x.vazias,0); if(mg) falta.push(qtd(mg,'escolher 1 magia','escolher # magias'));
  if(habs.some(h=>h.id==='mago_secundario')&&!f.escola2) falta.push('escolher a escola secundária de magia');
  if(magia.mago&&magia.complementos.length<2) falta.push('escolher os complementos de magia');
  const bolsa=TAMPINHAS[nivel]+f.ajuste-gasto;
  const alertas=[]; if(peso>carga) alertas.push(`Mochila pesada demais: ${num(peso)} de ${carga}.`); if(mochila.some(x=>x.uso&&x.it.vaga==='escudo')&&mochila.some(x=>x.uso&&/uas mãos/.test(x.it.tipo||''))) alertas.push('Escudo não combina com arma de duas mãos: guarde um dos dois.'); if(bolsa<0) alertas.push(`Você gastou ${-bolsa} T$ a mais do que tem.`);
  return {raca,origem,classe,evo,mut,atr,atr0,extraAtr,restam,niveis,vagas,extras,livres,deOrigem,reforco,escolhas,repetidas,trocas,degraus,habs,melhoras,
    contaPV,contaPF,contaDN,pv:raca?Math.max(1,soma(contaPV)):null,pf:raca?Math.max(0,soma(contaPF)):null,dn:soma(contaDN),rd,carga,peso,mochila,ataques,
    posturas,defesas,opcaoDn:!fixa&&opcao||null,baseDn,turnos:magia.codigo&&magia.codigo.id==='morte'?4:3,
    rec,magia,efeitos,nivel,inicial:TAMPINHAS[nivel],gasto,bolsa,falta,alertas};
}
const num = n => String(n).replace('.',',');
