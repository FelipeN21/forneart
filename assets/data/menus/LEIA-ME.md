# Menus sazonais (templates)

Cada arquivo aqui alimenta uma página:

| Arquivo        | Página              |
|----------------|---------------------|
| pascoa.js      | pascoa.html         |
| halloween.js   | halloween.html      |
| black-friday.js| black-friday.html   |
| natal.js       | natal.html (página própria, com assets/js/natal.js) |

**Quando cada menu fica no ar** (liga/desliga e datas de início e fim) fica em
`assets/data/eventos.js`. Hoje todos estes estão com `ativo: false`: a página
redireciona para o site e não aparece para clientes. Para ver o template, abra com `?preview`, por exemplo
`pascoa.html?preview`.

## Para publicar um menu
1. Troque os produtos, preços (`price`) e fotos (`img`, dentro de `assets/img/`).
   Sem `img`, aparece um bloco "foto em breve".
2. Confira `prazo` e `retirada` (datas e horário) no arquivo do menu.
3. Em `assets/data/eventos.js`, confira `inicio`/`fim` e mude `ativo` para `true`.
4. Se quiser, divulgue o menu na página inicial (link, faixa, card).
