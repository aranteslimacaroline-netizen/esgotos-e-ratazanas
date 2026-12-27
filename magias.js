// Magias dos capítulos 5 e 6, códigos de honra e as fontes de magia de cada classe.
const ESCOLAS = [
  {id:'fogo',nome:'Fogo',tipo:'Arcana',item:'cfogo'},{id:'agua',nome:'Água',tipo:'Arcana',item:'cagua'},{id:'terra',nome:'Terra',tipo:'Arcana',item:'cterra'},{id:'eletricidade',nome:'Eletricidade',tipo:'Arcana',item:'celetrico'},
  {id:'hipnotica',nome:'Hipnótica',tipo:'Hipnótica',item:'instrumento'},{id:'dorime',nome:'Dorime',tipo:'Divina',item:'simbolo'},{id:'emirod',nome:'emiroD',tipo:'Divina',item:'simbolo'},{id:'ratazana',nome:'A Grande Ratazana',tipo:'Divina',item:'simbolo'}
];
const CUSTO_MAGIA = [0,1,3,6], ACAO = {p:'Ação padrão',m:'Ação de movimento',r:'Reação'};
const MAGIAS = [];
// nome, ação, efeito, resistência do alvo, dados que dá para rolar (man e esp entram na conta)
const grimorio = (esc,...niveis) => niveis.forEach((l,i)=>l.forEach(([nome,ac,efeito,res,dado],j)=>MAGIAS.push({id:`${esc}${i+1}${j+1}`,esc,n:i+1,nome,acao:ACAO[ac],efeito,res:res||'',dado:dado||''})));
grimorio('fogo',[
  ['Faísca','p','Uma faísca voa até um alvo a distância média e causa 2d4+2 de dano.','','2d4+2'],
  ['Pequena Combustão','p','Uma explosão em uma pequena área, a distância média. Todos nela sofrem 1d6+2 de dano.','Reflexos evita o dano.','1d6+2'],
  ['Chama Dançante','p','Uma chama fraca ilumina uma pequena área por uma cena, presa a um objeto ou flutuando na sua mão. Não causa dano.'],
  ['Aquecer Metal','p','Aquece um objeto de metal de qualquer tamanho. Quem o segura larga ou sofre 1d4 de dano por turno. O Mestre pode permitir outros usos.','','1d4'],
  ['Cortina de Fumaça','p','Fumaça densa em uma pequena área centrada em você. É escuridão total por 1d4 turnos ou até ser dispersada.'],
  ['Mordida Quente','m','Seus ataques corpo a corpo causam +1d4 de dano por 1d4 turnos.','','1d4']
],[
  ['Seta Incendiária','p','Uma seta flamejante atinge um alvo a distância média e causa 2d6+4 de dano.','Reflexos. Se falhar, o alvo fica queimando.','2d6+4'],
  ['Clarão Cegante','p','Uma armadilha de luz branca em uma pequena área, a distância média. Dispara quando alguém passa por ela.','Reflexos. Se falhar, fica cego por 1d4 turnos.'],
  ['Cauterizar Ferida','p','Toque em um rato: ele ganha 1d8 + sua Esperteza de PV temporários e sai de morrendo.','','1d8+esp'],
  ['Chamas Grudentas','p','Fogo que gruda na pele de um alvo a distância média e causa 1d10 de dano.','Reflexos. Se falhar, fica queimando por 1d4+1 turnos e não pode apagar as chamas.','1d10'],
  ['Olhos de Fogo','p','Toque em um ser: pelo resto da cena ele enxerga no escuro e detecta criaturas vivas.']
],[
  ['Bola de Fogo','p','Explosão em uma grande área, a distância média. Todos nela sofrem 3d6+6 de dano de fogo.','Reflexos reduz o dano à metade.','3d6+6'],
  ['Propulsão Ígnea','p','Toque em um alvo. Uma vez na cena, com uma reação, ele se lança até uma distância média em qualquer direção, ignorando o terreno. Se bater em alguém, causa 2d6 de dano e derruba.','','2d6'],
  ['Domínio do Fogo','p','Pelo resto da cena você controla as chamas a distância média. Gaste 1 PF para manter e uma ação de movimento para: transpor uma fonte de fogo; detonar uma fonte (2d6 em pequena área, Reflexos reduz à metade); queimar um alvo, sem teste; ou absorver uma fonte. Absorver uma magia inimiga de nível 1 ou 2 a cancela e recupera 1 PF.','','2d6']
]);
grimorio('agua',[
  ['Raio de Geada','p','Ar gelado causa 1d6 de dano e deixa o alvo lento até o fim do seu próximo turno.','Fortitude evita o lento.','1d6'],
  ['Escudo de Gelo','r','Quando você ou um aliado próximo é atacado, o alvo ganha +1 na DN contra esse ataque. Também pode ser ação padrão.'],
  ['Chão Escorregadio','p','Uma área pequena, a distância curta, congela e vira terreno difícil.','Reflexos. Se falhar, o alvo fica caído.'],
  ['Purificar Água','p','Escolha: limpar até 1 litro de água, ou encher um frasco com água potável tirada do ar.'],
  ['Prisão de Gelo','p','Um alvo a distância curta fica imobilizado. Um teste de Força DT 12 quebra o gelo.','Reflexos evita o efeito.'],
  ['Névoa Obscurecente','p','Névoa densa em uma área pequena centrada em você, por 1d4 turnos. Testes de Esgueirar-se dentro dela têm Vantagem.']
],[
  ['Impacto Glacial','p','Uma massa de umidade esmaga um alvo a distância média: 3d6 de dano. Se ele estiver em uma fonte de água, gaste 1 PF para causar 3d6+3.','Fortitude reduz o dano à metade.','3d6'],
  ['Mordaça de Gelo','p','Um projétil congela o rosto de um alvo a distância média: 2d8 de dano e silenciado por 1d4 turnos. Perto de uma fonte de água, 2d8+8.','Fortitude reduz o dano à metade e evita o silenciado.','2d8'],
  ['Armadura de Gelo','p','Toque em um alvo: ele ganha +1 na DN e RD 2 por 1d4 turnos.'],
  ['Caminho de Gelo','p','Uma trilha de gelo de até uma distância longa atravessa vãos ou sobe paredes, por 1d4 turnos. Quem usar testa Reflexos (DT 12) para não cair.'],
  ['Respirar na Água','p','Toque em um alvo: ele respira debaixo d’água por uma cena.']
],[
  ['Tempestade de Gelo','p','Nevasca em uma área grande, a distância média, por 1d4+1 turnos. Bloqueia a visão. Quem entra ou começa o turno nela sofre 4d6 de dano e anda metade.','Reflexos reduz o dano à metade.','4d6'],
  ['Túmulo de Gelo','p','Um alvo a distância média fica congelado por 1d4+1 turnos ou até o gelo, com 25 PV, ser destruído.','Fortitude. Se passar, sofre 4d6 de dano e não congela.','4d6'],
  ['Controle de Água','p','Pelo resto da cena você controla as águas a distância média. Gaste 1 PF para manter e uma ação de movimento para: criar uma onda em linha curta (1d6+4, Reflexos reduz à metade); partir a água e abrir caminho; mover um corpo d’água (sobre alguém, deixa lento, ou imobilizado com 2 PF); ou criar água não potável.','','1d6+4']
]);
grimorio('terra',[
  ['Lançar Caco','p','Cacos de lixo atingem um alvo a distância média e causam 2d4+4 de dano.','','2d4+4'],
  ['Abrigo de Entulhos','p','Um alvo a distância curta ganha cobertura completa por 1d4+1 turnos. O abrigo tem 10 PV e 4 RD.','Reflexos. Quem passar pula para fora.'],
  ['Agarrão de Plástico','p','Um alvo a distância curta fica imobilizado. Ele pode gastar uma ação padrão para se soltar (Força DT 12).','Reflexos evita o efeito.'],
  ['Terreno Acidentado','p','O chão de uma pequena área, a distância curta, vira terreno difícil.'],
  ['Pele de Pedra','p','Toque em um alvo: ele ganha RD 1 e +1 na DN contra danos físicos por 1d4 turnos.'],
  ['Punho de Pedra','p','Toque em um alvo: por uma cena, seus ataques corpo a corpo causam +1d6 de dano. O primeiro ataque pode empurrar.','Fortitude. Se falhar, é empurrado uma distância curta.','1d6']
],[
  ['Lança-Vergalhão','p','Um pedaço de metal enferrujado atinge um alvo a distância curta e causa 2d10 de dano.','Fortitude. Se falhar, fica doente. Se passar, sofre metade do dano.','2d10'],
  ['Armadura de Lixo','r','Você ganha RD 6 contra todo tipo de dano. Dura uma cena, mas acaba na primeira vez que reduzir dano.'],
  ['Muralha de Lixo','p','Uma parede com 2 ratos de altura, a distância média, bloqueia visão e movimento. Tem 25 PV e 3 RD.'],
  ['Saraivada de Cacos','p','Cacos rasgam um alvo a distância média: 2d6+2 de dano e sangrando até estancar. Perto de uma parede, 2d6+4 e 2 acúmulos de sangramento.','Fortitude reduz o dano à metade e evita o sangramento.','2d6+2'],
  ['Abraço do Esgoto','p','O chão vira lama pegajosa. O alvo fica imobilizado, com Desvantagem em testes de Força e Ligeireza, e sofre 1d4+2 de dano por turno.','Atletismo anula. O alvo tenta de novo no fim de cada turno.','1d4+2']
],[
  ['Tempestade de Lixo','p','Um vórtice de lixo em uma grande área, a distância média, causa 4d8 de dano. A área vira terreno difícil por uma cena.','Reflexos reduz o dano à metade.','4d8'],
  ['Corpo de Metal','p','Gaste 1 PF por turno. Enquanto durar, você tem RD 5 contra todo dano e seus ataques corpo a corpo causam +2d6.','','2d6'],
  ['Controle da Terra','p','Pelo resto da cena você controla a terra a distância média. Gaste 1 PF para manter e uma ação de movimento para: erguer uma muralha (15 PV, 3 RD, 2 turnos); abrir uma fissura (Reflexos ou fica caído); enterrar um alvo (Reflexos ou fica imobilizado por 1d4 turnos); ou catapultar um projétil de 2d6.','','2d6']
]);
grimorio('eletricidade',[
  ['Choque Estático','p','Toque em um alvo com um acerto desarmado. Se acertar, causa +1d6 de dano.','Fortitude. Se falhar, fica paralisado.','1d6'],
  ['Corrente Elétrica','p','Um raio atinge um alvo a distância média com 1d6+2 de dano e salta para outros a até um passo, com −1 de dano por salto.','Reflexos anula, do segundo alvo em diante.','1d6+2'],
  ['Ímã de Bolso','p','Você usa um objeto metálico de peso 1 ou menos, a distância curta, como extensão das suas patas.'],
  ['Desfibrilador','p','Toque em um rato com 0 PV: ele estabiliza e levanta com 1 PV até o fim da cena. Se não for curado nesse tempo, volta a morrer.'],
  ['Arma Chocante','m','Encoste em uma arma: o próximo ataque que acertar causa +1d4 de dano.','','1d4'],
  ['Puxão Magnético','m','Escolha: puxar um objeto pequeno de metal, a distância longa, para sua mão; ou puxar um inimigo de armadura.','Fortitude, para o inimigo.']
],[
  ['Vórtice Magnético','p','Um vórtice em pequena área, a distância média, puxa todos para o centro e causa 2d4 de dano por turno, durante 2d4 turnos.','Fortitude evita o efeito.','2d4'],
  ['Sobrecarga Sináptica','p','Um alvo a distância média sofre 1d6 de dano e passa a agir de forma aleatória.','Fortitude, a cada turno.','1d6'],
  ['Surto de Adrenalina','p','O alvo ganha uma ação padrão extra por 1d4 turnos.'],
  ['Raio Concentrado','p','Um raio atinge um alvo a distância curta e causa 4d6 de dano.','Fortitude. Se falhar, larga o que estiver segurando.','4d6'],
  ['Puxar Arma','p','Você arranca e pega um item de metal que um alvo segura, a distância longa.','Fortitude evita o efeito.']
],[
  ['Cadeia de Raios','p','Um raio atinge um alvo a distância média com 4d6 de dano e salta para outros a distância curta, com 1 dado a menos por salto. Cada fonte de eletricidade perto de você dá +1 dado.','Reflexos reduz à metade e interrompe o salto.','4d6'],
  ['Propulsão Voltaica','p','Toque em um alvo: ele voa a até uma distância média do chão pelo resto da cena, com +3 metros de deslocamento.'],
  ['Controle de Energia','p','Pelo resto da cena você controla a eletricidade a distância média. Gaste 1 PF para manter e uma ação de movimento para: dar uma reação extra a um alvo; eletrizar (Fortitude ou paralisado por 1 turno, uma vez por cena); sugar uma fonte e recuperar 1 PF; ou, com uma ação completa, esgotar toda a energia e causar 4d6 em todos na área.','','4d6']
]);
grimorio('hipnotica',[
  ['Zunido Paralisante','p','Um alvo a distância média sofre 1d4 de dano.','Vontade. Se falhar, fica atordoado.','1d4'],
  ['Canto de Encorajamento','p','Você e aliados a distância curta que o ouçam ganham +1 em ataques e testes de Vontade até o início do seu próximo turno.'],
  ['Sussurro Tagarela','p','Um alvo a distância curta fica com Desvantagem em Lábia e Vontade por uma cena.','Vontade evita o efeito até o fim do dia.'],
  ['Distração Auditiva','p','Você cria um som em um ponto a distância média. Quem ouvir faz um teste.','Investigar. Se falhar, acredita no som.'],
  ['Telepatia','p','Conecta até 2 alvos em comunicação mental a distância longa, por 1 dia.'],
  ['Pulso Dissonante','p','Um alvo a distância média sofre 1d6+2 de dano. Se já estiver abalado, 2d6+4.','Vontade evita o dano, mas deixa abalado.','1d6+2']
],[
  ['Sono','p','Um alvo a distância média dorme por uma cena.','Vontade evita o efeito.'],
  ['Hino de Coragem','p','Você e aliados a distância curta que o ouçam ganham 3d6 + sua Manha de PV temporários por uma cena.','','3d6+man'],
  ['Amizade Momentânea','p','Um alvo que você tocar te considera um amigo por uma cena e não te prejudica, a menos que você o ataque.','Vontade evita o efeito.'],
  ['Despertar Fúria','p','Um alvo a distância média fica descontrolado, com +1 de Força, +10 PV e +4 em ataques físicos.','Vontade evita o efeito.'],
  ['Área de Silêncio','p','Uma esfera pequena ao seu redor não deixa passar som por 1d4+1 turnos. Esgueirar-se contra audição passa sempre, e nenhuma magia Hipnótica ou Divina funciona nela.']
],[
  ['Tormento Ilusório','p','Um alvo a distância média vê seu pior pesadelo: 5d6 de dano, e mais 1d6 no início de cada turno. Não mata: ao zerar a vida, ele fica caído e vulnerável.','Vontade evita. Um novo teste por turno encerra o dano contínuo.','5d6'],
  ['Canção do Rato-Rei','p','Todos os inimigos a distância curta que te ouçam ficam fascinados até o fim do turno ou até sofrerem dano.','Vontade evita o efeito.'],
  ['Manto da Irrelevância','p','Você e aliados em uma pequena área ficam difíceis de notar até o fim do turno. Quem tentar atacar um de vocês testa antes.','Vontade. Se falhar, o inimigo perde a ação.']
]);
grimorio('dorime',[
  ['Migalha Abençoada','p','Toque em um aliado: ele recupera 1d6 + Manha de PV.','','1d6+man'],
  ['Bênção da Comunidade','p','Toque em um alvo, que pode ser você: +1 em todos os testes de resistência por 1d4 turnos.'],
  ['O Chamado do Banquete','p','Você e aliados a distância curta que te ouçam ganham Vantagem em Faro ou Iniciativa na cena.'],
  ['Escudo da Sorte','r','Quando você ou um aliado a distância curta é atacado, o alvo ganha +2 na DN contra esse ataque.'],
  ['Trocar Fartura','p','Toque em um alvo: vocês trocam de fome. Quem estava saciado fica faminto, e o contrário.'],
  ['Mordida Abençoada','p','Toque em um alvo: até o fim da cena, seus ataques causam +2 de dano e os críticos recuperam 1 PF de um aliado.']
],[
  ['Cura em Comunhão','p','Você e todos os aliados a distância curta recuperam 1d4 + Manha de PV.','','1d4+man'],
  ['Aura de Fartura','p','Você e todos os aliados a distância curta ganham 2d8 + Manha de PV temporários.','','2d8+man'],
  ['Sorte Desviada','r','Quando um aliado a distância média tem uma falha crítica, ela vira uma falha normal.'],
  ['Restaurar Vigor','p','Toque em um aliado e cure uma condição: doente, exausto, abalado, envenenado ou lento.'],
  ['Golpe de Sorte','p','Toque em um alvo: a arma dele causa +1d6 de dano e o multiplicador de crítico sobe em 1, por 1d4−1 turnos.','','1d6']
],[
  ['Fome do Devoto','p','Um alvo a distância média sofre o dobro de todos os PV que você curou em aliados nesta cena, até 40.','Vontade reduz à metade, mas deixa amedrontado e confuso.'],
  ['Mesa do Rei Gordo','p','Até 3 aliados a distância média recebem uma migalha dourada, que dura uma cena. Ela anula um dano recebido ou cura 2d8 de vida.','','2d8'],
  ['Retorno da Fartura','p','Toque em um aliado com 0 PV, ou morto por dano: ele levanta na hora com 3d6 + Manha de PV.','','3d6+man']
]);
grimorio('emirod',[
  ['Toque do Vazio','p','Toque em um alvo. Se acertar, causa 2d6 + Manha de dano não letal.','','2d6+man'],
  ['Sussurro Inquietante','p','Um alvo a distância média fica abalado ou silenciado por 1d4 turnos.','Vontade evita. Se falhar, também fica amedrontado por 1 turno.'],
  ['Passo Silencioso','r','Um alvo a distância curta que acertou um ataque rola de novo e fica com o pior resultado.'],
  ['Marca do Azarado','p','Um alvo a distância média fica com −1 na DN e −1 em testes de resistência por 1d4 turnos.','Vontade evita o efeito.'],
  ['Visão Obscura','p','Um alvo a distância média vê a própria morte: fica cego por 1d4−1 turnos (mínimo 1) e amedrontado.','Fortitude evita só o cego.'],
  ['Ferida Aberta','r','Quando um inimigo é ferido, ele sofre dano adicional igual à sua Manha e não pode se curar por 1d4 turnos.']
],[
  ['Filho do Estalo','p','Um parasita entra em um alvo a distância curta por 1d4+1 turnos, ou até ele passar em Fortitude DT 15. Cada PF que você usar causa 1d6 de dano nele.','Fortitude evita o efeito.','1d6'],
  ['Pálpebra do Vazio','p','Um alvo a distância média fica vulnerável e foge de você por 1d4 turnos.','Vontade evita, mas deixa amedrontado por 1 turno.'],
  ['Sem Nome','p','Um alvo a distância curta esquece as últimas horas e não usa habilidades por 1d4−1 turnos (mínimo 1).','Vontade evita, mas deixa frustrado por 1 turno.'],
  ['Herança de Carne','p','Toque em um alvo: 2d6 + Manha de dano. Um aliado a distância curta recupera PV igual ao dano causado.','Fortitude reduz o dano à metade.','2d6+man'],
  ['Última Confissão','p','Você engole os olhos de um alvo, vivo ou morto, e vê até 3 cenas importantes que ele presenciou.']
],[
  ['Toque de emiroD','p','Toque em um alvo e ordene que o corpo desligue.','Fortitude. Se falhar, cai para 0 PV, desmaiado. Se passar, sofre 5d6 de dano não letal.','5d6'],
  ['Dívida de Sangue','p','Um alvo a distância média recebe a Marca da Morte: perde 2d6 de vida no início de cada turno, e toda cura nele vira dano.','Vontade evita a marca, mas causa 3d6 de dano não letal.','2d6'],
  ['Eco da Carne','p','Toque em um cadáver: ele se levanta por uma cena e obedece ordens simples como ação de movimento. Com 1 PF e uma reação, recebe um ataque no lugar de um aliado. Ao morrer, ou quando você mandar, explode: 2d6 em área curta. Tem metade dos PV que tinha em vida (mínimo 10), DN 8 + sua Manha, +1 de RD e o dobro da carga, e é imune a medo, veneno, doenças e efeitos mentais.','','2d6']
]);
grimorio('ratazana',[
  ['Unguento de Mofo','p','Toque em um alvo: ele recupera 1d4 + Manha de PV por turno, durante 1d4 turnos. A cura aumenta em 2 para cada aliado sob o mesmo efeito.','','1d4+man'],
  ['Dentes da Colônia','m','Seus ataques físicos causam +1d4 de dano por 1d4 turnos. O dano sobe 1 passo para cada alvo com o efeito ativo.','','1d4'],
  ['Casca Protetora','p','Toque em um alvo, que pode ser você: RD 2 contra todo dano até o fim da cena.'],
  ['Faro do Ninho','p','Até o fim da cena você sabe a direção dos aliados com menos da metade da vida, a distância longa, e não pode ser emboscado.'],
  ['Chamado das Pestes','p','Uma nuvem de pestes orbita um alvo por uma cena: +2 na DN contra ataques a distância. Com 1 PF e uma reação, disperse a nuvem e cause 1d6 de dano no alvo.','','1d6'],
  ['Voz do Ninho','p','Toque em um alvo e remova uma condição mental: abalado, amedrontado ou confuso.']
],[
  ['Marca da Matilha','p','Um alvo a distância média fica marcado: todo ataque nele causa +1d4 de dano, e o dado sobe 1 passo a cada aliado que acertar.','Fortitude evita o efeito.','1d4'],
  ['Reflexo do Ninho','r','Quando um alvo a distância curta é atacado, ele se move metade do deslocamento antes do golpe e evita o dano.'],
  ['Dívida do Ninho','p','Você puxa para si uma condição negativa de um alvo a distância curta. Em você, a duração e as penalidades caem pela metade.'],
  ['Toca Comum','p','Abre uma toca para 3 ratos em um ponto próximo. Dura uma cena ou até ser destruída (10 PV, 2 RD) e vale como refúgio neutro.'],
  ['Lembranças dos Antigos','p','Toque em um alvo e escolha uma perícia em que você é treinado. Por uma cena ele a usa com o seu nível. Se já for treinado, somem os níveis.']
],[
  ['Abraço da Colônia','p','Todos os aliados a distância curta recuperam 3d6 + Manha de PV por 1d4 turnos.','','3d6+man'],
  ['Instinto Primal','p','Você e aliados a distância média ficam imunes a amedrontado por uma cena e ganham +2 na margem de ameaça. Cada crítico errado soma +1, até alguém acertar.'],
  ['Nós Somos o Ninho','p','Todos os aliados em área longa, até os que estão morrendo, dividem uma vida só por uma cena: a soma dos PV atuais mais sua Manha para cada rato conectado. Quem se afastar além de uma distância longa sai com a sua parte. Se ela zerar, quem levou o golpe entra em morrendo e os outros perdem metade da vida.']
]);

// Códigos de honra: a promessa e o benefício.
const CODIGOS = [
  ['dorime','migalha','Migalha Partilhada','Ao encontrar comida, ofereça o primeiro pedaço a um aliado antes de comer.','Cada ração que você come conta como duas.'],
  ['dorime','otimista','Otimista Cômico','Em cada interlúdio, conte em voz alta uma notícia boa ou um plano mirabolante.','Se o grupo reagir bem, você e um aliado recuperam 1 PF.'],
  ['dorime','brinde','Brinde Solidário','Sempre que comer, agradeça em voz alta.','Ao fazer isso em um interlúdio, todos os aliados recuperam 1 PV extra.'],
  ['dorime','sortudo','Rato Sortudo','Diante de um artefato humano desconhecido, seja o primeiro a se oferecer para tocá-lo.','Uma vez por sessão, role de novo um teste de resistência que falhou e aceite o segundo resultado.'],
  ['dorime','celebracao','Celebração','Após um evento tenso, pare e faça um barulho comemorativo.','Ao celebrar, você recupera 1 PF.'],
  ['dorime','esperanca','Esperança','Nunca deixe um aliado para trás por vontade própria.','Ao lado de um aliado, você ganha +1 na DN.'],
  ['emirod','silencio','Silêncio','Em cada interlúdio, conte uma mentira sobre um aliado. O grupo testa Faro contra sua Lábia.','Vantagem em Lábia para mentir.'],
  ['emirod','morte','Morte','Ao ver qualquer ser morto ou morrendo, gaste uma ação de movimento para saudar a morte.','Você ganha um turno extra para sair de morrendo.'],
  ['emirod','verdade','Verdade Crua','Quando um aliado fizer um plano, aponte o pior cenário possível.','Vantagem em Vontade para resistir a amedrontado.'],
  ['emirod','segredo','Segredo','Uma informação que você conseguiu escondido só pode ser contada a um rato.','Vantagem em Esgueirar-se quando se move sozinho.'],
  ['emirod','azarado','Azarado','Aceite toda falha crítica: nada de habilidades que rolam de novo.','A cada falha crítica, você ganha 1 PF.'],
  ['emirod','sombra','Sombra','Em cada ambiente escuro novo, pare, feche os olhos e conte até 3.','Vantagem em Iniciativa no escuro completo.'],
  ['ratazana','protetor','Protetor','Se um aliado sofrer um acerto crítico, tente ajudá-lo no seu próximo turno.','Ao ajudar um aliado com a ação padrão, sua ação de movimento te leva até ele sem custo.'],
  ['ratazana','remediador','Remediador','Antes de cada interlúdio, pergunte a cada um do grupo se está ferido.','Suas curas com Remediador recuperam +1 PV.'],
  ['ratazana','coletor','Coletor','Ao fim de cada aventura, leve algo de volta para o grupo.','Vantagem em Sobrevivência para achar comida, água ou abrigo.'],
  ['ratazana','anciao','Ancião','Siga o conselho direto de um rato visivelmente mais velho, mesmo discordando.','Identificar criaturas com Sabedoria da Colônia tem DT 10 em vez de 12.'],
  ['ratazana','xama','Xamã','Não comece combate contra pestes. Você pode se defender, mas não matar.','Uma vez por cena, acalme uma peste hostil com Adestrar como ação de movimento.'],
  ['ratazana','instinto','Instinto','Em cada ambiente novo, pare na entrada, fareje e declare se é seguro.','Ao passar em um teste contra emboscada, um aliado próximo que falhou também passa.']
].map(([deus,id,nome,promessa,ganho])=>({id,deus,nome,promessa,ganho}));

const COMPLEMENTOS = [
  ['barata','Economia','+0 PF','Diminui o custo da magia em 1 PF, até o mínimo de 1.'],['forte','Potência','+1 PF','Soma sua Esperteza no dano ou na cura.'],['longa','Duração','+1 PF','Dobra a duração da magia.'],
  ['rapida','Rapidez','+2 PF','Lança a magia com ação de movimento.'],['oculta','Furtividade','+2 PF','Lança a magia sem sair da furtividade.']
].map(([id,nome,custo,desc])=>({id,nome,custo,desc}));

// De onde vêm as magias do rato: quantas, de quais listas e até que nível.
function magiasDe(f,k){
  const {classe,nivel,escolhas,degraus,habs,melhoras,atr,niveis,mochila}=k, fontes=[], arc=['fogo','agua','terra','eletricidade'], todas=ESCOLAS.map(e=>e.id);
  const tem=id=>habs.some(h=>h.id===id), conta=id=>habs.filter(h=>h.id===id).length, topo=Math.min(3,1+melhoras);
  const deCla=(cl,esc,multi)=>{
    const max=multi?1:topo, n=multi?1:nivel, e=esc&&esc[0]&&esc[0][0], F=(per,qtd,listas,x)=>fontes.push({id:multi?'multi_'+cl.id:'classe',nome:cl.hab[0],classe:cl,per,qtd,listas,max,...(x||{})});
    if(cl.id==='bardo') F('artes',2+n-1,['hipnotica'],{fixas:['hipnotica12']});
    if(cl.id==='clerigo') F('religiao',2+Math.floor(n/2),e?[e]:[],{falta:'Escolha a divindade na aba Classe.'});
    if(cl.id==='engenhoqueiro') F('engenhoquice',3+n-1,arc);
    if(cl.id==='mago') F('magico',3+n-1,e?[e,...(!multi&&tem('mago_secundario')&&f.escola2?[f.escola2]:[])]:[],{falta:'Escolha a escola focada na aba Classe.'});
    if(cl.id==='feiticeiro'){F('magico',3,todas,{max:1,livre:1});if(!multi)for(let i=2;i<=topo;i++)fontes.push({id:'sangue'+i,nome:`Magia no Sangue, nível ${i} de magia`,classe:cl,per:'magico',qtd:2+(tem('feiticeiro_presente')?1:0),listas:todas,min:i,max:i,livre:1})}
  };
  if(classe) deCla(classe,escolhas);
  degraus.forEach(d=>d.multi&&deCla(d.multi,(d.multiEsc||[]).filter(Boolean),true));
  const deusDe=()=>{if(classe&&['clerigo','paladino'].includes(classe.id))return escolhas[0]&&escolhas[0][0];const d=degraus.find(d=>d.multi&&['clerigo','paladino'].includes(d.multi.id));return d&&d.multiEsc&&d.multiEsc[0]&&d.multiEsc[0][0]};
  const deus=deusDe()||null, maxGeral=classe&&classe.tipo==='Arcanista'||classe&&classe.id==='engenhoqueiro'?topo:1;
  if(tem('feral_ancestral')) fontes.push({id:'ancestral',nome:'Poder Ancestral',per:'magico',qtd:Math.floor(nivel/2),listas:arc,max:1});
  if(tem('paladino_aprendizado')) fontes.push({id:'aprendizado',nome:'Aprendizado Divino',per:'religiao',qtd:Math.floor(nivel/2),listas:deus?[deus]:[],max:1});
  const aprendiz=conta('magia_aprendiz'), per0=fontes.length?fontes[0].per:'magico';
  // Espaço mental só aparece para quem tem como aprender fora da classe: Aprendiz de Magia ou pergaminho.
  const salvas=((f.magias||{}).mente||[]).filter(Boolean).length, rolos=mochila.filter(x=>/^perg/.test(x.it.id)&&+x.it.id.slice(4)<=maxGeral).length;
  const vagas=Math.max(aprendiz,Math.min(atr.esp,Math.max(aprendiz,salvas)+rolos));
  if(vagas>0) fontes.push({id:'mente',nome:'Espaços Mentais',per:per0,qtd:vagas,obriga:aprendiz,listas:todas,max:maxGeral});
  const visto=new Set(), sabe=[];
  for(const s of fontes){
    (s.fixas||[]).forEach(id=>{visto.add(id);sabe.push({m:achar(MAGIAS,id),s})});
    s.min=s.min||1; s.lista=[]; let l=(f.magias||{})[s.id]||[]; if(s.id==='mente') l=l.filter(Boolean);
    for(let i=0;i<s.qtd;i++){const m=achar(MAGIAS,l[i]),ok=m&&!visto.has(m.id)&&s.listas.includes(m.esc)&&m.n<=s.max&&m.n>=s.min?m:null;s.lista.push(ok);if(ok){visto.add(ok.id);sabe.push({m:ok,s})}}
    if(s.obriga===undefined) s.obriga=s.qtd;
    s.vazias=Math.max(0,s.obriga-s.lista.filter(Boolean).length);
  }
  const carrega=id=>mochila.some(x=>x.it.id===id), extra=(carrega('catalisador')?-1:0)+(carrega('instabilizador')?1:0);
  const conj={}; for(const s of fontes) if(!conj[s.per]){const p=achar(PERICIAS,s.per);conj[s.per]={per:s.per,nome:p.nome,atr:p.atr,resist:8+atr[p.atr]+(niveis[s.per]||0)+(carrega('instabilizador')?1:0)}}
  const semItem=[...new Set(sabe.filter(x=>!x.s.livre&&!(classe&&classe.id==='feiticeiro')).map(x=>achar(ESCOLAS,x.m.esc).item))].filter(id=>!carrega(id));
  // Só o que este rato pode usar: cada lista com o nível máximo.
  const acesso={}; for(const s of fontes) for(const e of s.listas) acesso[e]=Math.max(acesso[e]||0,s.max);
  return {acesso,topo:classe?topo:0,fontes,sabe,conj,deus,semItem,extra,natural:tem('magia_natural'),magico:sabe.length>0||fontes.length>0,codigo:deus?CODIGOS.find(x=>x.id===f.codigo&&x.deus===deus)||null:null,
    mago:!!(classe&&classe.id==='mago'),complementos:(f.complementos||[]).map(x=>achar(COMPLEMENTOS,x)).filter(Boolean)};
}
const dtMagia = (m,k) => 10+CUSTO_MAGIA[m.n]+k.extra;
const dadoMagia = (m,atr) => m.dado.replace('man',atr.man).replace('esp',atr.esp).replace(/\+0$/,'').replace(/\+-/,'-');
