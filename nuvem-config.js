// Dados públicos do projeto do Firebase. Não são senha: quem protege as contas são as regras em firestore.rules.
// Só o site publicado usa a internet. Em outro endereço (cópia local ou artefato), tudo fica só no navegador.
window.NUVEM = /^esgotoseratazanas\.(web\.app|firebaseapp\.com)$|\.github\.io$/.test(location.hostname) ? {
  apiKey: 'AIzaSyAmRNSPskjWpoOk-reuSr_kBPkRqCCFEWU',
  authDomain: 'esgotos-e-ratazanas.firebaseapp.com',
  projectId: 'esgotos-e-ratazanas',
  storageBucket: 'esgotos-e-ratazanas.firebasestorage.app',
  messagingSenderId: '641125323266',
  appId: '1:641125323266:web:40cb8458f48ba4b8608d1b',
} : null;
