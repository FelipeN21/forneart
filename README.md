# Fornerart Confeitaria — site

Landing page da **Fornerart**, "uma confeitaria não tão convencional", em Belo Horizonte.
É um site estático (HTML + CSS + JS puro), sem build e sem dependências. Ele roda direto no GitHub Pages.

## Publicar no GitHub Pages

1. Faça o push deste repositório para o GitHub.
2. No repositório, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Source: Deploy from a branch**.
4. Selecione a branch **main** e a pasta **/ (root)**, depois clique em **Save**.
5. Em 1 ou 2 minutos o site fica disponível em `https://<seu-usuario>.github.io/<nome-do-repo>/`.

Depois disso, cada `git push` na `main` atualiza o site automaticamente.

### Domínio próprio

O site está em **https://fornerart.com.br** (o endereço antigo do github.io redireciona para ele).

- **DNS** (registro.br, modo avançado): 4 registros `A` para 185.199.108.153, .109.153, .110.153 e .111.153, `CNAME www → felipen21.github.io` e o `TXT` de verificação do GitHub.
- **`CNAME`** (arquivo na raiz): criado pelo GitHub com o domínio. Não apague.
- **Google:** `sitemap.xml` lista as páginas e `robots.txt` aponta para ele. Ao criar uma página nova que deva aparecer no Google, inclua no `sitemap.xml`. As páginas dos menus dormentes têm `noindex` e ficam fora.

## Personalizar

| O quê | Onde |
|---|---|
| **Número do WhatsApp** | `assets/js/config.js`: `WHATSAPP_NUMBER` (só números, ex. `5531999999999`) e `PHONE_DISPLAY` (texto que aparece no site). Vale para as duas páginas |
| **Link do iFood** | `assets/js/config.js`: `IFOOD_URL` |
| **Menu de Natal** (produtos, preços, prazo, retirada) | `assets/data/menus/natal.js` (`const MENU`, mesmo formato dos outros menus). Use `soldOut: true` para marcar algo como esgotado |
| **Eventos: liga/desliga e datas dos menus** (Natal, Páscoa, Halloween, Black Friday) | `assets/data/eventos.js`: `ativo` (true/false), `inicio` e `fim`. Para testar outro dia, abra a página com `?hoje=2026-12-22` |
| **Menus de Páscoa, Halloween e Black Friday** (templates dormentes) | `assets/data/menus/` (um arquivo por menu, veja o `LEIA-ME.md` de lá). Desligados em `assets/data/eventos.js`: a página redireciona para o site. Para ver, abra `pascoa.html?preview`, `halloween.html?preview` ou `black-friday.html?preview` |
| Faixa de Natal na página inicial | `index.html`, elemento `.announce`. Ela some sozinha depois da data em `data-until` |
| Avaliações | `assets/js/main.js`: lista `REVIEWS` |
| **Cardápio da página inicial** (produtos, preços, seções, fotos) | `assets/data/cardapio.js` (lista `CARDAPIO`, copiada do iFood em 30/11/2026). Cada seção vira uma fileira; `novidade: true` coloca o item também em "Novidades"; `esgotado: true` desliga o botão. Fotos em `assets/img/cardapio/` |
| **Agenda: horário de atendimento, dias e horários fechados** | `assets/data/agenda.js` (hoje 11h às 02h, todos os dias; fechamento menor que a abertura = vira a madrugada). Dias/horários listados lá não podem ser escolhidos no pedido. Se mudar o horário, atualize também `openingHoursSpecification` em `index.html` |
| Dia e horário da retirada do Natal | `assets/data/menus/natal.js`: `retirada` (hoje 22/12, das 12h às 23h) |
| Fileiras fixas do cardápio (Natal e Sob encomenda) | `index.html`, dentro de `<div class="menu">` |
| Mensagem pré-preenchida do WhatsApp | atributo `data-wa-msg` de cada botão |
| Cores e fontes | `assets/css/style.css`: variáveis no topo (`:root`) |
| Logo | `assets/img/logo.png` (círculo azul, 512px) e `assets/img/favicon.png` (64px). Também aparece nos dados da loja para o Google em `index.html` |
| Fotos | `assets/img/` |

## Estrutura

```
index.html          página inicial
natal.html          Menu de Natal 2026 (com carrinho que envia o pedido pelo WhatsApp)
pascoa.html, halloween.html, black-friday.html  templates de menus sazonais (dormentes)
assets/css/         style.css (página inicial), natal.css (base dos menus sazonais) e temas.css (cores de cada menu)
assets/js/config.js WhatsApp, telefone e iFood (compartilhado)
assets/js/cart.js   núcleo do carrinho (compartilhado pelas duas páginas)
assets/js/agenda.js lógica de datas/horários disponíveis (lê assets/data/agenda.js)
assets/data/        arquivos para a loja editar: cardapio.js, agenda.js, eventos.js e menus/
assets/js/main.js   menu, filtro, avaliações e animações da página inicial
assets/js/natal.js  carrinho e página do Natal (os dados ficam em assets/data/menus/natal.js)
assets/js/menu-sazonal.js  motor dos templates sazonais (lê assets/data/menus/*.js)
assets/img/         logo, favicon e fotos (cardapio/ = fotos do iFood, natal/ = fotos do catálogo de Natal)
.nojekyll           faz o GitHub Pages servir os arquivos como estão
CNAME               domínio próprio (fornerart.com.br)
sitemap.xml, robots.txt  para o Google encontrar as páginas
```

## Testar localmente

```
python -m http.server 8000
```

Depois abra http://localhost:8000.
