# Werley Maciel Advocacia — site institucional

Site estático (HTML, CSS e JS puros, sem dependências), publicado na Hostinger a partir da branch `main` (deploy automático do GitHub). Única exceção ao estático: `public/mcp.php`, servidor MCP somente leitura para agentes de IA.

## Estrutura

```
public/                  ← tudo que vai para o site (e só isso)
├── index.html
├── sobre.html, contato.html, termos.html, privacidade.html
├── *.md                 ← versão Markdown de cada página (para agentes de IA)
├── llms.txt             ← resumo do site para agentes de IA
├── mcp.php              ← servidor MCP somente leitura (/mcp)
├── .htaccess            ← cabeçalhos, URLs sem .html, Markdown, Link e /mcp
├── 404.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── .well-known/security.txt
├── .well-known/mcp/server-card.json
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── fonts/           ← fontes locais (sem Google Fonts)
    └── img/
vercel.json              ← cabeçalhos de segurança, cache e pasta publicada
SEGURANCA.md             ← proteções aplicadas e checklist pós-publicação
```

## Configuração

- **WhatsApp**: número `5594992573901` nos links `wa.me` do `index.html` (botão flutuante; a mensagem pronta fica no parâmetro `text`).
- **Mapa**: link do Google Maps (`https://maps.app.goo.gl/GFBWAK5RQNuDRz9u6`) nos dois botões da seção Localização e no JSON-LD (`hasMap`).
- **Logo**: `public/assets/img/logo.svg` (logo completa, clara, para fundo escuro), `rubrica.svg` (só a rubrica, usada de fundo no topo) e `public/favicon.svg`.

## Agentes de IA

- **Páginas institucionais**: `/sobre`, `/contato`, `/termos` e `/privacidade`, linkadas no rodapé da página inicial.
- **Markdown**: cada página tem um `.md` com o mesmo texto. Pedidos com `Accept: text/markdown` recebem o `.md` na mesma URL (regra no `public/.htaccess`). **Ao mudar um texto no HTML, mudar também no `.md` correspondente.**
- **Cabeçalho `Link`** na página inicial apontando para `index.md`, `llms.txt`, o MCP Server Card e o sitemap.
- **`llms.txt`**: resumo do escritório com links para as páginas em Markdown.
- **WebMCP**: o início do `main.js` registra 3 ferramentas (`get_office_info`, `list_practice_areas`, `get_whatsapp_contact_link`) em `navigator.modelContext` para agentes que rodam no navegador.
- **MCP**: `public/mcp.php` responde em `/mcp` (MCP Streamable HTTP, só JSON-RPC por POST) com as mesmas 3 ferramentas; descrito em `/.well-known/mcp/server-card.json`. Os dados do escritório estão repetidos no `main.js`, no `mcp.php`, no JSON-LD e nos `.md`: se telefone, endereço ou horário mudarem, atualizar todos.
- **`robots.txt`**: `Content-Signal: search=yes, ai-input=yes, ai-train=no` (permite busca e respostas de IA, não permite treinamento de modelos).

## Cache

O `?v=5` em `style.css` e `main.js` (no `index.html`, nas páginas institucionais e no `404.html`) força os navegadores a baixar a versão atual. Hoje CSS/JS são sempre revalidados; se algum visitante ainda vir o visual antigo, basta aumentar o número (`?v=6`). Como o CSS localiza os elementos pela estrutura do HTML, sempre que mudar o HTML suba esse número junto.

## SEO

- Palavras-chave locais (advogado / advocacia / assessoria jurídica + Canaã dos Carajás – PA) no `<title>`, na descrição, nos textos e nos `alt` das fotos.
- Dados estruturados (JSON-LD `@graph`) no `<head>`: `WebSite`, `WebPage`, `LegalService` (nome, endereço, telefone, e-mail, horário, Instagram, mapa, áreas) e `Person` (Dr. Werley Maciel, OAB/PA 21.915). Só dados que aparecem no site; se algum mudar, atualizar ali também.
- Open Graph + Twitter Card completos (título, descrição, URL e imagem 1200×630 `og-fachada.jpg`) para a prévia no WhatsApp e nas redes.
- Sem `<meta name="keywords">` (o Google ignora e listas longas são sinal de spam para o Bing). `geo.*` mantidas.
- `sitemap.xml` com as fotos principais (sitemap de imagens).
- `canonical`, `og:image`, JSON-LD, `robots.txt`, `sitemap.xml` e `security.txt` usam `https://werleymarcieladvocacia.com`. Se o domínio mudar, trocar esse endereço em todos os arquivos de `public/` e atualizar o `<lastmod>` do sitemap.
- Fotos em WebP com `width`/`height` no HTML (evita a página "pular" ao carregar); `og-fachada.jpg` é só a imagem de compartilhamento.
- Os textos em elementos vizinhos (título, menu, legendas) são separados por espaço no HTML, para o Google ler "Werley Maciel" e não "WerleyMaciel".
- Relatório completo da auditoria: `AUDITORIA.md`.

## Rodar localmente

```sh
python3 -m http.server 8000 -d public
```

Abrir http://localhost:8000. Os cabeçalhos do `vercel.json` só valem na Vercel; a CSP também está na `<meta>` do HTML.

## Domínio e publicação

`werleymarcieladvocacia.com` está na Hostinger, que publica automaticamente cada push na `main` deste repositório. O `.htaccess` da raiz do repositório manda todas as URLs para a pasta `public/`: não apagar (o deploy da Hostinger apaga do servidor o que não está no Git). O `vercel.json` ficou da hospedagem anterior na Vercel e não vale na Hostinger (lá quem define os cabeçalhos é o `public/.htaccess`).
