# Conexão Educativa

Guia de decisão educacional para pais e estudantes, com frente secundária para
professores e escolas. Domínio: conexaoeducativa.com.br.

Conceito e plano de lançamento aprovados em 28/12/2026. Este repositório contém
o scaffold (lotes 1 e 2 do plano): home, 5 editorias, calendário educacional
2027, páginas institucionais e a coleção de guias pronta para a onda 1.
Nenhum artigo da onda 1 foi publicado ainda: o conteúdo entra texto a texto,
com aprovação prévia.

## Stack

- Astro 5, site estático, `trailingSlash: 'always'`.
- Cloudflare Workers com static assets (`wrangler.jsonc`), mesmo padrão do
  Info Guia São Paulo e do 365 Notícias.
- Sitemap (`@astrojs/sitemap`), RSS (`/rss.xml`), robots.txt e 404 própria.

## Comandos

```bash
npm install
npm run dev      # desenvolvimento local
npm run build    # build de produção em dist/
npm run preview  # prévia do build
npm run deploy   # build + wrangler deploy
```

Deploy alternativo: conectar o repositório em Workers & Pages, com build
command `npm run build` e deploy command `npx wrangler deploy`.

## Medição: inativa por padrão

O código de medição está pronto e **inativo**. Sem a variável de build
`PUBLIC_GTM_ID`, nenhum script do Google Tag Manager é incluído nas páginas e
nenhum cookie de medição é gravado.

Para ativar, defina `PUBLIC_GTM_ID` nas variáveis de build de produção do
Worker. Com o ID definido, o banner de consentimento aparece e o GTM só
carrega após o aceite do visitante, com Consent Mode v2 negado por padrão e
evento de clique de saída (`clique_saida`) no dataLayer.

## Conteúdo

Guias ficam em `src/content/guias/` como arquivos Markdown, com o schema em
`src/content.config.ts`. Campos obrigatórios incluem `author` (autor real, sem
valor padrão de propósito), `editoria`, `publishedAt` e `description`.
`conferidoEm` alimenta o selo de conferência da fonte, `sponsored: true`
identifica conteúdo de parceiro na página e `draft: true` mantém o guia fora
das páginas e do RSS. Há um modelo em `src/content/guias/_modelo-guia.md`,
marcado como rascunho.

Editorias e textos de apresentação ficam em `src/lib/site.ts`. As páginas de
editoria nascem na raiz: `/bolsas-e-acesso/`, `/escola-e-faculdade/`,
`/cursos-e-carreira/`, `/familia-e-aprendizagem/` e `/professor-e-escola/`.
Guias nascem em `/guias/<slug>/`.

## Pendências de decisão

Itens que dependem de decisão do responsável pelo portal e **não** foram
inventados neste scaffold:

1. Autor que assina os guias e, se houver, revisor de educação.
2. Canal oficial de contato (e-mail ou formulário), a publicar em
   `/contato/` e `/correcoes/` antes do lançamento.
3. Conta do Google Search Console e do GTM/GA4, e o ID `PUBLIC_GTM_ID` de
   produção.
4. Dados institucionais publicados (responsável legal e documento), se forem
   exibidos no site.
5. Aprovação da identidade visual (logo, cores e capa) desta primeira versão.
6. DNS e delegação para a Cloudflare, após a conclusão do registro do domínio.
   O www deve redirecionar para a raiz na Cloudflare.
7. Auditoria dos destinos antigos do domínio antes do lançamento: padrões de
   spam do perfil herdado respondem 410, redirect só com equivalente real.

## Calendário 2027

A página `/calendario-educacional-2027/` traz as datas conferidas em
28/12/2026: resultado do Enem 2026 em 18/01/2027, inscrições do Sisu 2027 de
19 a 23/01/2027, resultado em 29/01/2027 e lista de espera de 29/01 a
02/02/2027. ProUni e Fies do primeiro semestre estavam sem edital de
candidatos nessa data e aparecem como aguardando edital, sem data estimada
tratada como oficial.
