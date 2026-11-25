# Werley Maciel Advocacia — site institucional

Site estático (HTML, CSS e JS puros, sem dependências), publicado na Vercel.

## Estrutura

```
public/                  ← tudo que vai para o site (e só isso)
├── index.html
├── 404.html
├── favicon.svg
├── robots.txt
├── sitemap.xml
├── .well-known/security.txt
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

## Cache

O `?v=4` em `style.css` e `main.js` (no `index.html` e no `404.html`) força os navegadores a baixar a versão atual. Hoje CSS/JS são sempre revalidados; se algum visitante ainda vir o visual antigo, basta aumentar o número (`?v=5`). Como o CSS localiza os elementos pela estrutura do HTML, sempre que mudar o HTML suba esse número junto.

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

## Domínio

`werleymarcieladvocacia.com` foi comprado na Hostinger, mas o site roda na Vercel: no DNS da Hostinger, o registro `A` de `@` aponta para a Vercel e `www` é um `CNAME` para a Vercel (que redireciona o `www` para o domínio sem `www`). Não subir o site pela Hostinger.

## Publicação

Cada push na `main` publica automaticamente na Vercel. Outras branches geram um link de prévia.
