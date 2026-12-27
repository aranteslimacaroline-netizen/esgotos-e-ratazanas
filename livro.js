// Livro de regras. Cada capítulo tem temas: "# Título" abre um tema, "- " faz lista, "|" faz tabela, "> " é regra combinada na mesa.
// Raças, origens, classes, habilidades, itens, magias e condições vêm dos mesmos dados que a ficha usa.
const temas = txt => txt.trim().split(/^# /m).filter(Boolean).map(b=>{const i=b.indexOf('\n');return {t:b.slice(0,i<0?undefined:i).trim(),x:i<0?'':b.slice(i+1).trim()}});
const tabela = (cab,linhas) => ['|'+cab.join('|'),...linhas.map(l=>'|'+l.join('|'))].join('\n');
const somaAtr = m => Object.entries(m).map(([k,v])=>`${v>0?'+':'−'}${Math.abs(v)} ${achar(ATRIBUTOS,k).nome}`).join(', ');
const nomePer = id => achar(PERICIAS,id).nome;
const nv = x => x.preco===null||x.preco===undefined?'não se compra':x.preco+' T$';
const dec = n => String(n).replace('.',',');

const LIVRO = [
{id:'comeco',nome:'Começando',temas:()=>temas(`
# O que é este jogo
Esqueça masmorras, dragões e cavaleiros de armadura brilhante. Em Esgotos & Ratazanas você joga com um rato. RPG é um jogo de contar histórias em grupo, com regras para deixar tudo emocionante e imprevisível.
- **O Mestre:** narra o mundo, controla os inimigos e apresenta os desafios.
- **Os jogadores:** cada um cria um rato, com pontos fortes e fracos.
- **A história:** é uma conversa. O Mestre descreve a cena e os jogadores dizem o que seus ratos fazem.
- **Os dados:** decidem se as ações arriscadas dão certo.
O objetivo não é ganhar. É criar uma história divertida, caótica e heroica sobre criaturas pequenas com sonhos grandes e estômagos vazios.
# O teste básico
Você só rola quando a ação pode falhar. O Mestre diz qual atributo e perícia usar e define a Dificuldade de Teste (DT).
**2d6 + atributo + nível da perícia = resultado**
Se o resultado for igual ou maior que a DT, você tem sucesso.
# Os cinco atributos
- **Força:** poder físico bruto. Dita o dano corpo a corpo e a capacidade de carregar coisas.
- **Vigor:** resistência física. Dita os pontos de vida e a resistência a venenos e doenças.
- **Ligeireza:** agilidade e reflexos. Dita a defesa natural e a velocidade.
- **Esperteza:** inteligência lógica. Dita a quantidade de perícias e o limite mental.
- **Manha:** esperteza de rua. Dita a capacidade social, a percepção e a força de vontade.
`)},
{id:'pericias',nome:'Perícias',temas:()=>{
  const usos={
    fortitude:'- **Manter o fôlego:** para correr ou prender a respiração, DT 8, mais 2 por teste anterior.',
    acrobacia:'- **Amortecer queda:** reduz o dano em 1d4, mais 1d4 para cada 2 pontos acima da DT.',
    cavalgar:'- Cavalgar gasta uma ação de movimento.',
    magico:'- **Identificar magia arcana:** reação, DT 8 + nível da magia.',
    engenhoquice:'- **Criar engenhoca:** DT 8 para algo simples, 10 para mediano e 12 para difícil. Some 2 em situação agitada e 4 em complicada. O objeto para de funcionar no fim da cena.\n- **Consertar engenhoca:** leva 3 turnos. DT 8 para pequena, 10 para mediana e 12 para grande. Some 2 se for de complexidade mediana e 4 se for complexa.\n- **Analisar tecnologia humana:** reação, DT 8 + 2 por tamanho. Diminui em 2 a DT de consertar.',
    remediador:'- Sem kit de socorro, você tem desvantagem.\n- **Primeiros socorros:** ação padrão, DT 12, para reanimar um aliado que está morrendo.\n- **Cuidados médicos:** em um interlúdio, DT 10, cura o dobro de vida de um alvo.\n- **Tratamento:** em um interlúdio, teste contra a DT da doença. Se passar, o alvo ganha +2 para resistir a ela.',
    sabedoria:'- **Lendas da colônia:** em um interlúdio, DT 10. Todos recuperam 2 pontos de foco extras.\n- **Identificar criatura:** reação, DT 12, para descobrir uma informação importante.',
    sobrevivencia:'- **Identificar criatura:** reação, DT 12, para descobrir uma informação importante.\n- **Rastrear:** DT 12 para um ser, 10 para um bando pequeno e 8 para um bando grande. Some 2 em terreno médio e 4 em difícil.',
    adestrar:'- **Acalmar animal:** ação completa.\n- **Comandar animal:** ação de movimento. DT 10 se o animal for seu e 15 se não for.',
    labia:'- **Acalmar:** alguém amedrontado (DT 10) ou frustrado (DT 15).\n- **Mentir:** Lábia contra o Faro do alvo. Mentira muito implausível tem desvantagem.',
    religiao:'- **Acalmar:** alguém amedrontado (DT 10) ou frustrado (DT 15).\n- **Identificar magia divina:** reação, DT 8 + nível da magia.\n- **Informação:** responde questões religiosas. DT 8 para simples, 12 para complexas e 15 para enigmas.'
  };
  return [{t:'Como funcionam',x:'Perícias são as habilidades treinadas do rato. Ao fazer um teste, você soma o nível da perícia, de 1 a 3, ao resultado dos dados e ao atributo.\nQuem escolhe um Ofício escolhe também uma especialização e ganha de graça um item ligado a ela.'},
  ...ATRIBUTOS.map(a=>({t:'Perícias de '+a.nome,x:PERICIAS.filter(p=>p.atr===a.id).map(p=>`**${p.nome}.** ${p.desc}${usos[p.id]?'\n'+usos[p.id]:''}`).join('\n')}))]}},
{id:'criar',nome:'Criando seu rato',temas:()=>[...temas(`
# Passo a passo
- Pense em quem é o seu rato: nome, o que faz, em qual reino mora e como se comporta.
- Os cinco atributos começam em 1. Distribua 3 pontos entre eles.
- Escolha a raça, que dá mais atributos, a vida e o foco iniciais. No início, nenhum atributo passa de 3.
- Escolha a origem, que dá duas perícias e uma habilidade única.
- Escolha perícias extras de acordo com a Esperteza.
- Seu rato começa no nível 0, sem classe.
# Vida, foco e defesa
- **Pontos de vida:** vida da raça + Vigor. A classe soma mais vida e Vigor outra vez.
- **Pontos de foco:** foco da raça + Manha. A classe soma mais foco e Manha outra vez.
- **Defesa natural (DN):** é o número que o inimigo precisa tirar para acertar você. DN = 8 + Ligeireza.
- **Redução de dano (RD):** é tirada de todo dano que você sofre.
> O livro cita 6 em um trecho e 8 na conta da DN. Nesta mesa vale 8.
`),
  {t:'Raças',x:RACAS.map(r=>`**${r.nome}.** ${r.desc}\n- ${somaAtr(r.mod)}. Vida ${r.pv}, foco ${r.pf}.${r.hab?`\n- **${r.hab[0]}:** ${r.hab[1]}`:''}`).join('\n')},
  {t:'Origens',x:ORIGENS.map(o=>`**${o.nome}.** ${o.desc}\n- Perícias: ${o.per.map(nomePer).join(' e ')||'duas à sua escolha'}.\n- **${o.hab[0]}:** ${o.hab[1]}`).join('\n')},
  {t:'Mutações dos Esgotus',x:'Mutações poderosas, cada uma com um preço em atributo.\n'+MUTACOES.map(m=>`- **${m.nome}** (−1 ${achar(ATRIBUTOS,m.custo).nome}): ${m.desc}`).join('\n')}]},
{id:'classes',nome:'Classes e níveis',temas:()=>[...temas(`
# O Queijo Sagrado
Ninguém escolhe uma classe: ela é conquistada. Quem encontra e come um pedaço do raríssimo Queijo Sagrado desperta seu potencial e vira nível 1.
Do nível 2 ao 6, o Mestre dá um novo nível quando o grupo completa um objetivo importante da história, como derrotar um grande antagonista ou unir duas colônias rivais.
> Se a classe der uma perícia que você já tem, ela não sobe de nível. Você ganha 1 ponto para pôr em outra perícia.
# O que você ganha em cada nível
|Nível|Recompensa
|1|Habilidade assinatura da classe
|2|Habilidade e aumento de perícia
|3|Melhora da assinatura ou multiclasse, e aumento de atributo
|4|Habilidade e aumento de perícia
|5|Habilidade e aumento de atributo
|6|Melhora da assinatura e habilidade
- **Aumento de perícia:** sobe perícias de 1 para 2, ou de 2 para 3. A quantidade é o número de perícias da classe, menos 1, mais a sua Esperteza.
- **Aumento de atributo:** +1 em um atributo, até o máximo de 5.
- **Multiclasse:** em vez de melhorar a sua assinatura, você pega a de outra classe. Ela nunca melhora, e você não ganha a vida nem o foco dessa classe.
- **Habilidade:** pode ser da sua classe ou geral.
`),...['Combatente','Especialista','Arcanista'].map(t=>({t:{Combatente:'Combatentes',Especialista:'Especialistas',Arcanista:'Arcanistas'}[t],x:{Combatente:'Muita vida, pouco foco e poucas perícias. Ficam na linha de frente.',Especialista:'Vida e foco medianos e muitas perícias. São os principais investigadores.',Arcanista:'Pouca vida e muito foco. São as classes mágicas e os principais suportes.'}[t]+'\n'+CLASSES.filter(k=>k.tipo===t).map(k=>`- **${k.nome}:** ${k.desc}`).join('\n')})),
  ...CLASSES.map(k=>{const v=EVOLUCAO[k.id];return {t:k.nome,x:`${k.desc}\n- **Vida:** +${k.pv} + Vigor no nível 1, e +${v.pvn} + Vigor por nível.\n- **Foco:** +${k.pf} + Manha no nível 1, e +${v.pfn} + Manha por nível.\n- **Perícias:** ${k.per.map(nomePer).join(', ')}.\n**Assinatura: ${k.hab[0]}.** ${k.hab[1]}\n**Quando melhora.** ${v.mel}${k.esc?`\n**${k.esc.titulo}** (escolha ${k.esc.n})\n`+k.esc.op.map(o=>`- **${o[1]}:** ${o[2]}`).join('\n'):''}\n**Habilidades de classe**\n${HAB.filter(h=>h.de===k.id).map(h=>`- **${h.nome}:** ${h.desc}`).join('\n')}`}})]},
{id:'gerais',nome:'Habilidades gerais',temas:()=>[{t:'Como pegar',x:'Ao subir de nível, você pode escolher uma habilidade geral no lugar de uma habilidade de classe. Qualquer classe pode ter qualquer uma.'},
  ...Object.entries(GRUPOS_HAB).map(([g,n])=>({t:n.replace(/^Gerais: /,'').replace(/^./,z=>z.toUpperCase()),x:HAB.filter(h=>h.de===g).map(h=>`- **${h.nome}${h.custo?` (−1 ${achar(ATRIBUTOS,h.custo).nome})`:''}:** ${h.desc}`).join('\n')}))]},
{id:'equipamento',nome:'Equipamento',temas:()=>{
  const g=n=>ITENS.filter(i=>i.grupo===n), itens=n=>tabela(['Item','Para que serve','Peso','Valor'],g(n).map(i=>[i.nome,i.desc,dec(i.peso),nv(i)])), cr=['6-6','5-6','5-5','5-4','4-4'];
  const armas=n=>tabela(['Arma','Dano','Crítico','Peso','Valor'],g(n).map(i=>[`${i.nome}. ${i.tipo}.${i.nota?' '+i.nota:''}`,(i.dado==='desarmado'?'desarmado + 2':i.dado+(i.mais?' + '+i.mais:''))+(i.atr&&i.dado!=='desarmado'?' + '+achar(ATRIBUTOS,i.atr).nome:''),`${cr[i.margem]}/${i.mult}x`,dec(i.peso),nv(i)]));
  return [{t:'Tampinhas e carga',x:'A moeda de Casus é a tampinha (T$). Quem começa em um nível mais alto recebe mais.\n'+tabela(['Nível','Tampinhas'],TAMPINHAS.map((t,i)=>[i,t+' T$']))+'\nSua carga máxima é **Força x 2 + 2**. Cada item tem um peso.\n> O livro para no nível 5. Nesta mesa, o nível 6 começa com 80 T$.'},
  ...temas(`
# Crítico e margem de ameaça
Em um ataque crítico, você multiplica a quantidade de dados de dano pelo multiplicador da arma: 1d6 com 2x vira 2d6. A margem de ameaça diz o menor resultado nos dados que já é crítico.
|Margem|Valor mínimo
|0|6-6
|1|5-6
|2|5-5
|3|5-4
|4|4-4
# Tipos de arma
- **Naturais:** garras e presas. Contam como desarmado e causam 1d4/2 + Força.
- **Improvisadas:** 1d4 + Força, e se destroem no fim da cena.
- **Uma mão:** também pode ser usada com as duas.
- **Duas mãos:** só funciona com as duas.
- **Leve:** pode usar Ligeireza no lugar de Força para acertar.
- **Pesada:** pede Vigor 3. Sem isso, você tem desvantagem.
- **Tecnológica:** pede Esperteza 3. Sem isso, desvantagem. Pode usar Engenhoquice no lugar de Arremessar.
- **Exótica e especial:** rara, às vezes proibida, e pode ter um efeito único.
Corpo a corpo usa Pancadaria com Força. A distância usa Arremessar com Ligeireza.
`),
  {t:'Armas corpo a corpo',x:armas('Armas corpo a corpo')},{t:'Armas a distância',x:armas('Armas a distância')},{t:'Proteções',x:itens('Proteções')},{t:'Tralhas de aventura',x:itens('Tralhas de aventura')},{t:'Componentes',x:itens('Componentes')},{t:'Poções e itens mágicos',x:itens('Poções e itens mágicos')},
  {t:'Melhorias de equipamento',x:'Uma arma ou proteção pode ser melhorada em um interlúdio, na forja ou por classes que saibam fazer isso. Cada item tem um número de espaços.\n'+[['corpo','Armas corpo a corpo'],['longe','Armas a distância'],['armadura','Proteções']].map(([k,n])=>`**${n}**\n`+tabela(['Melhoria','Efeito','Espaços','Valor'],MELHORIAS.filter(m=>m.para===k).map(m=>[m.nome,m.desc,m.esp,m.preco+' T$']))).join('\n')},
  ...temas(`
# Fabricação
Fazer um item costuma sair mais barato que comprar.
**Poções**, com Ofício (Química)
|Poção|DT|Custo
|Cura|12|3 componentes
|Foco|12|3 componentes
|Atributo|15|10 componentes
|Explosão|10|4 componentes
|Veneno|10|2 componentes
**Remédios**, com Ofício (Botânica). Cada um tira uma condição.
|Remédio para|DT|Custo
|Bêbado|8|2 ervas
|Cego|10|5 ervas
|Doente|15|10 ervas
|Frustrado|12|10 ervas
|Envenenado|10|5 ervas
**Armas e proteções**, com Ofício (Forja). Se falhar no teste, a sucata é perdida.
|Item|DT|Custo em sucata
|Simples ou proteção|10|metade do preço
|Pesada|12|metade do preço + 2
|Tecnológica|15|metade do preço + 2
|Exótica ou especial|18|igual ao preço
|Proibida|20|dano máximo sem o atributo, x 2
`)]}},
{id:'pestes',nome:'Pestes e barcos',temas:()=>{
  const t=tp=>tabela(['Nome','Vida','DN','RD','Movimento',tp==='Ajudante'?'Utilidade':'Leva'],PESTES.filter(p=>p.tipo===tp).map(p=>[p.nome,p.pv,p.dn,p.rd,p.mov,p.util]));
  return [{t:'Como conseguir',x:'Montarias e ajudantes não se compram. São conquistados com adestramento, como recompensa ou por merecimento. Eles têm vida, RD e DN, e precisam comer.\nSe a vida de um deles chega a 0, ele morre, e quem tinha vínculo com ele fica frustrado.'},
  {t:'Montarias',x:t('Montaria')},{t:'Ajudantes',x:t('Ajudante')+'\nUma lesma pode levar até 2 ratos se não estiver carregando mais nada.'},{t:'Barcos',x:'Para usar um barco, você precisa de Ofício (Navegação).\n'+t('Embarcação')},
  {t:'Movimentos',x:'- **Normal:** igual ao de um rato comum.\n- **Dobro:** o dobro de um rato comum.\n- **Voo:** voa livremente fora de combate. Em combate, até uma distância média do chão.\n- **Escalada:** sobe paredes sem teste de Atletismo.\n- **Nado:** nada e mergulha em águas não tóxicas sem teste de Atletismo.'},
  {t:'Utilidades',x:'Para a peste usar a utilidade, gaste uma ação de movimento e passe em Adestrar Pestes DT 10.\n'+Object.values(UTILIDADES).map(u=>'- '+u.replace(/^(.*?):/,'**$1:**')).join('\n')}]}},
{id:'testes',nome:'Testes',temas:()=>temas(`
# Dificuldades
|DT|Dificuldade
|8|Muito fácil
|10|Fácil
|12|Médio
|15|Difícil
|18|Muito difícil
|20|Impossível, como compreender a fala dos Gigantes
# Tipos de teste
- **De atributo:** para tarefas simples ou sem perícia que se encaixe. 2d6 + atributo contra a DT.
- **De perícia:** 2d6 + atributo + nível da perícia contra a DT.
- **Complexo:** você precisa de um número de sucessos em um número de tentativas. Escalar uma árvore enorme fugindo de um gato pode pedir 3 sucessos em 5 tentativas.
- **Passivo:** sem rolar dados. 8 + atributo + perícia.
- **De resistência:** Fortitude, Reflexos e Vontade servem para evitar ou diminuir efeitos.
# Acerto crítico e falha crítica
- **Acerto crítico:** dois 6 nos dados. Você ganha +2 no teste e, em um ataque, causa dano crítico.
- **Falha crítica:** dois 1 nos dados. Você perde 2 no teste e, se falhar, o Mestre pode impor uma complicação.
# Vantagem e desvantagem
- **Vantagem:** +2 na rolagem de um teste específico.
- **Desvantagem:** −2 na rolagem de um teste específico.
# Tentar de novo
Normalmente você não repete um teste. Se as circunstâncias mudarem, ou se você tentar de outra forma, o Mestre pode permitir, mas cada nova tentativa traz algum risco.
# Ajuda
O grupo define um líder. Cada ajudante faz um teste de uma perícia que faça sentido, DT 10. Cada um que passar dá +1 no teste do líder.
# Testes sem rolar
- **Escolher 8:** sem pressão, mas com algum perigo. Você conta 8 nos dados, mais os bônus.
- **Escolher 12:** sem pressão e sem perigo. Você conta 12 nos dados, mais os bônus.
# Usar habilidades
A descrição de cada habilidade diz a ação necessária. Se não disser, ela é uma ação livre.
Quando uma habilidade permite resistir, a DT é 8 + seu nível + o atributo específico dela.
`)},
{id:'combate',nome:'Combate',temas:()=>temas(`
# Turnos e rodadas
Combate é qualquer cena tensa e rápida: enfrentar um predador, lutar com outros ratos ou escapar de uma ameaça.
Todos testam Iniciativa, e quem tira mais age primeiro. Turno é a vez de cada um. Rodada é o ciclo completo, com a vez de todos.
# O que fazer no seu turno
Em um turno, você pode fazer uma destas opções:
- Uma ação padrão e uma ação de movimento.
- Duas ações de movimento.
- Uma ação completa.
Ações livres, quantas quiser.
- **Ação padrão:** atacar ou lançar uma magia.
- **Ação de movimento:** andar, sacar uma arma, levantar, pegar um item ou abrir um portal.
- **Ação completa:** exige todo o tempo e o esforço de uma rodada.
- **Ação livre:** quase não gasta tempo, como se jogar no chão ou gritar algo. Só no seu turno.
# Atacar e causar dano
Corpo a corpo usa Pancadaria. A distância usa Arremessar. A DT é a defesa natural (DN) do alvo.
Se acertar, role o dano da arma e tire a RD do alvo. O que sobrar sai da vida dele.
**Dano crítico:** quando os 2d6 alcançam a sua margem de ameaça, você multiplica os dados de dano da arma. Um crítico não é um acerto garantido.
# Reações
Quando atacam você, dá para usar uma reação. Todo rato tem 1 por rodada.
- **Esquivar:** soma sua perícia de Reflexos à DN.
- **Bloquear:** reduz o dano em duas vezes o seu nível de Fortitude.
- **Contra-atacar:** sua DN fica normal. Se o atacante errar, você faz um ataque físico contra ele, e ele não pode reagir.
> Esquivar soma só o nível de Reflexos, sem somar a Ligeireza de novo.
# Manobras
Uma manobra é uma ação padrão. Você testa Pancadaria contra uma perícia do alvo. No empate, o alvo ganha.
- **Agarrar:** Pancadaria ou Acrobacia contra Pancadaria ou Acrobacia. O alvo fica imóvel, sofre −2 em ataques contra você e não usa armas pesadas nem de duas mãos. No turno dele, pode tentar se soltar.
- **Derrubar:** Pancadaria contra Acrobacia. O alvo fica caído. Se passar por 4 ou mais, ele sofre 1d6 de dano.
- **Desarmar:** Pancadaria contra Pancadaria. O alvo derruba o que está segurando.
# Morrendo
Com 0 de vida, você entra em morrendo e fica caído e vulnerável. Pode testar Fortitude DT 15: se passar, fica caído com 1 de vida. Se falhar 3 vezes, morre.
Um aliado também pode reanimar você com uma ação padrão e Remediador DT 12.
> São 3 turnos até a morte, contados na aba Jogar.
# Emboscada
Os emboscadores se escondem com Esgueirar-se. A soma dos testes, dividida pelo número de envolvidos, vira a DT da emboscada. Os emboscados usam o Faro passivo contra essa DT.
Quem não perceber fica surpreso por uma rodada e em último na iniciativa. Se perceberem, o combate segue normal.
`)},
{id:'perseguicao',nome:'Perseguição',temas:()=>temas(`
# Como funciona
É um combate em movimento. O objetivo é escapar ou alcançar alguém. Todos rolam Iniciativa e acumulam sucessos em testes de Atletismo contra uma DT do Mestre.
- **Testes opostos:** no lugar da DT fixa, Atletismo contra Atletismo.
- **Eventos aleatórios:** um dado decide o que atrapalha ou ajuda no caminho.
# Ações de perseguição
|Ação|O que faz|Barulho
|Correr|Teste de Atletismo. Se passar, 1 sucesso.|1
|Cortar caminho|Atletismo com desvantagem. Se passar, 2 sucessos.|1
|Fazer obstáculo|Não ganha sucesso, mas diminui a sua DT de Atletismo em 2.|2
|Esforço extra|Perde 1d4 de vida e ganha vantagem para correr.|
|Se sacrificar|Perde 1 sucesso para dar a um aliado.|
|Se esconder|Esgueirar-se contra o Faro do perseguidor.|
# Perseguição furtiva
Você precisa acumular sucessos sem acumular barulho. Se o barulho passar de 3, você é visto, e começa um combate ou uma perseguição.
- **Andar:** não faz barulho, mas anda metade do que correria.
- **Esconder:** Esgueirar-se contra o Faro do perseguidor. Se passar, tira 1 de barulho.
- **Fazer barulho:** tira 1 de barulho dos aliados que estão longe e soma 2 ao seu e ao de quem está perto.
`)},
{id:'investigacao',nome:'Investigação e conversa',temas:()=>temas(`
# Investigação
Acontece quando o grupo chega a um lugar novo que esconde algo. É mais calma: o foco é observar e conseguir informações.
- **Procurar pistas:** escolha uma perícia e descreva como a usa. Lábia para conversar, Engenhoquice para analisar uma tecnologia, Investigar para vasculhar.
- **Facilitar:** use uma perícia para mudar a cena e baixar a DT, como abrir janelas com Atletismo.
- **Usar habilidade:** habilidades também podem achar pistas ou facilitar a busca.
# Investigação atenciosa
Para um objeto complexo, como uma tralha humana desconhecida. Cada um faz no máximo um teste. Se o grupo alcançar os acertos definidos pelo Mestre, ganha uma informação, um item ou uma vantagem.
# Investigação rápida
Quando o tempo é curto: o lugar vai desmoronar ou um inimigo está chegando. O Mestre pede Iniciativa e define quantas rodadas o grupo tem. O que não for achado até lá se perde.
Ela serve só para informações complementares, nunca para as que a história precisa.
# Interação social
É a cena padrão, livre e sem ordem de iniciativa. Você só rola quando tenta influenciar alguém contra a vontade dele.
- **Convencer ou mentir:** Lábia contra Faro.
- **Ameaçar:** Intimidar contra Vontade.
- **Impressionar:** Artes.
- **Avaliar uma tralha:** Investigar.
`)},
{id:'sobrevivencia',nome:'Descanso e sobrevivência',temas:()=>temas(`
# Fome e sede
Um rato precisa de 1 ração e 1 porção de água por dia. Para cada dia sem isso, teste Fortitude DT 12, mais 1 por dia seguido. Se falhar, fica exausto. A partir do segundo dia, perde um quarto da vida por dia.
# Encontrar recursos
- **Expedição:** durante uma viagem, teste Sobrevivência com o atributo que combine com o jeito de procurar. Um bárbaro que quebra tudo pode usar Força.
- **Exploração:** em um lugar definido, qualquer perícia que faça sentido. Não vale em cidades e colônias.
# Interlúdio
É a cena de descanso, em um lugar seguro, por algumas horas. É o único momento em que vida, foco e exaustão se recuperam naturalmente.
- **Sem comer:** recupera 1 de vida e 1 de foco por nível.
- **Comendo:** recupera 1d6 de vida (+1d6 por nível) e 1d4 de foco (+1d4 por nível).
# Ações no interlúdio
Cada rato faz duas ações por interlúdio.
- **Curar ferimentos:** Remediador DT 12, para +2 de vida ou para tratar doenças.
- **Leitura:** Sabedoria da Colônia DT 12, para +2 de foco.
- **Cozinhar:** Ofício (Culinária) DT 12, para preparar uma refeição da tabela. Se falhar, a comida alimenta, mas sem o bônus.
- **Treinar a peste:** Adestrar Pestes DT 10. Ela ganha +2 de vida e +1 de RD até o próximo interlúdio.
# Refúgios
|Refúgio|Recuperação
|Precário|Metade da vida e do foco, no mínimo 1
|Neutro|Normal
|Bom|Normal, com 1 ação extra
|Ótimo|O dobro, com 2 ações extras
# Refeições
|Refeição|Recursos|Bônus
|Ensopado de fungo|1 ração e 1 água|Vale por água e comida. +1d4 de vida e de foco temporários.
|Bolo de lixo|2 rações|Vale por comida. +1d6+2 de vida temporária.
|Geleia açucarada|1 ração e 1 açúcar|Vale por comida. +1d4 de foco temporário.
|Chá de mofo|1 água|Vale por água. Vantagem para resistir a veneno e doenças.
|Queijo derretido|1 queijo|Vale por comida. +1 em um atributo, temporário.
|Caldo de pestes|1 ração e 1 pedaço de peste|Vale por comida. +1 em acertos e +2 de dano.
`)},
{id:'navegacao',nome:'Navegação',temas:()=>temas(`
# Navegar
Para mover um barco, teste Ofício (Navegação).
- **Baleeira:** DT 10. É a única que qualquer rato pode usar.
- **Barco pequeno:** DT 12, só para navegadores.
- **Embarcações:** 2 sucessos em 3 testes, e um deles precisa ser no timão.
- **Timão:** DT 15, só para quem tem Ofício (Navegação). Quem está no timão é o capitão. Se ele sair, o barco para.
- **Operação:** DT 10, qualquer rato com a ajuda de um navegador.
Dá para fazer um interlúdio a bordo. A qualidade do descanso depende da embarcação.
# Combate a bordo
Com o barco em movimento, todos os ataques têm desvantagem. Quem está no timão pode tentar derrubar quem está no barco: Ofício (Navegação) contra Acrobacia.
# Batalha naval
É o combate entre barcos. A iniciativa é a do capitão, e o dano vai para o barco.
- **Atirar:** Arremessar contra a DN do alvo. Sem atiradores no barco, use suas armas, com metade do dano.
- **Bater:** o capitão testa Ofício (Navegação) contra a DN do alvo.
- **Invadir:** teste complexo de 3 etapas, com 2 sucessos. O alvo pode testar Ofício (Navegação) DT 15 para tirar 1 sucesso.
`)},
{id:'magia',nome:'Magia',temas:()=>[...temas(`
# Tipos de magia
- **Arcanas ou elementais:** o controle da ciência. Fogo, água, terra e eletricidade.
- **Divinas:** o poder da fé e da crença.
- **Hipnóticas:** o poder da manipulação mental e social.
# Lançar uma magia
Quase sempre é uma ação padrão. Você não rola para acertar o alvo, e sim para conseguir conjurar. Teste a perícia de magia da sua classe ou, se ela não disser qual, Conhecimento Mágico.
**DT para conjurar = 10 + custo da magia**
|Nível da magia|Custo|DT
|1|1 PF|11
|2|3 PF|13
|3|6 PF|16
Algumas magias deixam o alvo resistir.
> A dificuldade para resistir é 8 + atributo mágico + nível da perícia de magia.
# Aprender magias
As classes mágicas aprendem pela habilidade assinatura. Qualquer rato pode aprender com a habilidade geral Aprendiz de Magia ou com pergaminhos, mas essas magias ocupam espaços mentais. Você tem tantos espaços quanto a sua Esperteza.
> Feiticeiro pode escolher magias de qualquer lista, até das divinas.
`),{t:'Complementos do Mago',x:tabela(['Complemento','Custo','Efeito'],COMPLEMENTOS.map(x=>[x.nome,x.custo,x.desc]))},
  ...ESCOLAS.map(s=>({t:'Magias: '+s.nome,x:[1,2,3].map(n=>`**Nível ${n}, ${CUSTO_MAGIA[n]} PF**\n`+MAGIAS.filter(m=>m.esc===s.id&&m.n===n).map(m=>`- **${m.nome}** (${m.acao.toLowerCase()}): ${m.efeito}${m.res?` Resistência: ${m.res}`:''}`).join('\n')).join('\n')}))]},
{id:'fe',nome:'Fé e códigos',temas:()=>[...temas(`
# O papel da religião
O que os ratos chamam de magia arcana, os humanos chamam de ciência. O que chamam de magia divina, os humanos chamam de psicologia, sorte e superstição.
Os deuses não vivem no céu. São interpretações de forças maiores. Rezar é alinhar a sua crença com um conceito, na esperança de que o universo note você.
# O panteão
- **Dorime:** o som que os humanos fazem quando se sentam para comer. Abundância, sorte, fartura e comunidade. Quem o segue acredita que o universo é, no fundo, generoso.
- **emiroD:** o oposto de Dorime, o silêncio depois do clique da ratoeira. Morte, entropia, segredos, azar e furtividade. Quem o segue vê o mundo como uma armadilha a ser desarmada.
- **A Grande Ratazana:** a fé no coletivo e o cheiro do ninho. Colônia, ancestralidade e natureza. Quem a segue vê o mundo pela sobrevivência e pelos instintos.
# Quebrar o código
Escolher um deus é um compromisso. Se o Mestre disser que você quebrou o código de honra, você tem desvantagem em todos os testes de Manha e não usa pontos de foco até fazer uma penitência: um ato que prove que a sua fé é maior que o erro.
Quem troca ou abandona o deus perde todas as magias e habilidades que ele deu e é banido da religião.
`),...Object.entries(DEUSES).map(([d,n])=>({t:'Códigos '+(d==='ratazana'?'da Grande Ratazana':'de '+n),x:CODIGOS.filter(k=>k.deus===d).map(k=>`**${k.nome}.** ${k.promessa}\n- **Benefício:** ${k.ganho}`).join('\n')}))]},
{id:'condicoes',nome:'Condições',temas:()=>[{t:'O que são',x:'Condições são estados especiais que mudam o que seu rato consegue fazer. Uma magia pode atordoar, a lâmina de um ladino pode fazer sangrar e a visão de um gato pode amedrontar.\nNa aba Jogar da sua ficha, você marca as condições e as contas mudam sozinhas.'},
  {t:'Condições de A a Z',x:[...CONDICOES.map(k=>[k.nome,k.desc]),['Bêbado','−1 em Esperteza e Manha, +1 em Força, Vigor e Ligeireza. Escolha também descontrolado, distraído ou desequilibrado enquanto durar.'],['Congelado','Você está paralisado, mas o gelo impede que seja alvo de ataques.'],['Desmaiado','Você fica caído e não age até ser acordado. Fortitude DT 15 tira o efeito.'],['Dormindo','Você não age e fica vulnerável. Acaba ao sofrer dano ou se um aliado gastar uma ação padrão para acordar você.'],['Fascinado','Você não age, só olha para o que fascinou. Acaba ao sofrer dano.'],['Imolado','2d6 de dano de fogo no início de cada turno. Uma ação padrão apaga.'],['Morrendo','Com 0 de vida, caído e vulnerável. Fortitude DT 15 deixa você com 1 de vida. Três falhas matam.'],['Soterrado','Você não age e não pode ser alvo de ataques. Uma ação padrão e Força DT 15 libertam você.']].sort((a,b)=>a[0].localeCompare(b[0],'pt')).map(([n,d])=>`- **${n}:** ${d}`).join('\n')}]},
{id:'perigos',nome:'Doenças e perigos',temas:()=>temas(`
# Doenças
Ao ser exposto a um contágio, teste Fortitude DT 12. Se falhar, você fica doente. Nenhuma doença deixa você se curar naturalmente em interlúdios.
- **Podridão Rastejante:** a carne fica cinza e mole. A cada dia, teste Fortitude. Se falhar, perde 1 ponto permanente de Força, Vigor ou Ligeireza, ao acaso. Se um deles chegar a 0, o rato morre.
- **Mofo Pulmonar:** desvantagem em Atletismo e Fortitude, e você não prende a respiração. Se ficar exausto, sufoca e perde 1d4 de vida.
- **A Tremedeira:** desvantagem em Ligeireza e Engenhoquice. Um interlúdio em refúgio ótimo cura.
- **Verme da Fome:** precisa de 2 rações por dia e nunca ganha bônus de refeição. Com só 1 ração, conta como se não tivesse comido.
- **Peste de Sangue, a raiva:** +3 de dano corpo a corpo, mas −2 na DN e em Vontade. Teste Vontade sempre que tentar não atacar um inimigo ou fugir.
# Perigos do ambiente
- **Nuvem, o gás de limpeza:** quem respira sofre 1d6 de dano por turno e fica cego.
- **Fios desencapados:** 2d6 de dano elétrico, e você fica paralisado até alguém empurrar você ou até passar em Fortitude.
- **O Dilúvio, descarga ou chuva:** teste Atletismo. Se falhar, a correnteza arrasta você, com 1d4 de dano por rodada e risco de afogamento.
# Armadilhas dos Pisadores
- **Ratoeira clássica:** ataque 2d6+4, dano 3d6. Se o dano passar da vida que resta, é morte na hora. Desarmar: DT 10.
- **Papel pega-mosca:** deixa imobilizado. Força DT 12 para sair. Se falhar, gruda mais. Depois de 1 hora, o Pisador chega.
- **Veneno granulado:** recupera 6 de foco, mas 1 hora depois você fica envenenado e perde 1d4 de vida por hora até ser curado ou morrer.
`)},
{id:'mundo',nome:'O mundo de Casus',temas:()=>temas(`
# A geografia
Os humanos, chamados de Pisantes ou Pisadores, não são monstros. São fenômenos naturais: quando andam, o chão treme. Quando cozinham, o céu esquenta e cheira a banquete.
O continente mais famoso é Casus. Os cômodos são reinos, os móveis são montanhas e, ligando tudo, corre o Esgotus.
# Cozinhus, o templo da fartura
O reino mais rico, berço do poder político e religioso, e também o de maior criminalidade. Vive das sobras da geladeira e da Dispensa Infinita, e acredita que fartura é prova de virtude. O rei Augustus governa, mas segue as ordens dos papas de Dorime. A Guarda Real, de armadura dourada, patrulha as fronteiras.
- **Cultura:** fé em Dorime, ostentação e culinária como arte sagrada.
- **Economia:** tampinhas, troca de alimentos e tecnologia humana.
- **Conflitos:** Guarda Real contra ladrões da despensa, e Cozinhus contra Salus.
# Banheirus, o oásis democrático
Quase foi destruído na Era da Névoa. Hoje é uma democracia direta e o único reino autossuficiente, com plantações de fungos e água sem fim. Pacifista, não tem exército: o povo se reveza na patrulha, e anciãos votados orientam o reino. Criminosos e estrangeiros não votam.
- **Cultura:** cultivo de fungos, coletividade e cooperação.
- **Economia:** tampinhas e itens medicinais.
- **Conflitos:** inundações, excluídos da democracia e invasões de Salus.
# Salus, o reino da guerra
Uma ditadura gladiadora, onde o valor de um rato é medido em sangue na Arena de Lixo. O imperador Titus governa com punho de lata e tem o maior exército. Todo crime, briga ou negociação pode ser resolvido no coliseu.
- **Cultura:** gladiadores, culto à força e desprezo pela magia e pela fé.
- **Economia:** tampinhas, armas e montarias.
- **Conflitos:** Titus quer invadir Cozinhus e Banheirus, e gladiadores veteranos conspiram pelo trono.
# Esgotus, o reino fechado
Era a rota comercial entre todos os reinos. Quando os canos viraram lixeira e ninguém ajudou, os ratos do esgoto fecharam as comportas. A Névoa Verde não os matou: transformou. Dizem que é governado pelo Rei dos Ratos, sete ratos gigantes de caudas entrelaçadas e uma só mente, mas a maioria acha que ele não existe.
Desconfiam da superfície, mas são amigáveis com quem confiam. Têm passagens para qualquer lugar de Casus.
- **Cultura:** ressentimento, sobrevivência e desconfiança da superfície.
- **Economia:** informação, rotas secretas e contrabando.
- **Conflitos:** facções que querem guerra, facções que querem comércio e o Rei dos Ratos, que quer tudo.
# Antigo Quartus, o berço
Foi lá que o primeiro rato comeu o Queijo Sagrado. Hoje é uma ruína sagrada, sem governo, território do Gato Alfa e lar dos Pisantes. Peregrinos ainda se arriscam por lá, e poucos voltam.
# Religião em cada reino
- **Dorime** é a principal em Cozinhus, e serve de justificativa para a desigualdade.
- **emiroD** é a principal em Esgotus, com um culto que não para de crescer.
- **A Grande Ratazana** é a principal em Banheirus, entre os oprimidos e entre os anciãos de todos os reinos.
# O Exterior
Além dos muros ficam o quintal, o jardim, o lixão e a rua. Os ratos de lá, em sua maioria, nunca despertaram e vivem por instinto. Mais longe existem colônias que ninguém de Casus visitou, com costumes estranhos.
O Quintal é a única fronteira direta com o Exterior. Lá vagam os insetos mutantes: formigas de fogo com ferrões do tamanho de agulhas, besouros com carapaça de metal e gafanhotos enormes.
# Os Sete Mares
Rios e lagos enormes que ligam Casus aos reinos desconhecidos. Só navegadores treinados passam por eles.
- **Mar da Espuma Branca:** o mais próximo e movimentado. Parece calmo, até ficar rápido, frio e cheio de sabão.
- **Mar do Lodo Negro:** um lago de esgoto espesso e venenoso. Dizem que há uma cidade afogada no fundo.
- **Mar das Folhas Podres:** um rio subterrâneo sob folhas em decomposição, com sanguessugas e centopeias gigantes.
- **Mar do Vidro Quebrado:** raso, com um labirinto de lâminas no fundo. Barco de casco mole não atravessa.
- **Mar do Trovão Distante:** o mais fundo. No centro há uma ilha de isopor, com ratos que nunca pisam em terra firme.
- **Mar dos Ossos de Pneu:** um pântano em um aterro de pneus, território de piratas exilados.
- **Mar Sem Fim:** some no horizonte, e ninguém sabe onde deságua.
# As eras
- **Era do Despertar:** o primeiro rato come o Queijo Sagrado e divide com a ninhada. Nascem as palavras, as ferramentas e as colônias.
- **Era dos Primeiros Reinos:** nascem Quartus, Cozinhus, Banheirus e Salus, ligados pelo esgoto.
- **Era do Lixo:** o esgoto vira vala. Cozinhus e Salus negam ajuda, Esgotus fecha os canos e a fome quebra a aliança.
- **Era da Névoa Verde:** os Pisadores soltam uma névoa tóxica. Pinky, Cérebro, o Mago sem nome e o Bárbaro unem os reinos e matam o Gigante da Névoa. No fim, o Bárbaro trai os companheiros e leva Salus à lei da força.
- **Era Atual:** Salus se arma em segredo, Cozinhus se cerca de muralhas, Banheirus ajuda quem precisa e Esgotus observa.
`)},
{id:'mestre',nome:'Para quem mestra',temas:()=>temas(`
# Criar uma criatura
Escolha uma categoria, que diz o que ela faz, e uma dificuldade, que diz o quanto é forte.
|Categoria|O que faz
|Atirador|Bate de longe. Frágil, mas perigoso se ninguém chegar nele.
|Assassino|Some nas sombras e explode em um alvo.
|Arcanista|Canaliza magia. Frágil, com dano de mago.
|Brutamonte|Muita carne, muita força, muito devagar.
|Combatente|O soldado padrão, equilibrado.
|Enxame|Vem em bando. Fraco sozinho.
|Mutante|Tocado pela Névoa Verde. Mais vida, imunidades e comportamento estranho.
|Suporte|Cura e fortalece os outros.
|Dificuldade|Significado|Nível efetivo (NE)
|Fácil|Carne de canhão, em grupo|nível
|Médio|Batalha justa, um contra um|nível, no mínimo 1
|Elite|Minichefe, pede tática|nível + 1
|Boss|Ameaça que move a campanha|nível + 2
# Tabela de construção
|Categoria|Vida|Por NE|DN|Acerto|Dano|RD
|Atirador|8|+5|+1|+2|1d6|0
|Assassino|8|+5|+2|+3|1d4|0
|Arcanista|6|+4|+1|+1|1d4|0
|Brutamonte|14|+7|+0|+1|1d6|2
|Combatente|10|+6|+1|+2|1d6|1
|Enxame|6|+5|+1|+1|1d4|1
|Mutante|12|+5|+1|+1|1d8|1
|Suporte|8|+4|+1|+0|1d4|0
- **Vida:** vida base + NE x o valor por NE.
- **DN:** 8 + DN da categoria + NE.
- **Acerto:** acerto da categoria + NE.
- **Dano:** dano base, com os passos da dificuldade, + nível.
- **RD:** RD base + metade do nível, +1 se for elite ou boss.
- **DT das habilidades dela:** 8 + NE.
- **Passos de dano:** fácil −1, médio 0, elite +1, boss +2. A escada é 1d4/2, 1d4, 1d6, 1d8, 1d10, 1d12, 2d6, 2d8.
# Atributos, perícias e habilidades
Toda criatura começa com 1 em cada atributo, até o máximo de 5. Eles servem só para testes e não mudam os números acima.
|Dificuldade|Pontos de atributo|Perícias|Habilidades
|Fácil|+2|3|1
|Médio|+4|4|2
|Elite|+6|5|3
|Boss|+8|6|4
|Nível da criatura|Maior bônus de perícia|Habilidades a mais
|0 e 1|+1|0
|2 e 3|+2|+1
|4 e 5|+3|+2
|6|+3|+3
A criatura pode ter, no bônus máximo, tantas perícias quanto a Esperteza dela + 1.
# Ratos contra ratos, regra opcional
Ainda em teste. DN, RD e reações continuam valendo, com alguns ajustes:
- **Dano:** o dano de um jogador em outro cai pela metade, arredondado para baixo, depois da RD e das reações.
- **Cansaço:** a partir do terceiro turno, a DN dos envolvidos vai caindo, até no máximo −3.
- **Resistência:** some 2 à DT dos testes de resistência.
- **Morte:** só se os dois jogadores combinarem e o Mestre autorizar.
`)}
];

const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const escapa = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Marca o que foi procurado sem mexer no texto original, mesmo quando a pessoa digita sem acento.
function marcar(s,q){
  if(!q) return escapa(s);
  const letras=[...s], base=letras.map(semAcento), pos=[]; let plano=''; base.forEach((b,i)=>{for(const z of b){plano+=z;pos.push(i)}});
  let r='',de=0,i=plano.indexOf(q);
  while(i>=0){const a=pos[i],b=pos[i+q.length-1]+1;r+=escapa(letras.slice(de,a).join(''))+'<mark>'+escapa(letras.slice(a,b).join(''))+'</mark>';de=b;i=plano.indexOf(q,i+q.length)}
  return r+escapa(letras.slice(de).join(''));
}
function paginar(x,q=''){
  const linha=s=>s.split('**').map((p,i)=>i%2?`<b>${marcar(p,q)}</b>`:marcar(p,q)).join('');
  let h='',lista=[],tab=[]; const solta=()=>{
    if(lista.length) h+=`<ul>${lista.map(l=>`<li>${linha(l)}</li>`).join('')}</ul>`;
    if(tab.length){const [c,...ls]=tab.map(l=>l.slice(1).split('|'));h+=`<div class="tabela ${c.length>3?'larga':''}"><table><thead><tr>${c.map(z=>`<th scope="col">${linha(z)}</th>`).join('')}</tr></thead><tbody>${ls.map(l=>`<tr>${l.map((z,i)=>`<td data-c="${escapa(c[i]||'')}">${linha(z)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
    lista=[];tab=[]};
  let antes=0;
  for(const l of x.split('\n')){
    // Uma tabela com outro número de colunas é outra tabela.
    if(l[0]==='|'){const n=l.split('|').length;if(lista.length||tab.length&&n!==antes)solta();antes=n;tab.push(l);continue}
    if(l.startsWith('- ')){if(tab.length)solta();lista.push(l.slice(2));continue}
    solta(); if(!l.trim()) continue;
    h+=l.startsWith('> ')?`<p class="mesa"><b>Nesta mesa:</b> ${linha(l.slice(2))}</p>`:`<p>${linha(l)}</p>`;
  }
  solta(); return h;
}
let livroPronto=null;
const livroTodo = () => livroPronto||(livroPronto=LIVRO.map(k=>({...k,temas:k.temas()})));
