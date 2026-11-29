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

## Personalizar

| O quê | Onde |
|---|---|
| **Número do WhatsApp** | `assets/js/main.js`: `WHATSAPP_NUMBER` (só números, ex. `5531999999999`) e `PHONE_DISPLAY` (texto que aparece no site) |
| **Link do iFood** | `assets/js/main.js`: `IFOOD_URL` |
| Produtos do cardápio | `index.html`: copie um bloco `<article class="card">` e troque imagem, nome, descrição e `data-category` (`bolos`, `natal` ou `doces`) |
| Mensagem pré-preenchida do WhatsApp | atributo `data-wa-msg` de cada botão |
| Cores e fontes | `assets/css/style.css`: variáveis no topo (`:root`) |
| Logo | `assets/img/logo.png` (recorte da placa da fachada; troque pelo arquivo original em PNG, quadrado) |
| Fotos | `assets/img/` |

## Estrutura

```
index.html          página única
assets/css/style.css
assets/js/main.js   configuração do WhatsApp + menu, filtro e animações
assets/img/         logo, favicon e fotos dos produtos
.nojekyll           faz o GitHub Pages servir os arquivos como estão
```

## Testar localmente

```
python -m http.server 8000
```

Depois abra http://localhost:8000.
