// Barras das classes que acumulam pontos: Fúria (Bárbaro), Saque (Pirata) e Sangue (Feiticeiro).
// O Ladino não acumula pontos, mas a avaliação de cena do Estrategista também fica aqui.
// O que está acontecendo na mesa fica em f.rec. Aqui saem os limites e os bônus de agora.
const REC_NUM = {furia:20,saque:20,usados:20,sujo:20,dano:40,sangue:9999,dor:9999,flagelo:99,temp:999,prever:2,avalia:2}, REC_SIM = ['ira','defCena','defTurno','bebado','reiUsado','plano','brecha'];
function limparRec(r){
  r=r&&typeof r==='object'?r:{};const o={};
  for(const k in REC_NUM){const n=Math.floor(+r[k]);if(n>0)o[k]=Math.min(REC_NUM[k],n)}
  for(const k of REC_SIM) if(r[k]===true)o[k]=true;
  if(ATRIBUTOS.some(a=>a.id===r.rei))o.rei=r.rei;
  // Avaliação de cena: 1 é o bônus normal, 2 é o dobrado por um plano do interlúdio.
  if(PERICIAS.some(p=>p.id===r.avPer)&&o.avalia)o.avPer=r.avPer;else delete o.avalia;
  return o;
}
function recursosDe(f,k){
  const r=f.rec||{}, R={temp:r.temp||0}, tem=id=>k.habs.some(h=>h.id===id);
  const eh=id=>k.classe&&(k.classe.id===id||k.degraus.some(d=>d.multi&&d.multi.id===id)), mel=id=>k.classe.id===id?k.melhoras:0;
  if(eh('barbaro')){
    const max=Math.max(0,k.atr.for),n=Math.min(max,r.furia||0),passo=1+mel('barbaro'),primitiva=tem('barbaro_resist');
    R.furia={n,max,passo,primitiva,dano:n*passo,rd:n+(primitiva&&n>=2?1:0),podeIra:tem('barbaro_ira')&&n>=4,temIra:tem('barbaro_ira'),ira:tem('barbaro_ira')&&!!r.ira,ferro:tem('barbaro_vontade')?Math.max(0,k.atr.vig+5):0,mente:tem('barbaro_mente'),controlada:tem('barbaro_controlada')};
  }
  if(eh('pirata')){
    const max=Math.max(0,k.atr.man),m=mel('pirata'),limite=tem('pirata_saqueador')?4:2,rei=tem('pirata_rei');
    R.saque={n:Math.min(max,r.saque||0),max,limite,resta:Math.max(0,limite-(r.usados||0)),dano:r.dano||0,mel:m,defCena:m>0&&!!r.defCena,defTurno:m>1&&!!r.defTurno,
      sujo:tem('pirata_sujo')?Math.max(0,Math.floor(max/2)-(r.sujo||0)):null,podeBeber:tem('pirata_bebedeira'),bebado:tem('pirata_bebedeira')&&!!r.bebado,podeRei:rei,rei:rei&&r.rei||null,reiUsado:!!r.reiUsado};
  }
  if(eh('feiticeiro')){
    const dor=tem('feiticeiro_dor'),vig=Math.max(0,k.atr.vig);
    R.sangue={n:r.sangue||0,dado:[6,8,10][Math.min(2,mel('feiticeiro'))],temDor:dor,dor:r.dor||0,rd:dor?Math.floor((r.dor||0)/3):0,flagelar:tem('feiticeiro_flagelar')?vig:null,dano:tem('feiticeiro_flagelar')?r.flagelo||0:0,vampiro:tem('feiticeiro_vampirico')?{ganha:Math.floor(vig/2),max:vig*2}:null,sobrecarga:tem('feiticeiro_sobrecarga')};
  }
  if(eh('ladino')) R.estrategista={plano:!!r.plano,prever:r.prever||0,avalia:r.avPer?r.avalia||1:0,per:r.avPer||null,brecha:!!r.brecha,dados:1+mel('ladino'),fraqueza:tem('ladino_fraqueza')};
  return R;
}
