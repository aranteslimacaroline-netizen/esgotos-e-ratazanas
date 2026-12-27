// Carinhas das condições. Cada uma tem olhos, boca, tom do rosto, um símbolo que flutua e marcas no corpo.
// Com várias marcadas, a última escolhida manda nos olhos e na boca, e os símbolos e as marcas se somam.
const pinga = (x,y,c='#8fc4d8',k=1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-9Q7 1 6 5A6 6 0 0 1-6 5Q-7 1 0-9Z" fill="${c}" ${LN} stroke-width="2.2"/>`;
const estrela = (x,y,r) => `<path d="M${Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return `${(x+q*Math.cos(a)).toFixed(1)} ${(y+q*Math.sin(a)).toFixed(1)}`}).join('L')}Z" fill="#edc25a" ${LN} stroke-width="2.2"/>`;
const chama = (x,y,k=1) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="cd-chama"><path d="M0-34Q16-14 12 4Q8 14 0 14Q-14 13-13-3Q-6-8-7-18Q-2-22 0-34Z" fill="#cf5a1c" ${LN} stroke-width="2.5"/><path d="M1-14Q8-3 5 5Q1 10-4 7Q-8 1-2-4Q1-8 1-14Z" fill="#f0c95a"/></g></g>`;
const texto = (t,c) => `<text y="13" text-anchor="middle" font-family="Grenze Gotisch,serif" font-weight="700" font-size="42" fill="${c}" stroke="#f3e8c8" stroke-width="5" paint-order="stroke">${t}</text>`;
const CARAS = {
  abalado:{o:'triste',b:'triste',fixo:()=>pinga(153,82)},
  amedrontado:{o:'susto',b:'tremida',tom:['#7f9db0',.3],simb:()=>texto('!','#7a1616'),fixo:()=>pinga(152,84)+pinga(48,92)},
  atordoado:{o:'tonto',b:'o',topo:()=>`<g class="cd-roda">${estrela(56,26,11)}${estrela(100,12,13)}${estrela(144,26,11)}</g>`},
  caido:{o:'aperta',b:'dentes',fixo:()=>`<g transform="translate(66 72) rotate(-24)"><rect x="-17" y="-7" width="34" height="14" rx="7" fill="#d9b48a" ${LN} stroke-width="2.4"/><rect x="-6" y="-6" width="12" height="12" fill="#c49a6c"/><path d="M-2-2h.1M2-2h.1M-2 2h.1M2 2h.1" stroke="${T}" stroke-width="2" stroke-linecap="round"/></g>`,simb:()=>estrela(0,0,15)},
  cego:{o:'cego',b:'reta'},
  confuso:{o:'torto',b:'onda',simb:()=>texto('?','#4d2d57')},
  descontrolado:{o:'furia',b:'rosna',tom:['#a3271c',.26],simb:()=>`<path d="M-14-5Q-5-5-5-14M5-14Q5-5 14-5M14 5Q5 5 5 14M-5 14Q-5 5-14 5" fill="none" stroke="#f3e8c8" stroke-width="10" stroke-linecap="round"/><path d="M-14-5Q-5-5-5-14M5-14Q5-5 14-5M14 5Q5 5 5 14M-5 14Q-5 5-14 5" fill="none" stroke="#a3271c" stroke-width="5.5" stroke-linecap="round"/>`},
  desequilibrado:{o:'vesgo',b:'onda',fixo:()=>`<path d="M14 92Q4 112 12 134M186 92Q196 112 188 134M4 100Q-2 112 3 126M196 100Q202 112 197 126" fill="none" stroke="#f3e8c8" stroke-width="3.5" stroke-linecap="round"/>`},
  distraido:{o:'longe',b:'o',simb:()=>`<circle cx="-15" cy="24" r="4" fill="#f3e8c8" ${LN} stroke-width="2"/><path d="M-20 4Q-26-10-12-14Q-4-24 8-17Q22-18 21-4Q25 10 10 13Q-2 19-11 13Q-20 14-20 4Z" fill="#f3e8c8" ${LN} stroke-width="2.4"/><path d="M-10 6L11-7V6Z" fill="#e2b74a" ${LN} stroke-width="2"/><circle cx="5" cy="1" r="1.800" fill="${T}"/>`},
  doente:{o:'mole',b:'onda',tom:['#7d9a4a',.38],fixo:()=>`<path d="M112 156L148 172" stroke="${T}" stroke-width="10" stroke-linecap="round"/><path d="M112 156L148 172" stroke="#f1ecdc" stroke-width="5.500" stroke-linecap="round"/><path d="M130 164L148 172" stroke="#a3271c" stroke-width="3.500" stroke-linecap="round"/>`},
  envenenado:{o:'mole',b:'lingua',tom:['#7a4a94',.34],lingua:'#6f8f47',simb:()=>`<circle cx="-7" cy="6" r="10" fill="#7fa644" ${LN} stroke-width="2.4"/><circle cx="9" cy="-5" r="7" fill="#7fa644" ${LN} stroke-width="2.2"/><circle cx="8" cy="14" r="4.500" fill="#7fa644" ${LN} stroke-width="2"/><circle cx="-10" cy="2" r="2.500" fill="#fff" opacity=".7"/>`},
  exausto:{o:'cansado',b:'lingua',fixo:()=>pinga(154,88)+pinga(46,78)+pinga(160,122,'#8fc4d8',.75)},
  frustrado:{o:'emburrado',b:'bico',cora:1,simb:()=>`<path d="M-16 2Q-14-14 0-13Q15-12 14 1Q12 13-1 11Q-12 9-9-1Q-5-9 3-6Q9-2 4 4Q-2 6-3 0" fill="none" stroke="#f3e8c8" stroke-width="8" stroke-linecap="round"/><path d="M-16 2Q-14-14 0-13Q15-12 14 1Q12 13-1 11Q-12 9-9-1Q-5-9 3-6Q9-2 4 4Q-2 6-3 0" fill="none" stroke="#2b211a" stroke-width="3.500" stroke-linecap="round"/>`},
  imobilizado:{o:'lado',b:'dentes',fixo:()=>['M22 186Q100 214 178 186','M18 202Q100 232 182 202'].map(d=>`<path d="${d}" fill="none" stroke="${T}" stroke-width="13"/><path d="${d}" fill="none" stroke="#b58d52" stroke-width="8"/><path d="${d}" fill="none" stroke="#6b4c22" stroke-width="8" stroke-dasharray="2.500 7"/>`).join('')},
  lento:{o:'mole',b:'reta',simb:()=>`<g transform="scale(.42) translate(-60 -58)">${DESENHO_PESTE.lesma()}</g>`},
  paralisado:{o:'congela',b:'ziguezague',tom:['#d9b93a',.2],fixo:()=>['M22 128L36 138L24 144L40 158','M178 128L164 138L176 144L160 158'].map(d=>`<path d="${d}" fill="none" stroke="${T}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#f0d25a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`).join(''),simb:()=>`<path d="M4-20L-12 4H-1L-5 21L13-5H2Z" fill="#f0d25a" ${LN} stroke-width="2.500"/>`},
  queimando:{o:'susto',b:'grito',tom:['#cf5a1c',.16],fixo:()=>chama(26,214,1.05)+chama(62,222,.8)+chama(140,222,.85)+chama(175,213,1.1)+`<g fill="${T}" opacity=".4"><ellipse cx="68" cy="124" rx="9" ry="5"/><ellipse cx="130" cy="80" rx="8" ry="5"/></g>`},
  sangrando:{o:'dor',b:'dentes',fixo:()=>`<path d="M112 66L134 78" stroke="${T}" stroke-width="6" stroke-linecap="round"/><path d="M112 66L134 78" stroke="#c22a24" stroke-width="3" stroke-linecap="round"/>${pinga(134,90,'#c22a24',.8)}${pinga(60,128,'#c22a24',.75)}<path d="M52 114L68 119" stroke="#c22a24" stroke-width="3.500" stroke-linecap="round"/>`,simb:()=>pinga(0,0,'#c22a24',1.7)},
  silenciado:{o:'lado',b:'reta',frente:()=>`<g transform="translate(100 154)">${['rotate(18)','rotate(-18)'].map(r=>`<rect transform="${r}" x="-27" y="-6.500" width="54" height="13" rx="2" fill="#e8dcba" ${LN} stroke-width="2.500"/>`).join('')}</g>`},
  vulneravel:{o:'pidao',b:'triste',fixo:()=>pinga(145,122,'#8fc4d8',.7),simb:()=>`<path d="M-15-16H15V0Q13 14 0 20Q-13 14-15 0Z" fill="#7f8789" ${LN} stroke-width="2.500"/><path d="M2-16L-4-4L5 3L-2 19" fill="none" stroke="${T}" stroke-width="3.500" stroke-linejoin="round"/>`},
  morto:{o:'xis',b:'lingua'}
};
const LUGARES = [[172,12],[28,12],[181,74],[19,74],[180,176],[20,176]];

// Olho direito, desenhado em volta de (125,102). O esquerdo é o mesmo espelhado, por isso s acerta o lado do brilho e do olhar.
function olhoCara(tipo,s,iris,pelo){
  const y=102, L=(d,w=4)=>`<path d="${d}" fill="none" stroke="${T}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const bola=(R,o={})=>{const dx=(o.x||0)*s,dy=o.y||0,k=o.k||.82;return `<circle cx="125" cy="${y}" r="${R}" fill="${o.branco?'#f3ecd8':T}" stroke="${T}" stroke-width="3"/><circle cx="${125+dx}" cy="${y+dy}" r="${R*k}" fill="${o.iris||iris}"/><circle cx="${125+dx}" cy="${y+dy}" r="${R*k*.66}" fill="${T}"/><circle cx="${125+dx+s*R*k*.4}" cy="${y+dy-R*k*.45}" r="${R*k*.36}" fill="#fff"/><circle cx="${125+dx-s*R*k*.4}" cy="${y+dy+R*k*.5}" r="${R*k*.18}" fill="#fff" opacity=".85"/>`};
  const palpebra=(h)=>`<path d="M111 ${y+h}Q125 ${y+h-4} 139 ${y+h}Q140 ${y-15} 125 ${y-15}Q110 ${y-15} 111 ${y+h}Z" fill="${pelo}"/>`+L(`M111 ${y+h}Q125 ${y+h-4} 139 ${y+h}`,3.5);
  switch(tipo){
    case 'triste': return bola(11)+L('M112 86L134 90',4);
    case 'susto': return bola(14.5,{branco:1,k:.42})+L('M113 79Q124 71 138 80',3.5);
    case 'tonto': return `<circle cx="125" cy="${y}" r="13" fill="#f3ecd8" stroke="${T}" stroke-width="3"/>`+L(`M125 ${y}q3-3 4 1q0 5-5 5q-7-1-6-8q2-7 9-6q8 2 7 10`,2.4);
    case 'aperta': return L(`M137 93L114 ${y}L137 111`,4.5);
    case 'cego': return `<circle cx="125" cy="${y}" r="11.500" fill="#d9dcd2" stroke="${T}" stroke-width="3"/><circle cx="125" cy="${y}" r="6.500" fill="#b9c0b8"/>`+L('M112 95Q124 87 138 97',3.5);
    case 'torto': return s>0?bola(14.5,{branco:1,k:.5})+L('M112 78Q125 70 140 79',4):bola(8.5)+L('M112 93L138 88',4);
    case 'furia': return bola(12.5,{branco:1,k:.44,iris:'#c22a24'})+`<path d="M107 98L142 86L140 78L105 88Z" fill="${pelo}"/>`+L('M108 98L142 85',5.5);
    case 'vesgo': return bola(13,{branco:1,k:.48,x:s>0?6:4,y:s>0?-4:5})+L('M112 86Q124 80 138 87',3.5);
    case 'longe': return bola(13,{branco:1,k:.56,x:4,y:-5})+L('M114 83Q125 76 137 82',3.5);
    case 'mole': return bola(11.5)+palpebra(0);
    case 'cansado': return bola(11)+palpebra(3)+L('M115 117Q125 122 135 116',2.5)+L('M118 122Q126 125 133 121',1.8);
    case 'emburrado': return bola(11)+`<path d="M108 99L141 95L140 84L108 86Z" fill="${pelo}"/>`+L('M109 99L141 94',5);
    case 'lado': return bola(13,{branco:1,k:.54,x:6})+L('M112 86Q124 81 138 87',3.5);
    case 'congela': return bola(14,{branco:1,k:.36})+L('M112 81H138',4);
    case 'dor': return s>0?L(`M137 94L114 ${y}L137 110`,4.5):bola(11)+L('M112 86L136 92',4);
    case 'pidao': return bola(15,{k:.86})+`<path d="M113 109Q125 118 137 109" fill="none" stroke="#bfe0ea" stroke-width="3.500" stroke-linecap="round"/>`+L('M113 80L135 85',3.5);
    case 'xis': return L('M115 93L135 111M135 93L115 111',5);
  }
  return '';
}
// Boca aberta fica atrás dos dentes, por isso vem em duas partes.
function bocaCara(tipo,lingua='#b5605a'){
  const L=(d,w=3.5)=>`<path d="${d}" fill="none" stroke="${T}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, buraco=(d,m='')=>`<path d="${d}" fill="#4a1717" ${LN}/>${m}`, lin=(d)=>`<path d="${d}" fill="${lingua}" ${LN} stroke-width="2.500"/>`;
  switch(tipo){
    case 'triste': return {frente:L('M85 160Q93 150 100 153Q107 150 115 160')};
    case 'tremida': return {tras:buraco('M82 156Q88 149 94 152T106 152T118 156Q116 171 108 168T94 169Q84 171 82 156Z')};
    case 'o': return {tras:buraco('M90 153Q100 147 110 153Q113 170 100 172Q87 170 90 153Z')};
    case 'dentes': return {semDente:1,frente:`<path d="M82 151Q100 146 118 151Q121 164 113 166Q100 169 87 166Q79 164 82 151Z" fill="#efe3c0" ${LN}/>`+L('M81 158Q100 160 119 158M91 149V167M100 148V168M109 149V167',2)};
    case 'reta': return {frente:L('M87 154H113')};
    case 'onda': return {frente:L('M82 156Q87 149 92 155T102 155T112 155L118 152')};
    case 'rosna': return {semDente:1,frente:buraco('M78 152Q100 142 122 152Q124 170 100 174Q76 170 78 152Z',`<path d="M82 151L87 162L92 149L97 160L100 148L103 160L108 149L113 162L118 151Z" fill="#efe3c0" stroke="${T}" stroke-width="1.800" stroke-linejoin="round"/><path d="M88 171L92 163L97 173L103 173L108 163L112 171Z" fill="#efe3c0" stroke="${T}" stroke-width="1.600" stroke-linejoin="round"/>`)};
    case 'lingua': return {tras:buraco('M84 152Q100 148 116 152Q116 167 100 168Q84 167 84 152Z',lin('M97 160Q106 155 113 160L114 176Q108 184 101 177Z'))};
    case 'bico': return {semDente:1,frente:L('M90 160Q94 151 100 155Q106 151 110 160',4)+L('M95 165Q100 167 105 165',2)};
    case 'ziguezague': return {frente:L('M80 157L86 151L92 158L98 151L104 158L110 151L116 158L121 152',3.5)};
    case 'grito': return {tras:buraco('M83 151Q100 145 117 151Q121 176 100 180Q79 176 83 151Z',`<path d="M90 174Q100 164 110 174Q100 180 90 174Z" fill="${lingua}"/>`)};
  }
  return {};
}
