// Contas e fichas na internet, pelo Firebase. Tem as mesmas funções de contas.js, que continua valendo quando NUVEM é null.
// Contas: login do Firebase. Fichas: jogadores/<id>/fichas. Nome único: nomes/<nome sem acento, espaço e maiúscula>.
const ContasLocais = Contas;
const NaNuvem = cfg => {
  const F=window.Fogo, app=F.initializeApp(cfg);
  const auth=F.initializeAuth(app,{persistence:[F.indexedDBLocalPersistence,F.browserLocalPersistence,F.inMemoryPersistence]});
  auth.languageCode='pt-BR';
  // Guarda uma cópia no aparelho: sem internet a ficha continua abrindo e as mudanças sobem depois.
  let db;try{db=F.initializeFirestore(app,{localCache:F.persistentLocalCache({tabManager:F.persistentMultipleTabManager()})})}catch{db=F.initializeFirestore(app,{})}
  if(cfg.teste){F.connectAuthEmulator(auth,'http://127.0.0.1:'+cfg.teste.auth,{disableWarnings:true});F.connectFirestoreEmulator(db,'127.0.0.1',cfg.teste.banco)}
  let eu=null, dados={}, ouvir=null, sabe=new Map(), normal=x=>x, aoMudar=()=>{}, ocupado=false;
  const igual=n=>String(n||'').normalize('NFKD').replace(/[\p{M}\p{C}\s]/gu,'').toLowerCase(), chave=n=>'n:'+encodeURIComponent(igual(n));
  const jog=(id=eu.uid)=>F.doc(db,'jogadores',id), nomeDoc=k=>F.doc(db,'nomes',k), fic=id=>F.doc(db,'jogadores',eu.uid,'fichas',id);
  const RECADOS={'auth/email-already-in-use':'Já existe uma conta com esse e-mail. Toque em Entrar.','auth/invalid-email':'Esse e-mail não parece completo. Confira se tem @ e o final, como .com.','auth/weak-password':'A senha ainda não cumpre todos os itens da lista.','auth/password-does-not-meet-requirements':'A senha ainda não cumpre todos os itens da lista.','auth/too-many-requests':'Foram muitas tentativas seguidas. Espere alguns minutos e tente de novo.','auth/network-request-failed':'Sem internet. Confira a conexão e tente de novo.','unavailable':'Sem internet. Confira a conexão e tente de novo.','lento':'A internet está demorando. Confira a conexão e tente de novo.','auth/user-disabled':'Essa conta foi desativada.'};
  const ERRADA=['auth/invalid-credential','auth/wrong-password','auth/user-not-found','auth/invalid-login-credentials'];
  const erro=(x,errada)=>x instanceof Error&&!x.code?x:Object.assign(Error(ERRADA.includes(x.code)?errada||'E-mail ou senha não batem.':RECADOS[x.code]||'Não deu certo agora. Tente de novo daqui a pouco.'),{causa:x.code});
  const espera=(p,ms=15000)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n({code:'lento'}),ms))]);
  const tentar=async(fn,errada)=>{try{return await fn()}catch(x){console.warn('nuvem',x&&x.code||x);throw erro(x,errada)}};
  const checarNome=n=>{if(!igual(n))throw Error('Escreva um nome de usuário.');if(n.includes('@'))throw Error('O nome de usuário não pode ter @.')};
  const DONO='Esse nome de usuário já tem dono. Escolha outro.';
  const livre=async k=>{const s=await espera(F.getDoc(nomeDoc(k)));if(s.exists()&&!(eu&&s.data().uid===eu.uid))throw Error(DONO)};
  const provar=async senha=>{await F.reauthenticateWithCredential(eu,F.EmailAuthProvider.credential(eu.email,senha))};
  // Grava o jogador e reserva o nome de uma vez só. Se alguém pegou o nome no mesmo instante, nada é gravado.
  async function batizar(user,nome,resto){
    const k=chave(nome),b=F.writeBatch(db),novo={nome:nome.trim(),chave:k,criada:Date.now(),...resto};novo.nome=nome.trim();novo.chave=k;
    if(dados.chave!==k)b.set(nomeDoc(k),{uid:user.uid});
    if(dados.chave&&dados.chave!==k)b.delete(nomeDoc(dados.chave));
    b.set(jog(user.uid),novo);
    try{await espera(b.commit())}catch(x){throw x.code==='permission-denied'?Error(DONO):x}
    dados=novo;
  }
  async function abrir(user){
    eu=user;let s=await espera(F.getDoc(jog()));
    // O cadastro caiu no meio do caminho: dá um nome provisório, que a pessoa troca no perfil.
    if(s.exists())dados=s.data();else{dados={};await batizar(user,'rato-'+user.uid.slice(0,6),{})}
    await espera(new Promise((ok,nao)=>{let primeira=true;
      ouvir=F.onSnapshot(F.collection(db,'jogadores',user.uid,'fichas'),q=>{
        let mudou=primeira;const vistos=new Set();
        q.docs.forEach(d=>{vistos.add(d.id);const v=d.data(),t=sabe.get(d.id);
          if(t&&(d.metadata.hasPendingWrites||t.cru===v.d)){t.ordem=v.ordem;return}
          try{const x=JSON.parse(v.d);x.id=d.id;sabe.set(d.id,{cru:v.d,limpa:JSON.stringify(normal(x)),x,ordem:v.ordem});mudou=true}catch{}});
        for(const id of [...sabe.keys()])if(!vistos.has(id)){sabe.delete(id);mudou=true}
        if(primeira){primeira=false;ok()}else if(mudou)aoMudar();
      },nao)}),20000);
    try{localStorage.setItem('er.nuvem.ja','1')}catch{}
  }
  const fechar=()=>{if(ouvir)ouvir();ouvir=null;eu=null;dados={};sabe=new Map()};
  const mudar=x=>{Object.assign(dados,x);F.updateDoc(jog(),x).catch(z=>console.warn('nuvem',z.code))};
  const C={
    nuvem:true, persiste:()=>true, temConta:()=>{try{return !!localStorage.getItem('er.nuvem.ja')}catch{return false}}, atual:()=>eu&&!ocupado?eu.uid:null,
    // Espera o login guardado no aparelho antes de mostrar a primeira tela.
    async iniciar(limpa,mudou){
      normal=limpa;aoMudar=mudou;
      const u=await new Promise(ok=>{const p=F.onAuthStateChanged(auth,x=>{p();ok(x)},()=>ok(null))});
      if(u)try{await abrir(u)}catch(x){fechar();throw erro(x)}
      F.onAuthStateChanged(auth,x=>{if(!x&&eu&&!ocupado){fechar();aoMudar(true)}});
    },
    perfil:()=>({nome:dados.nome||'',email:eu?eu.email:'',criada:dados.criada||null,fraca:false,confirmado:!!(eu&&eu.emailVerified),rato:(()=>{try{return JSON.parse(dados.rato)}catch{return null}})(),usaFicha:dados.usaFicha||false}),
    async sair(){const v=eu;if(!v)return;ocupado=true;try{await espera(F.waitForPendingWrites(db),4000)}catch{}fechar();ocupado=false;await F.signOut(auth)},
    async criar(nome,email,senha){
      checarNome(nome);
      if(!emailValido(email))throw Error(RECADOS['auth/invalid-email']);
      if(!senhaForte(senha,nome,email))throw Error(RECADOS['auth/weak-password']);
      await tentar(async()=>{
        await livre(chave(nome));ocupado=true;let u;
        try{
          u=(await F.createUserWithEmailAndPassword(auth,email.trim(),senha)).user;dados={};
          try{await batizar(u,nome,{})}catch(x){await F.deleteUser(u).catch(()=>{});dados={};throw x}
          F.sendEmailVerification(u).catch(()=>{});await abrir(u);
        }catch(x){fechar();throw x}finally{ocupado=false}
      });
    },
    async entrar(email,senha){
      if(!emailValido(email))throw Error('Entre com o seu e-mail completo.');
      await tentar(async()=>{ocupado=true;try{await abrir((await F.signInWithEmailAndPassword(auth,email.trim(),senha)).user)}catch(x){fechar();throw x}finally{ocupado=false}});
    },
    async recuperar(email){
      if(!emailValido(email))throw Error('Escreva seu e-mail no campo acima e toque de novo.');
      await tentar(async()=>{try{await F.sendPasswordResetEmail(auth,email.trim())}catch(x){if(x.code!=='auth/user-not-found')throw x}});
    },
    confirmarEmail:()=>tentar(async()=>{await eu.reload();if(eu.emailVerified)return true;await F.sendEmailVerification(eu);return false}),
    async mudarNome(nome){checarNome(nome);if(nome.trim()===dados.nome)return;await tentar(async()=>{await livre(chave(nome));await batizar(eu,nome,{...dados})})},
    async mudarEmail(email,senha){
      if(!emailValido(email))throw Error(RECADOS['auth/invalid-email']);
      if(email.trim().toLowerCase()===eu.email.toLowerCase())throw Error('Esse já é o seu e-mail.');
      await tentar(async()=>{await provar(senha);await F.verifyBeforeUpdateEmail(eu,email.trim())},'A senha atual não está certa.');
    },
    async mudarSenha(antiga,senha){
      if(!senhaForte(senha,dados.nome,eu.email))throw Error('A senha nova ainda não cumpre todos os itens da lista.');
      await tentar(async()=>{await provar(antiga);await F.updatePassword(eu,senha)},'A senha atual não está certa.');
    },
    guardarRato(r){const t=JSON.stringify(r);if(t!==dados.rato)mudar({rato:t})}, usarFicha(id){if((dados.usaFicha||false)!==id)mudar({usaFicha:id})},
    fichas:()=>[...sabe.values()].sort((a,b)=>a.ordem-b.ordem).map(t=>JSON.parse(t.limpa)),
    // Só sobe o que mudou desde a última vez.
    guardar(l){
      const ficam=new Set(l.map(x=>x.id)),falhou=z=>{console.warn('nuvem',z.code);if(eu&&typeof avisar==='function')avisar('Não consegui salvar na internet. Copie o código da ficha por segurança.')};
      l.forEach((x,i)=>{const d=JSON.stringify(x),t=sabe.get(x.id);if(t&&t.ordem===i&&(d===t.cru||d===t.limpa))return;
        sabe.set(x.id,{cru:d,limpa:d,ordem:i});F.setDoc(fic(x.id),{d,ordem:i}).catch(falhou)});
      for(const id of [...sabe.keys()])if(!ficam.has(id)){sabe.delete(id);F.deleteDoc(fic(id)).catch(falhou)}
    }
  };
  return C;
};
// O que já estava guardado neste navegador antes das contas na internet.
const antigas=()=>{const l=[];try{if(localStorage.getItem('er.trazidas'))return l;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('er.fichas.'))l.push(...JSON.parse(localStorage.getItem(k))||[])}}catch{}return l};
const ratoAntigo=()=>{try{return Object.values(JSON.parse(localStorage.getItem('er.contas'))||{}).map(c=>c.rato).find(Boolean)||null}catch{return null}};
