# Auditoria técnica: site Werley Maciel Advocacia

Data: 25/11/2026 · Commit auditado: `e92ed76` · Correções: `0163bcc` (branch `organizacao`, ainda **não** publicadas em produção)

## A. Diagnóstico geral

**Arquitetura.** Site estático de uma página: `public/index.html` + 1 CSS + 1 JS (sem bibliotecas), fontes e imagens locais, `404.html`, `robots.txt`, `sitemap.xml` e `security.txt`. Não há back-end, banco de dados, formulários, APIs, login, `package.json`, etapa de build nem variáveis de ambiente. A Vercel publica só a pasta `public/`, com os cabeçalhos definidos em `vercel.json`.

| Área | Estado antes | Estado depois |
|---|---|---|
| Código | Enxuto, sem dependências e sem erros de JS | Igual, com 2 correções de acessibilidade no JS e no CSS |
| Segurança | Muito boa: CSP restritiva com Trusted Types, HSTS, anti-clickjacking, nada interno exposto | Igual, com o CORS restrito ao próprio domínio |
| SEO | Bom título e descrição, mas sem Open Graph completo e com o nome lido como "WerleyMaciel" | Metadados completos, nome legível, dados estruturados ampliados |
| Performance | Boa (página leve, imagens WebP, carregamento sob demanda) | Fontes pré-carregadas e dimensões nas imagens |
| Domínio | **O domínio próprio não serve este site** (ver E) | Depende da troca de DNS |

## B. Vulnerabilidades e problemas encontrados

| # | Gravidade | Onde | Problema | Correção | Validação |
|---|---|---|---|---|---|
| 1 | **CRÍTICO** (operacional) | DNS do domínio | `werleymarcieladvocacia.com` aponta para a CDN da Hostinger, que serve uma cópia incompleta do site (só o HTML, sem CSS, imagens e cabeçalhos de segurança) ou um erro 403. | **Pendente**: trocar os nameservers (ver E). O domínio já está cadastrado no projeto da Vercel. | `dig` e `curl`: a resposta traz `platform: hostinger`. |
| 2 | MÉDIO (SEO) | `index.html` (h1, menu, legendas) | Os textos ficavam em `<span>` e `<a>` colados, sem espaço entre eles. Para quem lê só o texto (Google, leitores de tela, prévias), o título virava "WerleyMacielAdvocacia & Assessoria" e o menu "O EscritórioEstrutura…". | Espaço entre os elementos. Não muda nada no visual, porque são itens de flex/grid ou de bloco. | Chrome: `h1.textContent` passou de "WerleyMacielAdvocacia & Assessoria" para "Werley Maciel Advocacia & Assessoria". |
| 3 | MÉDIO (acessibilidade) | CSS do menu do celular | O menu fechado ficava só transparente, mas os 5 links continuavam recebendo foco pelo Tab, sem aparecer na tela. | `visibility:hidden` quando fechado. A transição foi mantida. | Chrome (390px): `visibility` passou de `visible` para `hidden` com o menu fechado e volta a `visible` ao abrir. |
| 4 | MÉDIO (acessibilidade) | `main.js` | A tecla Esc não fechava o menu do celular. | Esc fecha o menu e devolve o foco ao botão. | Chrome: antes o menu ficava aberto e o foco ia para BODY; depois o menu fecha e o foco vai para o BUTTON. |
| 5 | MÉDIO (acessibilidade) | CSS (`--stone`, rodapé) | Contraste abaixo do WCAG AA: cinza dos rótulos e do aviso das áreas com 2,86:1 e 3,21:1; rodapé inferior com 3,55:1. | Cinza escurecido (`#69645b`) e opacidade do rodapé subida para 0,6. A diferença visual é mínima. | Recalculado: 4,76:1 no fundo bege, 5,34:1 no fundo claro e 6,73:1 no rodapé (mínimo exigido: 4,5:1). |
| 6 | MÉDIO (SEO) | `<head>` | Open Graph incompleto: só havia `og:image`, sem título, descrição, URL e tipo. A imagem era vertical (1478×1920) e saía cortada no WhatsApp e no Facebook. Não havia Twitter Card. | Open Graph e Twitter Card completos, com nova imagem `og-fachada.jpg` de 1200×630 (recorte da fachada, sem EXIF). | Revisado no HTML; imagem conferida visualmente. |
| 7 | BAIXO (segurança) | Cabeçalhos da Vercel | A Vercel envia `Access-Control-Allow-Origin: *` por padrão, o que deixa scripts de qualquer site lerem as páginas. O risco é baixo, porque o conteúdo é público. | Valor restrito a `https://werleymarcieladvocacia.com` no `vercel.json`. | Prévia da Vercel: o cabeçalho voltou com o domínio. |
| 8 | BAIXO (acessibilidade) | "Voltar ao topo" | Área de toque com 20px de altura, abaixo dos 24px do WCAG 2.2. | `padding` vertical. | Medido no Chrome. |
| 9 | BAIXO (acessibilidade) | Links e botões | O contorno de foco do teclado era o padrão do navegador, pouco visível no fundo escuro. | Contorno dourado só para navegação por teclado (`:focus-visible`). Quem usa mouse não vê diferença. | Visual. |
| 10 | BAIXO (SEO) | `<head>` | A `<meta name="keywords">` tinha 20 termos. O Google ignora essa tag, e o Bing trata listas longas como sinal de spam. | Removida. | Não se aplica. |
| 11 | BAIXO (performance) | Imagens | As imagens não tinham `width`/`height` no HTML. O CSS já evitava a página "pular", mas os atributos são a garantia padrão. | Atributos com as dimensões reais e `height:auto` global. | Chrome: nenhuma imagem distorcida ou quebrada, nenhum estouro horizontal. |

**Verificado e sem problema:** XSS (sem `innerHTML`, `eval` ou script inline; CSP com Trusted Types), SQL injection, CSRF e SSRF (não há back-end), open redirect e path traversal (não há parâmetros nem rotas dinâmicas), credenciais no código e no histórico do Git (busca por padrões de chaves e senhas sem resultado), source maps, arquivos de backup, `README`, `SEGURANCA`, `vercel.json`, `.git` e `.env` (todos dão 404), listagem de pastas (desativada), `TRACE` (recusado com 405), HTTP→HTTPS (308), links externos com `noopener noreferrer`, fotos sem EXIF/GPS, `/index.html`→`/` (308), 404 com status correto e `noindex`, dependências vulneráveis (o projeto não tem nenhuma).

## C. Melhorias de SEO

**Metadados.** Título (60 caracteres) e descrição mantidos, porque já eram bons e locais. Adicionados: `robots` (`max-image-preview:large`), Open Graph completo (`og:type`, `og:locale`, `og:site_name`, `og:title`, `og:description`, `og:url`, imagem 1200×630 com `alt`), `twitter:card` e `canonical` no domínio próprio.

**Dados estruturados (JSON-LD, `@graph`).** `WebSite`, `WebPage`, `LegalService` (nome, nomes alternativos, endereço, telefone, e-mail, horário, mapa, Instagram, logo, fotos, áreas, `areaServed` = Canaã dos Carajás/PA) e `Person` (Dr. Werley Maciel, advogado, credencial OAB/PA 21.915). Tudo corresponde a informação visível no site. Ficaram de fora, por não estarem no site: avaliações, coordenadas, faixa de preço e `BreadcrumbList` (não se aplica a site de uma página só).

**Sitemap.** URL principal com `lastmod` e 5 imagens (sitemap de imagens). **robots.txt:** libera tudo e aponta o sitemap. Nada necessário à renderização é bloqueado.

**Palavras-chave já presentes de forma natural** (título, h1/h2/h3, textos, `alt`):

| Grupo | Termos |
|---|---|
| Principais | advogado em Canaã dos Carajás, escritório de advocacia em Canaã dos Carajás, assessoria jurídica Canaã dos Carajás |
| Marca | Werley Maciel, Dr. Werley Maciel, Werley Maciel Advocacia, WM Advocacia e Assessoria |
| Por área | advogado trabalhista / previdenciário / criminal / de família / civil / empresarial / imobiliário + Canaã dos Carajás |
| Cauda longa (já no texto) | divórcio consensual, pensão alimentícia, inventário extrajudicial, aposentadoria INSS, BPC/LOAS, auxílio-doença, usucapião, verbas rescisórias, habeas corpus |
| Geográficos | Canaã dos Carajás, PA, Pará, Vale dos Sonhos, região de Carajás |

Não foram criadas páginas artificiais nem texto escondido. **Próximo passo recomendado** (exige validação do advogado): uma seção de **perguntas frequentes** com respostas informativas reais, por exemplo "Quanto tempo leva um inventário extrajudicial?" ou "Quem tem direito ao BPC/LOAS?". É o que mais ajuda em pesquisas de cauda longa. Só deve ser publicada com o texto revisado por ele.

## D. Performance

Carregamento inicial: HTML 17 KB, CSS 21 KB, JS 4 KB, 3 fontes com 112 KB no total, foto do topo com 148 KB (`fetchpriority="high"`) e logo com 84 KB. As outras fotos só carregam ao rolar (`loading="lazy"`). A Vercel comprime com Brotli. Não há terceiros, bibliotecas ou requisições bloqueantes além do CSS.

O que foi feito: pré-carregamento das duas fontes principais (texto definitivo aparece mais cedo, com menos troca de fonte), dimensões nas imagens (CLS), imagem de compartilhamento mais leve que a anterior (152 KB contra 251 KB).

O que não foi feito, de propósito: as animações (zoom do topo, carrossel, pulso do WhatsApp e do mapa) foram mantidas. Elas são leves (só `transform`/`opacity`) e já respeitam "reduzir movimento".

**Não medido:** LCP, INP e TTFB de campo. Só podem ser medidos com o domínio servindo pela Vercel. Fazer depois da troca de DNS em https://pagespeed.web.dev.

**Oportunidades restantes (baixo impacto):** otimizar o `logo.svg` (84 KB é grande para uma logo; pode cair bastante com SVGO ou virar WebP), gerar versões menores da foto do topo para celular (`srcset`) e versões AVIF.

## E. Pendências (exigem ação do proprietário)

1. **CRÍTICO: DNS.** No hPanel da Hostinger, trocar os nameservers para `ns1.vercel-dns.com` e `ns2.vercel-dns.com`. Até isso acontecer, o domínio continua mostrando a cópia quebrada da Hostinger.
2. **Publicar as correções.** Estão na branch `organizacao`. Para irem ao ar: mesclar na `main`.
3. **Google Search Console:** cadastrar o domínio, verificar por registro TXT no DNS e enviar o `sitemap.xml`.
4. **Google Business Profile:** criar ou reivindicar o perfil, com nome, endereço, telefone e horário **idênticos** aos do site. É o fator que mais pesa em buscas locais ("advogado perto de mim").
5. **Nome do domínio.** `werleymarcieladvocacia.com` está escrito "Mar**c**iel", e o nome no site é "Maciel". Se não foi intencional, vale registrar também `werleymacieladvocacia.com` e redirecioná-lo, porque quem digitar o nome certo não encontra o site.
6. **Ícone para iPhone** (`apple-touch-icon` em PNG 180×180): hoje só existe o favicon em SVG.
7. **HSTS preload:** depois que o domínio estiver estável na Vercel, inscrever em https://hstspreload.org (opcional).

## Conformidade com a publicidade da OAB (para validação do advogado)

O site já tem pontos fortes: aviso ético, nenhuma promessa explícita de êxito, nenhum preço, depoimento ou comparação, e informações sobre as áreas com caráter informativo. **Nenhum texto institucional foi alterado.** Para revisão, considerando a vedação do Provimento 205/2021 a "expressões persuasivas, de autoengrandecimento ou de comparação":

| Trecho | Observação |
|---|---|
| "Werley Maciel — **CEO** e Fundador" | "CEO" é termo empresarial e mercantil. "Advogado e fundador" é mais seguro. |
| "Ser **referência** em advocacia…" (Visão) | Pode ser lido como autoengrandecimento. |
| "serviços jurídicos **de excelência**" (Missão) e "compromisso com a **excelência**" (Sobre) | Mesmo ponto. |
| "compromisso com **os resultados**" (Visão) | Pode sugerir expectativa de resultado. "Compromisso com cada demanda" evita a leitura. |
| "lidera uma **equipe preparada**" | Tudo bem se houver equipe. Se não houver, retirar. |

## F. Resultado final

O código está em nível profissional para um site institucional estático. A superfície de ataque é mínima: sem servidor, sem dados de visitantes, sem terceiros. A proteção no navegador (CSP com Trusted Types e cabeçalhos completos) está acima da média de sites de escritórios. As correções desta auditoria são pontuais e foram validadas no Chrome em 390px, 820px e 1440px: zero erros de JS, zero violações de CSP, nenhuma imagem quebrada, todas as 20 animações de entrada funcionando, menu e janelas funcionando.

O que falta para o nível profissional completo está **fora do código**: (1) apontar o domínio para a Vercel, (2) Search Console, (3) Google Business Profile e (4) a revisão dos textos sob a ótica da OAB. Nenhuma dessas medidas garante posição no Google. Elas criam as condições técnicas para que o site seja encontrado e indexado corretamente.
