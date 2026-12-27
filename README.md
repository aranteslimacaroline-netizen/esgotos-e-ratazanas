# Esgotos & Ratazanas: fichas

Site de fichas de personagem para o RPG de mesa Esgotos & Ratazanas 1.0. Funciona no computador e no celular.

Site no ar: https://esgotoseratazanas.web.app

## Como abrir

O site é HTML, CSS e JavaScript puro, sem instalação. Coloque a pasta em qualquer hospedagem de páginas, ou rode `python3 -m http.server` dentro dela e abra `http://localhost:8000`.

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `index.html`, `estilo.css` | Página e visual |
| `app.js` | Telas e cliques |
| `dados.js` | Raças, origens, classes, perícias e contas da ficha |
| `habilidades.js`, `equipamento.js`, `magias.js`, `pestes.js` | Listas das regras |
| `efeitos.js` | Condições, vantagens, desvantagens e posturas |
| `recursos.js` | Barras de Fúria, Saque e Sangue |
| `ratos.js`, `expressoes.js` | Desenho dos ratos |
| `livro.js` | Livro de regras |
| `contas.js` | Contas guardadas só no navegador |
| `nuvem.js`, `nuvem-config.js` | Contas na internet, com Firebase |
| `firebase.js` | Biblioteca do Firebase já empacotada |
| `firestore.rules` | Regras de segurança do banco |

## Publicação

Cada mudança no ramo `main` vai sozinha para o endereço acima, pela tarefa em `.github/workflows/publicar.yml`. O acesso foi criado uma vez com `.github/ligar-publicacao.sh` e só este repositório pode usá-lo.

## Contas e fichas

No site publicado, contas e fichas ficam no Firebase (plano gratuito Spark) e abrem em qualquer aparelho. O login é por e-mail e senha, e cada nome de usuário é único. Em qualquer outro endereço, como uma cópia local, tudo fica só no navegador.

Nenhuma conta, senha ou ficha está neste repositório. Os dados em `nuvem-config.js` são públicos por natureza: a proteção vem de `firestore.rules`. Ao mudar esse arquivo, publique as regras também no painel do Firebase, em Firestore > Regras.

Não mude os ids nem as chaves do `localStorage`, para as fichas antigas continuarem abrindo.
