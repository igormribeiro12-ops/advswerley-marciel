# Segurança do site

Documento interno. Não é publicado: só a pasta `public/` vai para o site.

## Arquitetura
- **Site 100% estático**: sem banco de dados, sem servidor, sem painel de login. Elimina SQL injection, invasão de painel e vazamento de banco.
- **Só a pasta `public/` é publicada** (`outputDirectory` no `vercel.json`). README, este documento e arquivos de configuração nunca chegam ao site.
- **Zero dependências e zero terceiros**: nenhuma biblioteca, CDN ou Google Fonts. As fontes ficam em `public/assets/fonts/`. O navegador do visitante só conversa com o próprio domínio (nenhum IP de visitante é enviado ao Google — ponto a favor na LGPD).
- **Código-fonte enxuto**: sem comentários, anotações internas ou dados de configuração visíveis no HTML/CSS/JS publicados.

## Content Security Policy (CSP)
Definida no cabeçalho (`vercel.json`) e repetida na `<meta>` do HTML como reserva:
- `default-src 'self'`: tudo só do próprio domínio.
- `script-src 'self'`: bloqueia scripts injetados (XSS). Não há script nem estilo inline.
- `require-trusted-types-for 'script'; trusted-types 'none'`: o navegador recusa `innerHTML` e afins — mesmo que alguém consiga injetar texto, ele não vira código.
- `connect-src 'none'`, `form-action 'none'`: o site não envia dados a servidor nenhum.
- `object-src 'none'`, `frame-src 'none'`, `base-uri 'none'`.
- `frame-ancestors 'none'` (só no cabeçalho): ninguém pode embutir o site (clickjacking).
- `upgrade-insecure-requests`: força HTTPS.

## Cabeçalhos HTTP (`vercel.json`)
| Cabeçalho | Proteção |
|---|---|
| Strict-Transport-Security | Força HTTPS por 2 anos |
| X-Content-Type-Options: nosniff | Impede o navegador de "adivinhar" o tipo de arquivo |
| X-Frame-Options: DENY | Anti-clickjacking (navegadores antigos) |
| Referrer-Policy: no-referrer | Não envia a URL de origem a nenhum site |
| Permissions-Policy | Bloqueia câmera, microfone, localização, pagamento, USB etc. |
| Cross-Origin-Opener/Resource-Policy | Isolamento contra ataques entre abas/sites |
| Cache-Control | Fontes e imagens em cache; CSS/JS sempre revalidados (mudanças aparecem na hora) |

## Formulário de contato (LGPD)
- **Nada é armazenado nem enviado a servidor.** A mensagem é montada no navegador do visitante e aberta no WhatsApp dele.
- Validação de todos os campos, limite de tamanho, remoção de caracteres de controle, `< >` e caracteres invisíveis de direção de texto.
- Telefone só aceita dígitos, espaço, `( ) + -`. "Assunto" só aceita os valores da lista.
- Consentimento obrigatório com a Política de Privacidade.
- O número do WhatsApp é validado (só dígitos, 12–13) antes de qualquer link ser criado.

## Links e arquivos
- Links externos com `rel="noopener noreferrer"` (evita *tabnabbing*).
- Link do mapa só é aceito se for do Google Maps.
- Fotos sem metadados (EXIF/GPS) — verificado.
- `/.well-known/security.txt` (RFC 9116) para relato de falhas.
- `404.html` própria, sem JavaScript e sem expor informações do servidor.
- `.gitignore` impede subir `.env`, chaves e arquivos de sistema.

## Configuração (único lugar)
Em `public/assets/js/main.js`, linhas 3–4: `WHATSAPP` (ex.: `55` + DDD + número) e `MAPS_URL`.

## Checklist após publicar
1. Abrir `https://SEU-DOMINIO/SEGURANCA.md` e `/README.md` → devem dar 404.
2. Testar em https://securityheaders.com e https://observatory.mozilla.org (meta: nota A/A+).
3. Ativar **autenticação em dois fatores** no GitHub e na Vercel.
4. Manter o repositório **privado** (já está).
5. Trocar `SEU-DOMINIO` em `public/robots.txt` e `public/sitemap.xml`; conferir o e-mail em `public/.well-known/security.txt`.
6. Renovar a data `Expires` do `security.txt` todo ano (vence em 16/11/2027).
7. Nunca colocar senhas ou chaves em nenhum arquivo do projeto.
