# Segurança do site

Resumo das proteções aplicadas e do porquê de cada uma.

## Arquitetura
- **Site 100% estático**: sem banco de dados, sem servidor, sem painel de login. Isso elimina as principais portas de ataque (SQL injection, invasão de painel, vazamento de banco).
- **Sem bibliotecas de terceiros** (nada de jQuery, plugins, WordPress). Nenhuma dependência para ficar desatualizada ou vulnerável.
- Únicos recursos externos: fontes do Google Fonts.

## Política de Segurança de Conteúdo (CSP)
Definida na `<meta>` do HTML **e** nos cabeçalhos (`_headers` / `vercel.json`):
- `script-src 'self'`: só executa o JavaScript do próprio site. Bloqueia scripts injetados (XSS).
- `style-src 'self' fonts.googleapis.com`: nenhum CSS inline, por isso foi tudo movido para `style.css`.
- `connect-src 'none'`: o site não envia dados para nenhum servidor.
- `form-action 'none'`, `object-src 'none'`, `base-uri 'self'`.
- `frame-ancestors 'none'`: impede que o site seja embutido em outro (clickjacking).
- `upgrade-insecure-requests`: força HTTPS.

## Cabeçalhos HTTP (Vercel / Netlify / Cloudflare)
| Cabeçalho | Proteção |
|---|---|
| Strict-Transport-Security | Força HTTPS por 2 anos |
| X-Content-Type-Options: nosniff | Impede o navegador de "adivinhar" tipo de arquivo |
| X-Frame-Options: DENY | Anti-clickjacking |
| Referrer-Policy | Não vaza a URL completa para outros sites |
| Permissions-Policy | Bloqueia câmera, microfone, localização e pagamento |
| Cross-Origin-Opener-Policy / Resource-Policy | Isolamento contra ataques entre abas/sites |

## Formulário de contato (LGPD)
- **Nenhum dado é armazenado ou enviado a servidor.** A mensagem é montada no navegador do visitante e aberta no WhatsApp dele.
- Validação de todos os campos + limite de tamanho (`maxlength`) + remoção de caracteres de controle e `< >`.
- O campo "Assunto" só aceita os valores da lista (não pode ser forjado).
- Consentimento obrigatório com a Política de Privacidade.
- O número do WhatsApp é validado (só dígitos, 12–13) antes de abrir.

## Links externos
- Todos com `rel="noopener noreferrer"` (evita *tabnabbing* e vazamento de referência).
- O link do mapa só é aceito se for de domínio do Google Maps.

## Imagens
- Metadados (EXIF: aparelho, data, GPS) **removidos** de todas as fotos.

## Outros
- `.well-known/security.txt`: padrão RFC 9116 para quem quiser relatar uma falha.
- `.gitignore` impede subir arquivos `.env` ou de sistema por engano.
- Página `404.html` própria, sem expor informações do servidor.

## Recomendações de manutenção
1. Ativar **autenticação em dois fatores** na conta do GitHub e da hospedagem.
2. Deixar o repositório **privado** se preferir (Vercel/Netlify funcionam com repo privado).
3. Renovar a data `Expires` do `security.txt` anualmente.
4. Nunca colocar senhas ou chaves em nenhum arquivo do projeto.
