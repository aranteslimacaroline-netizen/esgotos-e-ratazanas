// O que cada classe ganha do nível 2 ao 6, habilidades de classe e habilidades gerais.
// pvn e pfn: vida e foco por nível. mel: o que muda quando a assinatura melhora.
const EVOLUCAO = {
  barbaro:{pvn:4,pfn:1,mel:'A Fúria aumenta o dano em +1 a mais.'},
  bardo:{pvn:2,pfn:2,mel:'Você ganha acesso a um novo nível de magia.'},
  clerigo:{pvn:2,pfn:3,mel:'Você ganha acesso a um novo nível de magia.',multi6:1},
  engenhoqueiro:{pvn:2,pfn:2,mel:'Seus esquemas ganham um novo nível de magia.'},
  feral:{pvn:2,pfn:2,mel:'Primeira melhora: o dano do companheiro sobe 1 passo. Segunda: ele aprende uma habilidade especial.'},
  guerreiro:{pvn:3,pfn:1,mel:'Suas posturas ficam mais fortes: +2 de dano na ofensiva, +1 nas outras.'},
  ladino:{pvn:2,pfn:2,mel:'O dano extra do Estrategista ganha mais 1d8.'},
  lutador:{pvn:3,pfn:1,mel:'O dano desarmado sobe 1 passo: 1d8 e depois 1d10.'},
  mago:{pvn:2,pfn:4,mel:'Você ganha acesso a um novo nível de magia.'},
  feiticeiro:{pvn:2,pfn:2,mel:'O bônus de dano ou cura sobe 1 passo, e você aprende duas magias do novo nível.'},
  paladino:{pvn:3,pfn:2,mel:'Sua aura fica mais forte. Dorime: 2d4 e depois 3d4 com RD 2. emiroD: +3 e depois +4 de dano. A Grande Ratazana: +2 e depois +3 de acerto.'},
  pirata:{pvn:2,pfn:2,mel:'Primeira melhora: +2 de defesa na embarcação e saque para defesa. Segunda: a embarcação ganha o dobro de vida, e 2 saques aumentam sua DN em +1.'}
};
const RECOMPENSAS = {2:['hab','per'],3:['assin','atr'],4:['hab','per'],5:['hab','atr'],6:['assin','hab']};
const SEM_HAB_6 = ['barbaro','ladino'];

const HAB = [];
const juntar = (de,l) => l.forEach(([id,nome,desc,x])=>HAB.push({id:de+'_'+id,de,nome,desc,...(x||{})}));
juntar('barbaro',[
  ['vontade','Vontade de Ferro','Enquanto estiver descontrolado, você ganha PV temporários iguais ao seu Vigor + 5.'],
  ['pele','Pele Grossa','Sua pele é como couro. Sua DN passa a ser 8 + Vigor.',{dn:'vig'}],
  ['feroz','Ataque Feroz','Gaste 1 PF e sofra −4 na DN até o próximo turno. Se acertar, causa +Xd6 de dano, sendo X a sua Força.'],
  ['ira','Ira Infinita','Ao chegar em 4 de fúria, ative a fúria infinita: PV temporários iguais à metade da vida atual, +2 na margem de ameaça, e 2 PF para atacar outro alvo após acertar.',{req:'barbaro_mente'}],
  ['resist','Resistência Primitiva','Você ganha RD 1 permanente. O RD da Fúria aumenta em +1 depois de 2 de fúria.',{rd:1}],
  ['controlada','Fúria Controlada','Descontrolado, você passa automaticamente no teste de Vontade para não atacar aliados.'],
  ['olhar','Olhar Ameaçador','Com 1 PF e uma ação de movimento, teste Intimidar contra a Vontade de um alvo. Se vencer, ele tem Desvantagem dupla contra qualquer um que não seja você.'],
  ['mente','Mente Selvagem','Vantagem em testes de resistência com Vontade, e você pode usar habilidades com custo de PF enquanto descontrolado.']
]);
juntar('bardo',[
  ['improviso','Improviso','Por 2 PF em uma cena de investigação, use seu bônus de Lábia no lugar de outra perícia de Manha ou Esperteza em que você não seja treinado.'],
  ['curativas','Palavras Curativas','Uma vez por cena, gaste 1 PF e teste Artes (DT 12). Se passar, um aliado a distância média ganha 1d6 + Manha de PV temporários.'],
  ['vexatoria','Eloquência Vexatória','Quando um inimigo falha em resistir a uma magia hipnótica sua, ele sofre Desvantagem no próximo ataque.'],
  ['banda','Banda de Um Rato','Ao usar uma magia hipnótica, gaste metade do foco dela para manter o efeito de uma magia instantânea até ser interrompido ou desistir da música.'],
  ['dor','Atuação de Dor','Ao ser acertado corpo a corpo, use a reação e 1 PF: teste Lábia contra o Faro do atacante. Se vencer, sofre só metade do dano.'],
  ['refrao','Refrão Marcante','Uma vez por combate, 1 PF como ação livre ativa de novo a habilidade da escola, com 1 dado a mais.',{req:'e:musica'}],
  ['sincronia','Sincronia Perfeita','Ao usar a habilidade da escola, você e o alvo recebem +3 na DN. Se o golpe errar, um dos dois contra-ataca.',{req:'e:danca'}],
  ['interrupcao','Interrupção','Quando alguém usar magia ou habilidade que gaste foco, teste Lábia contra Vontade. Se ganhar, a pessoa perde a ação e o foco. Se falhar, você ganha +1 DN.',{req:'e:poesia'}]
]);
juntar('clerigo',[
  ['remediador','Remediador Divino','Ao curar um aliado com Remediador, some sua Manha ao PV curado.'],
  ['bencao','Bênção Protetora','Com 2 PF e uma ação de movimento, toque um aliado: ele ganha +1 na DN até o início do seu próximo turno.'],
  ['medo','Repreender o Medo','Com 1 PF e uma ação padrão, inimigos em área curta testam Vontade (DT 8 + Manha). Se falharem, ignoram você por uma rodada.'],
  ['fe','Fé Armada','Você ganha Pancadaria, se ainda não tiver, e pode usar Manha no lugar de Força para acertar com ela.',{ganha:'pancadaria'}],
  ['distante','Cura Distante','Ao conjurar magia divina de nível 1 ou 2 que exige toque, gaste +1 PF para usá-la a distância média.'],
  ['conhecimento','Conhecimento Divino','Vantagem em Religião ou Sabedoria da Colônia para identificar fraquezas de criaturas.'],
  ['julgamento','Julgamento Divino','Ao acertar um inimigo, gaste 1 PF para julgá-lo. O próximo ataque de um aliado contra ele tem Vantagem.'],
  ['armadura','Armadura da Fé','Sua fé é seu escudo. Você pode usar Manha para calcular a DN (8 + Manha).',{dn:'man',dnPode:1}]
]);
juntar('engenhoqueiro',[
  ['massa','Produção em Massa','Ao fabricar uma gambiarra, gaste 2 PF para criar duas cópias com um só conjunto de componentes.'],
  ['desmist','Desmistificador','Quando um rato tenta lançar uma magia, use a reação e 1 PF para explicar a ciência por trás dela. A DT de conjuração aumenta conforme sua Esperteza.'],
  ['forja','Forja de Foco','Em um interlúdio, aplique um aprimoramento temporário pagando em PF 25% do valor em T$, até o próximo interlúdio.'],
  ['arma','Arma Planejada','Em um interlúdio, gaste 1 PF para adaptar uma arma. Com uma ação de movimento, acople nela um esquema fabricado, que dispara junto com o dano.'],
  ['manutencao','Manutenção Rápida','Com uma ação padrão e 1 PF, toque a arma de um aliado (+1d6 de dano até tirar 1 nele) ou a armadura (o próximo dano cai pela metade).'],
  ['desmontar','Desmontar','Com uma ação padrão, teste Engenhoquice DT 12 (+2 corpo a corpo, +1 a distância, +3 armadura) para desmontar um equipamento.']
]);
juntar('feral',[
  ['ancestral','Poder Ancestral','Você aprende uma magia elemental a cada 2 níveis.'],
  ['amigos','Amigo dos Animais','Você ganha uma segunda peste. Só uma pode atacar, mas a outra pode cumprir outros comandos.'],
  ['presas','Presas Maiores','O dano da sua peste aumenta em 1 passo.'],
  ['bizarra','Peste Bizarra','Sua peste ganha uma nova habilidade especial: Informar, Fios, Luz ou Carga.'],
  ['magico','Aliado Mágico','Uma peste ganha um elemento. Fogo: +1d4 de dano. Água: +2 DN. Terra: +1 RD. Vento ou elétrico: ataca 2 vezes, com dano 1 passo menor.'],
  ['instinto','Instinto Animal','Vantagem em Faro ou Sobrevivência para rastrear pestes selvagens.'],
  ['tonico','Tônico de Crescimento','Durante um interlúdio, você pode aumentar o tamanho da sua peste em 1 passo.'],
  ['util','Peste Útil','Escolha uma perícia, menos Pancadaria e Arremessar. Fora de combate, você ganha Vantagem nela.']
]);
juntar('guerreiro',[
  ['duro','Duro de Matar','Você ganha PV permanentes iguais ao dobro do seu Vigor.',{pv:a=>a.vig*2}],
  ['grito','Grito de Batalha','Com 1 PF e uma ação padrão, inspire (aliados ganham Vantagem no próximo teste) ou assuste (inimigos que falharem ficam abalados).'],
  ['aplicado','Conhecimento Aplicado','Você aprende uma postura avançada. Traiçoeira: +1 na margem de ameaça. Suicida: −1 DN e +3 de dano.'],
  ['dedicado','Guerreiro Dedicado','Você ganha +1 permanente em uma perícia de classe do Guerreiro, à sua escolha.',{escolhe:'classe'}],
  ['multiplo','Ataque Múltiplo','Uma vez por turno, após acertar um ataque, gaste 4 PF para realizar outro.'],
  ['especialista','Especialista em Combate','Você aprende uma postura inicial adicional.',{postura:1}],
  ['mestre','Mestre de Combate','Você pode usar 2 posturas ao mesmo tempo.',{req:'guerreiro_especialista'}],
  ['folego','Fôlego de Aço','Vantagem em Fortitude para resistir a exaustão ou manter o fôlego.']
]);
juntar('ladino',[
  ['perfurante','Ataque Perfurante','Ao acertar, gaste 1 PF para causar sangramento até o alvo gastar uma ação padrão. O sangramento acumula.'],
  ['fuga','Ataque e Fuga','Se atacou saindo da furtividade, gaste 1 PF para tentar se esconder no mesmo turno.'],
  ['especialista','Especialista','Você se torna treinado em duas perícias de Esperteza que ainda não tenha.',{escolhe:'esp',n:2}],
  ['armadilhas','Faro para Armadilhas','Vantagem para detectar armadilhas e evitar as que ativou. Com 1 PF, coloca uma armadilha como ação de movimento.'],
  ['escapista','Escapista','Quando tentarem te agarrar, gaste 2 PF como ação livre para testar Reflexos ou Acrobacia com Vantagem.'],
  ['fraqueza','Apontar Fraqueza','Com 1 PF e uma ação de movimento, teste Investigar (DT 8). O próximo ataque de um aliado tem Vantagem e causa seu dano de Estrategista.'],
  ['sujo','Golpe Sujo','Com 1 PF e uma ação padrão, teste Patinhas Leves contra a DN do alvo. Se acertar, ele fica cego por um turno.'],
  ['evasiva','Mente Evasiva','Vantagem em Vontade para resistir a Lábia ou Intimidar.']
]);
juntar('lutador',[
  ['rajada','Rajada de Patas','Com uma ação padrão e 1 PF, desfira dois ataques de Pancadaria, ambos com −1 no acerto.'],
  ['casco','Defesa com Casco','Sem armadura, some seu Vigor à sua DN.',{casco:1}],
  ['abertura','Técnica de Abertura','Com uma ação padrão e 1 PF, faça um ataque que causa metade do dano. Se acertar, tente derrubar (Reflexos) ou atordoar (Fortitude) o alvo.'],
  ['bebado','Estilo Bêbado','Enquanto estiver bêbado, seus ataques têm −1 no acerto e +1 dado de dano.'],
  ['bruto','Mestre Bruto','Você pode usar a habilidade do caminho 2 vezes no turno.',{req:'e:forca'}],
  ['chao','Mestre de Chão','Contra alvos caídos ou imobilizados, seus ataques desarmados causam +1d8.',{req:'e:chao'}],
  ['agilidade','Mestre da Agilidade','Você pode usar a habilidade do caminho 2 vezes na cena.',{req:'e:agilidade'}],
  ['calmaria','Calmaria Máxima','Ganhe um benefício. Dorime: transfira o PV ou PF ganho. emiroD: drene 1 PV por dano causado. Grande Ratazana: use Descontrole uma vez sem sair da calmaria. Você mesmo: calmaria sem custo e ganhos dobrados.',{req:'e:calma'}]
]);
juntar('mago',[
  ['potencia','Potência Elemental','Magias da sua escola focada causam +2 de dano.'],
  ['analise','Análise Técnica','Vantagem em Conhecimento Mágico para identificar magia.'],
  ['fino','Controle Fino','Em magias de área, proteja um número de aliados igual à sua Esperteza.'],
  ['reciclador','Reciclador de Componentes','Uma vez por combate, conjure usando um complemento que não esteja ativo.'],
  ['secundario','Estudo Secundário','Escolha uma segunda escola. Você pode aprender e conjurar magias dela.'],
  ['saturacao','Saturação Arcana','Com 1 PF, a próxima magia da escola focada tem +2 na DT de resistência.'],
  ['foco','Foco Rápido','Uma vez por descanso, medite por uma ação para recuperar 1d4 + 1 PF.'],
  ['descarga','Descarga Arcana','Gaste 1 PF para cada magia que conhece e cause 1d6 por PF. Reflexos reduz à metade. Depois, sem magias até descansar.']
]);
juntar('feiticeiro',[
  ['dor','Abraçar a Dor','A cada 3 PV perdidos com Magia no Sangue, +1 de RD até o fim da cena.'],
  ['flagelar','Flagelar','Perca vida até o valor do seu Vigor e ganhe metade disso em dano físico até o fim da cena.'],
  ['descontrole','Descontrole','Ao lançar magia de nível 1, gaste +1 PF para lançar uma segunda.'],
  ['presente','Presente de Dentro','Você aprende uma magia adicional por melhora de assinatura.'],
  ['vampirico','Vampírico','Ao causar dano com Magia no Sangue, ganhe PV temporários iguais à metade do Vigor, até o dobro dele.'],
  ['sobrecarga','Sobrecarga Sangrenta','Ao cair a 0 PV por Magia no Sangue, a magia ganha +1d6 para cada magia que você conhece.'],
  ['punhos','Punhos Profanos','Com 1 PV, seus ataques desarmados ganham +1d6 de dano ou +1 no acerto. Com +2 PV, marque um alvo, que recebe +2 de dano.'],
  ['rastreio','Rastreio Sanguíneo','Com 2 PF ou PV, rastreie todos os ratos em raio médio. Eles testam Vontade contra sua Sobrevivência.']
]);
juntar('paladino',[
  ['defesa','Defesa em Foco','Ao sofrer dano, você pode levá-lo no foco em vez da vida.'],
  ['olhar','Olhar de Julgamento','Com 1 PF e uma ação de movimento, marque um alvo como profano: ele sofre +2 de dano de todas as fontes.'],
  ['purificar','Purificar','Em um descanso, gaste 2 PF para um milagre. Dorime: tira uma condição. emiroD: aflige um aliado e te dá +1 em um atributo. Grande Ratazana: sua comida rende por 3.'],
  ['aprendizado','Aprendizado Divino','Você ganha 1 magia da sua divindade a cada 2 níveis.'],
  ['sacrificio','Sacrifício Divino','Quando um aliado próximo sofrer dano, use a reação e 2 PF para receber metade.'],
  ['ego','Aura + Ego','Com a aura ativa, você recebe +1 em qualquer atributo, mas sustentá-la custa 1 PF a mais.'],
  ['juramento','Juramento de Ouro','Você escolhe mais um dogma: +2 de vida, +2 de foco e +1 de dano. Se quebrar o dogma, perde metade da vida até se redimir.',{pv:()=>2,pf:()=>2}],
  ['ajoelhe','Ajoelhe-se','Uma vez por combate, 2 PF: profanos testam Vontade contra sua Religião ou só podem atacar você.',{req:'paladino_olhar'}]
]);
juntar('pirata',[
  ['aparar','Postura de Aparar','Com uma reação, some sua Pancadaria à DN para aparar um golpe.'],
  ['sujo','Pirata Sujo','Gaste até metade da sua Manha em foco para ganhar a mesma quantidade de saque.'],
  ['experiencia','Experiência Marítima','Com 2 PF, ganhe Vantagem para reconhecer e superar perigos. No mar, Vantagem dupla.'],
  ['bebedeira','Bebedeira','Bêbado, gaste 1 PF por turno para +2 de acerto e o dobro de saque.'],
  ['capitao','Capitão de Navio','Como capitão em uma invasão, gaste 1 PF para ajudar a tripulação em qualquer teste.'],
  ['saqueador','Saqueador','Você usa o dobro de saque por turno e tem Vantagem em Patinhas Leves.'],
  ['rei','Rei dos Piratas','Uma vez por cena, 2 saques (e 1 por turno) dão +1 em um atributo e deixam a tripulação agir no seu turno.'],
  ['contrabando','Contrabandista','Uma vez por campanha, encomende qualquer item pela metade do preço. Chega no próximo interlúdio.']
]);
juntar('combate',[
  ['parrudo','Rato Parrudo','Você é mais resistente: +5 + Vigor de PV.',{pv:a=>5+a.vig}],
  ['esquiva','Esquiva Astuta','Sua DN aumenta em +1.',{dnMais:1}],
  ['dentuca','Dentuça Afiada','Seus ataques desarmados ignoram 1 de RD.'],
  ['peledura','Pele Dura','Você ganha RD 1.',{rd:1}],
  ['reacao','Reação Rápida','Se for o primeiro na iniciativa, gaste 2 PF para uma ação padrão extra no primeiro turno.'],
  ['deseq','Golpe Desequilibrante','Ao acertar com Pancadaria, gaste 2 PF. O alvo testa Atletismo contra sua Pancadaria ou fica atordoado.'],
  ['queda','Queda Controlada','Ao ser derrubado, você ganha +2 na DN até o próximo turno.'],
  ['chao','Lutador de Chão','Caído, seus ataques corpo a corpo causam +2 de dano.'],
  ['instinto','Instinto de Sobrevivência','Uma vez por cena, use a reação e 3 PF para cair para 1 PV em vez de 0.'],
  ['favorita','Arma Favorita','Melhorias em uma arma escolhida custam 1 espaço a menos, até o mínimo de 1. Se perdê-la, você fica frustrado.']
]);
juntar('pericia',[
  ['sentidos','Sentidos de Rato','Treina Faro, ou +1 se já tiver. +2 em Faro para perceber mentiras.',{treina:'faro'}],
  ['remedio','Remédio Improvisado','Treina Remediador, ou +1 se já tiver. Você faz primeiros socorros sem kit.',{treina:'remediador'}],
  ['alerta','Sempre Alerta','Treina Iniciativa, ou +1 se já tiver. Acordado, você não pode ser surpreendido.',{treina:'iniciativa'}],
  ['gambiarra','Mestre da Gambiarra','Treina Engenhoquice, ou +1 se já tiver. Consertar suas gambiarras tem DT 2 menor.',{treina:'engenhoquice'}],
  ['biblioteca','Rato de Biblioteca','Treina Sabedoria da Colônia, ou +1 se já tiver. Identificar criaturas com ela tem DT 2 menor.',{treina:'sabedoria'}],
  ['rosnado','Rosnado Gutural','Treina Intimidar, ou +1 se já tiver. Com 1 PF, force o alvo a rolar de novo contra seu Intimidar.',{treina:'intimidar'}],
  ['resiliente','Resiliente','Treina Fortitude, ou +1 se já tiver. Com 1 PF, role de novo contra exaustão.',{treina:'fortitude'}],
  ['carismatico','Rato Carismático','Treina Lábia, ou +1 se já tiver. Acalmar um aliado abalado tem DT 2 menor.',{treina:'labia'}],
  ['aranha','Patas de Aranha','Treina Atletismo, ou +1 se já tiver. Sem desvantagem para escalar superfícies difíceis.',{treina:'atletismo'}],
  ['blindada','Mente Blindada','Treina Lábia, ou +1 se já tiver. Com 1 PF, reduza uma condição mental em 1 turno.',{treina:'labia'}]
]);
juntar('vida',[
  ['focada','Mente Focada','Seu máximo de PF aumenta em 2 + Manha.',{pf:a=>2+a.man}],
  ['alma','Alma de Artista','Em um teste de Artes, gaste 1 PF para rolar de novo e ficar com o novo resultado.'],
  ['rale','Porta-voz da Ralé','Uma vez por dia, com 1 PF e uma ação padrão, dê Vantagem no próximo teste de quem te ouvir.'],
  ['sussurro','Sussurro às Pestes','Com 2 PF, atraia uma criatura menor que não resista ao seu Adestrar Pestes.'],
  ['destino','Destino Maleável','Uma vez por dia, faça um aliado rolar de novo uma falha crítica.'],
  ['comida','Comida Favorita','Escolha uma receita. Ao comê-la em um interlúdio, recupere +1d6 PF.'],
  ['restos','Aproveitador de Restos','Ração estragada vale para você como ração normal.'],
  ['analisar','Analisar Oponente','Com uma ação padrão e 1 PF, identifique uma criatura usando Investigar.'],
  ['mochileiro','Mochileiro Eficiente','Seu limite de carga aumenta em +2. Ração e água não ocupam espaço.',{carga:2}],
  ['rastreador','Rastreador Nativo','Com 1 PF, procurar comida com Sobrevivência tem DT 2 menor.']
]);
juntar('magia',[
  ['aprendiz','Aprendiz de Magia','Você aprende uma magia, de qualquer lista, de um nível que possa aprender. Pode escolher mais de uma vez.',{repete:1}],
  ['meditacao','Meditação de Campo','Uma vez por combate, medite para recuperar 1d8 PF.'],
  ['canal','Canalização Eficiente','Se passar na conjuração por 5 ou mais, a magia não gasta PF.'],
  ['potencia','Potência Canalizada','Some seu atributo de conjuração ao dano ou à cura das magias de uma escola. Só para classes mágicas.',{req:'magica'}],
  ['discreta','Magia Discreta','Com +1 PF, conjure de forma furtiva mesmo estando à vista.'],
  ['natural','Foco Natural','A DT base para resistir às suas magias muda para 9 + custo da magia.'],
  ['dissipar','Dissipação Instintiva','Vantagem em testes para resistir a magias.'],
  ['troca','Ritual de Troca','Em um interlúdio, troque uma magia que conhece por outra do mesmo nível e lista.'],
  ['eco','Eco Arcano','Quando um aliado usar magia de toque em você, gaste 2 PF e a reação para prolongá-la em 1 turno.'],
  ['instintiva','Magia Instintiva','Uma vez por cena, repita uma magia de nível 1 já conjurada na cena, com efeito automático.']
]);
MUTACOES.forEach(m=>HAB.push({id:'mut_'+m.id,de:'mut',nome:m.nome,desc:m.desc,custo:m.custo,...(m.id==='gigantismo'?{pv:a=>a.vig*3}:{})}));
const GRUPOS_HAB = {combate:'Gerais: combate',pericia:'Gerais: perícias',vida:'Gerais: interpretação e sobrevivência',magia:'Gerais: magia',mut:'Gerais: Esgotus (com custo em atributo)'};
