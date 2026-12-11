# Segurança do site

Documento interno. Não é publicado: só a pasta `public/` vai para o site.

## Arquitetura
- **Site estático**: sem banco de dados, sem painel de login. Elimina SQL injection, invasão de painel e vazamento de banco.
- **Única parte dinâmica: `public/mcp.php`** (servidor MCP para agentes de IA em `/mcp`). Só responde JSON-RPC por POST, com dados fixos já públicos no site; não lê nem grava arquivos, não usa banco, não guarda o que recebe, não tem segredos. Corpo limitado a 64 KB e no máximo 20 mensagens por lote; erros do PHP não são exibidos.
- **Só a pasta `public/` é publicada** (`outputDirectory` no `vercel.json`). README, este documento e arquivos de configuração nunca chegam ao site.
- **Zero dependências e zero terceiros**: nenhuma biblioteca, CDN ou Google Fonts. As fontes ficam em `public/assets/fonts/`. O navegador do visitante só conversa com o próprio domínio (nenhum IP de visitante é enviado ao Google — ponto a favor na LGPD).
- **Código-fonte enxuto**: sem comentários, anotações internas ou dados de configuração visíveis no HTML/CSS/JS publicados.
- **HTML mínimo**: o HTML tem só o conteúdo que o Google precisa ler (textos, títulos, fotos com descrição, links). Sem classes utilitárias nem `div`s de enfeite: o CSS localiza os elementos pela estrutura. Tudo o que é decorativo está no CSS: rótulos dourados acima dos títulos, títulos das colunas do rodapé, "Horário", "Atendimento", "Estacionamento", "Produzido por", selo OAB, "Role", marcador e foto do mapa, ícone do WhatsApp, ícones do rodapé, ícone do menu, "×" das janelas e numeração das áreas. Animações de entrada são aplicadas pelo JS (sem JS, o conteúdo aparece normalmente); os botões do carrossel são criados pelo JS.
- **Privacidade e Termos** são páginas próprias (`/privacidade`, `/termos`), junto com `/sobre` e `/contato`.

## Content Security Policy (CSP)
Definida no cabeçalho (`vercel.json`) e repetida na `<meta>` do HTML como reserva:
- `default-src 'none'`: **tudo bloqueado por padrão**; só o que está listado abaixo é liberado.
- `script-src`, `style-src`, `img-src`, `font-src` `'self'`: só arquivos do próprio domínio.
- `script-src 'self'`: bloqueia scripts injetados (XSS). Não há script nem estilo inline (o único bloco inline é o JSON-LD de SEO, `application/ld+json`, que é só dado e nunca é executado).
- `require-trusted-types-for 'script'; trusted-types 'none'`: o navegador recusa `innerHTML` e afins — mesmo que alguém consiga injetar texto, ele não vira código.
- Conexões (`fetch`), iframes, plugins, vídeos, workers e manifest: bloqueados pelo `default-src 'none'`.
- `form-action 'none'`, `base-uri 'none'`.
- `frame-ancestors 'none'` (só no cabeçalho): ninguém pode embutir o site (clickjacking).
- `upgrade-insecure-requests`: força HTTPS.

## Cabeçalhos HTTP (`vercel.json`)
| Cabeçalho | Proteção |
|---|---|
| Strict-Transport-Security | Força HTTPS por 2 anos |
| X-Content-Type-Options: nosniff | Impede o navegador de "adivinhar" o tipo de arquivo |
| X-Frame-Options: DENY | Anti-clickjacking (navegadores antigos) |
| Referrer-Policy: no-referrer | Não envia a URL de origem a nenhum site |
| Permissions-Policy | Bloqueia câmera, microfone, localização, pagamento, sensores, USB, Bluetooth, tela cheia, autoplay etc. |
| Origin-Agent-Cluster | Isola a página em processo próprio no navegador |
| X-DNS-Prefetch-Control: off | Navegador não consulta domínios externos antes do clique |
| Cross-Origin-Opener/Resource-Policy | Isolamento contra ataques entre abas/sites |
| Cache-Control | Fontes e imagens em cache; CSS/JS sempre revalidados (mudanças aparecem na hora) |
| Access-Control-Allow-Origin | Só o próprio domínio (a Vercel colocava `*` por padrão) |

## Contato (LGPD)
- **Sem formulário**: o site não coleta nem envia dados pessoais.
- O botão flutuante do WhatsApp é um link `wa.me` fixo no HTML: só abre a conversa no aplicativo do visitante.

## Links e arquivos
- Links externos com `rel="noopener noreferrer"` (evita *tabnabbing*).
- Fotos sem metadados (EXIF/GPS) — verificado.
- `/.well-known/security.txt` (RFC 9116) para relato de falhas, com o e-mail do escritório (o domínio `werleymaciel.adv.br` ainda não existe).
- Pastas não listáveis; arquivos internos (`README`, `SEGURANCA`, `vercel.json`, `.git`, `.env`) dão 404 — verificado.
- SVGs sem código ativo (scripts/eventos) — verificado. Mesmo que houvesse, a CSP do cabeçalho os bloquearia.
- JS sem `innerHTML`, `eval` ou `document.write`; Trusted Types impede o uso desses recursos.
- `404.html` própria, sem JavaScript e sem expor informações do servidor.
- `.gitignore` impede subir `.env`, chaves e arquivos de sistema.

## Configuração (único lugar)
- WhatsApp: links `wa.me/5594992573901` no `public/index.html`.
- Mapa: link `maps.app.goo.gl` no `public/index.html` (seção Localização) e no JSON-LD.

## Checklist após publicar
1. Abrir `https://SEU-DOMINIO/SEGURANCA.md` e `/README.md` → devem dar 404.
2. Testar em https://securityheaders.com e https://observatory.mozilla.org (meta: nota A/A+).
3. Ativar **autenticação em dois fatores** no GitHub e na Vercel.
4. Manter o repositório **privado** (já está).
5. Domínio próprio ativo: `werleymarcieladvocacia.com` (DNS na Hostinger apontando para a Vercel). Se mudar de domínio, trocar o endereço em todos os arquivos de `public/` (ver README).
6. Renovar a data `Expires` do `security.txt` todo ano (vence em 16/11/2027).
7. Nunca colocar senhas ou chaves em nenhum arquivo do projeto.

## Auditoria (18/11/2026)
- Cabeçalhos de segurança ativos no site publicado; HTTP redireciona para HTTPS (308); `TRACE` recusado (405).
- Página carregada com monitor de violações de CSP: **zero bloqueios e zero erros de JS**; todas as imagens carregam.
- Fotos sem EXIF/GPS; repositório privado; nenhum segredo no histórico do Git.

## Auditoria (25/11/2026) — detalhes em `AUDITORIA.md`
- Nenhuma dependência, segredo, source map, backup ou arquivo interno publicado; histórico do Git sem chaves.
- Teste em Chrome sem interface (celular 390px, tablet 820px, desktop 1440px): zero erros de JS, zero violações de CSP, nenhuma imagem quebrada, nenhum estouro horizontal.
- Menu do celular fechado não recebe mais foco pelo Tab; Esc fecha o menu.
