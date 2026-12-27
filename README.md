# Esgotos & Ratazanas: fichas

Site de fichas de personagem para o RPG de mesa Esgotos & Ratazanas 1.0. Funciona no computador e no celular.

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
| `contas.js` | Cadastro, login e salvamento |

## Contas e fichas

Tudo fica guardado só no navegador de quem usa. Nenhuma conta, e-mail, senha ou ficha está neste repositório. Uma ficha passa para outro aparelho por código copiado.

Não mude os ids nem as chaves do `localStorage`, para as fichas antigas continuarem abrindo.
