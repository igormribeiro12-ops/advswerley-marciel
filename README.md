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

Em `public/assets/js/main.js`, linhas 3–4:

| Variável   | Exemplo                            |
|------------|------------------------------------|
| `WHATSAPP` | `5594999999999` (55 + DDD + número) |
| `MAPS_URL` | link do Google Maps (`https://maps.app.goo.gl/...`) |

Textos entre `[colchetes]` e com `(00)` / `OAB/UF nº —` no `index.html` são provisórios e devem ser preenchidos.

## Rodar localmente

```sh
python3 -m http.server 8000 -d public
```

Abrir http://localhost:8000. Os cabeçalhos do `vercel.json` só valem na Vercel; a CSP também está na `<meta>` do HTML.

## Publicação

Cada push na `main` publica automaticamente na Vercel. Outras branches geram um link de prévia.
