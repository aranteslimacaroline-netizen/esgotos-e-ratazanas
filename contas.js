// Contas e fichas. Por enquanto guarda tudo neste navegador.
// Para ligar um servidor de verdade, basta trocar as funções deste arquivo.
// Contas novas são guardadas pelo e-mail. As antigas continuam guardadas pelo nome e podem ganhar um e-mail no perfil.
const COMUNS = ['12345678','123456789','1234567890','senha123','senha1234','password1','qwerty123','abc12345','abcd1234','brasil123','mudar123','a1234567','queijo123','ratazana1','ratazana123'];
const REGRAS_SENHA = [
  ['tam','8 letras ou mais',s=>s.length>=8],
  ['mista','Uma letra maiúscula e uma minúscula',s=>/\p{Lu}/u.test(s)&&/\p{Ll}/u.test(s)],
  ['num','Um número',s=>/\d/.test(s)],
  ['unica','Não é óbvia nem tem seu nome ou e-mail',(s,...dados)=>{const b=s.toLowerCase();return !!s&&!COMUNS.includes(b)&&!/^(.)\1+$/.test(b)&&!dados.map(d=>String(d||'').trim().toLowerCase().split('@')[0]).some(d=>d.length>2&&b.includes(d))}]
];
const senhaForte = (s,...dados) => REGRAS_SENHA.every(r=>r[2](s,...dados));
const emailValido = x => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(x.trim());

const Contas = (()=>{
  const mem={}; let persiste=true;
  const ler=k=>{try{const v=localStorage.getItem(k);return v===null?(mem[k]??null):JSON.parse(v)}catch{return mem[k]??null}};
  const por=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch{persiste=false}};
  const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  async function embaralhar(senha,sal,voltas=150000){
    const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(senha),'PBKDF2',false,['deriveBits']);
    return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(sal),iterations:voltas},k,256));
  }
  const nova=async senha=>{const sal=hex(crypto.getRandomValues(new Uint8Array(16))),voltas=310000;return {sal,voltas,hash:await embaralhar(senha,sal,voltas)}};
  const confere=async(c,senha)=>await embaralhar(senha,c.sal,c.voltas)===c.hash;
  const chave=n=>'u:'+n.trim().toLowerCase(), limpo=x=>x.trim().toLowerCase();
  const todas=()=>ler('er.contas')||{}, minha=()=>chave(ler('er.sessao')||'');
  // "Call", "call", " CALL " e "Cáll" contam como o mesmo nome de usuário.
  const igual=n=>String(n||'').normalize('NFKD').replace(/[\p{M}\p{C}\s]/gu,'').toLowerCase();
  const donos=n=>{const c=todas(),a=igual(n);return a?Object.keys(c).filter(y=>igual(c[y].nome)===a):[]};
  // Acha pelo e-mail ou pelo nome de usuário. Se houver nomes repetidos de antes da regra, só o e-mail serve.
  const acharEmail=x=>{const c=todas();return Object.keys(c).find(y=>c[y].email===limpo(x))||null};
  const achar=x=>{const k=acharEmail(x),d=donos(x);if(k)return k;if(d.length>1)throw Error('Mais de uma conta usa esse nome. Entre com o e-mail.');return d[0]||null};
  const nomeLivre=(n,meu)=>{
    if(!igual(n)) throw Error('Escreva um nome de usuário.');
    if(n.includes('@')) throw Error('O nome de usuário não pode ter @.');
    if(donos(n).some(y=>y!==meu)) throw Error('Esse nome de usuário já tem dono. Escolha outro.');
  };
  const mudar=fn=>{const c=todas(),k=minha();if(c[k]){fn(c[k]);por('er.contas',c)}};
  const exigir=async senha=>{const c=todas()[minha()];if(!c||!await confere(c,senha))throw Error('A senha atual não está certa.')};
  return {
    persiste:()=>persiste,
    temConta:()=>Object.keys(todas()).length>0,
    atual:()=>ler('er.sessao'),
    perfil(){const c=todas()[minha()]||{};return {nome:c.nome||ler('er.sessao')||'',email:c.email||'',criada:c.criada||null,fraca:!!c.fraca,rato:c.rato||null,usaFicha:c.usaFicha||false}},
    sair(){por('er.sessao',null)},
    async criar(nome,email,senha){
      nomeLivre(nome);
      if(!emailValido(email)) throw Error('Esse e-mail não parece completo. Confira se tem @ e o final, como .com.');
      if(!senhaForte(senha,nome,email)) throw Error('A senha ainda não cumpre todos os itens da lista.');
      if(acharEmail(email)) throw Error('Já existe uma conta com esse e-mail neste aparelho.');
      const s=await nova(senha),c=todas();
      // Quem trocou de e-mail continua com a chave antiga, então a nova conta não pode cair em cima dela.
      let id=limpo(email);for(let i=2;c[chave(id)]||ler('er.fichas.'+chave(id));i++)id=limpo(email)+'#'+i;
      c[chave(id)]={nome:nome.trim(),email:limpo(email),criada:Date.now(),...s}; por('er.contas',c); por('er.sessao',id);
    },
    async entrar(quem,senha){
      const k=achar(quem),c=k&&todas()[k];
      if(!c||!await confere(c,senha)) throw Error('Nome, e-mail ou senha não batem com nenhuma conta deste aparelho.');
      por('er.sessao',k.slice(2)); mudar(x=>{x.fraca=!senhaForte(senha,x.nome,x.email)});
    },
    mudarNome(nome){if(nome.trim()===this.perfil().nome)return;nomeLivre(nome,minha());mudar(c=>{c.nome=nome.trim()})},
    // O rato do perfil é só um desenho: não entra na lista de fichas.
    guardarRato(r){mudar(c=>{c.rato=r})}, usarFicha(id){mudar(c=>{c.usaFicha=id})},
    async mudarEmail(email,senha){
      if(!emailValido(email)) throw Error('Esse e-mail não parece completo. Confira se tem @ e o final, como .com.');
      const k=acharEmail(email); if(k&&k!==minha()) throw Error('Já existe uma conta com esse e-mail neste aparelho.');
      await exigir(senha); mudar(c=>{c.email=limpo(email)});
    },
    async mudarSenha(antiga,senha){
      const p=this.perfil(); await exigir(antiga);
      if(!senhaForte(senha,p.nome,p.email)) throw Error('A senha nova ainda não cumpre todos os itens da lista.');
      const s=await nova(senha); mudar(c=>Object.assign(c,s,{fraca:false}));
    },
    fichas:()=>ler('er.fichas.'+minha())||[],
    guardar(l){por('er.fichas.'+minha(),l)}
  };
})();
