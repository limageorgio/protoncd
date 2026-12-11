# Plano de Indexacao - Ciclo Operacional

Data base da auditoria: 2026-04-24 11:42:03 UTC
Origem: INDEXACAO_AUDITORIA_RESULT.json

## Estado Atual

- URLs auditadas (sitemap): 283
- URLs com issues: 0
- URLs sem issues: 283

## Pos-publicacao (2026-04-24 11:42:03 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 0
- URLs sem issues: 283
- Delta vs baseline do ciclo:
  - URLs com issues: -277
  - duplicate_variant_without_html_live_200: 277 -> 0 (-277)

## Foco do Ciclo Atual

- Corrigir a duplicidade entre URL canônica .html e variantes ainda referenciadas fora do padrão.
- Manter uma única URL final por página em sitemap, canonical, OG e links internos.
- Assumir GitHub Pages como hospedagem final e não depender de 301.
- Revalidar canonical, robots, hreflang e links internos após cada lote.
- Reexecutar a auditoria completa e comparar a redução do residual.

## Marco Inicial do Ciclo

- URLs auditadas (sitemap): 283
- URLs com issues: 277
- URLs sem issues: 6
- Motivo principal: variantes sem .html ainda ativas com status 200.

## Pos-deploy (2026-04-16 18:29:15 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 179
- URLs sem issues: 104
- Delta vs baseline:
  - URLs com issues: -33
  - title_len_outside_20_70: 179 -> 151 (-28)
  - desc_len_outside_70_180: 112 -> 84 (-28)

## Histórico de Ciclos Anteriores

## Pos-lote 2 (2026-04-16 18:38:42 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 178
- URLs sem issues: 105
- Delta vs baseline:
  - URLs com issues: -34
  - title_len_outside_20_70: 179 -> 150 (-29)
  - desc_len_outside_70_180: 112 -> 83 (-29)
- Delta vs pos-deploy anterior:
  - URLs com issues: -1
  - title_len_outside_20_70: -1
  - desc_len_outside_70_180: -1

## Pos-push lote 2 (2026-04-16 18:37:31 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 168
- URLs sem issues: 115
- Delta vs baseline:
  - URLs com issues: -44
  - title_len_outside_20_70: 179 -> 140 (-39)
  - desc_len_outside_70_180: 112 -> 73 (-39)
- Delta vs pos-lote 2 anterior:
  - URLs com issues: -10
  - title_len_outside_20_70: -10
  - desc_len_outside_70_180: -10

## Pos-lote 3 (2026-04-16 18:57:58 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 161
- URLs sem issues: 122
- Delta vs baseline:
  - URLs com issues: -51
  - title_len_outside_20_70: 179 -> 133 (-46)
  - desc_len_outside_70_180: 112 -> 67 (-45)
- Delta vs pos-push lote 2:
  - URLs com issues: -7
  - title_len_outside_20_70: -7
  - desc_len_outside_70_180: -6

## Pos-lote 4 (2026-04-16 18:44:46 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 150
- URLs sem issues: 133
- Delta vs baseline:
  - URLs com issues: -62
  - title_len_outside_20_70: 179 -> 125 (-54)
  - desc_len_outside_70_180: 112 -> 64 (-48)
- Delta vs pos-lote 3:
  - URLs com issues: -11
  - title_len_outside_20_70: -8
  - desc_len_outside_70_180: -3

## Pos-lote 5 (2026-04-16 18:48:50 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 141
- URLs sem issues: 142
- Delta vs baseline:
  - URLs com issues: -71
  - title_len_outside_20_70: 179 -> 116 (-63)
  - desc_len_outside_70_180: 112 -> 64 (-48)
- Delta vs pos-lote 4:
  - URLs com issues: -9
  - title_len_outside_20_70: -9
  - desc_len_outside_70_180: 0

## Pos-lote 6 (2026-04-16 18:55:22 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 131
- URLs sem issues: 152
- Delta vs baseline:
  - URLs com issues: -81
  - title_len_outside_20_70: 179 -> 107 (-72)
  - desc_len_outside_70_180: 112 -> 63 (-49)
- Delta vs pos-lote 5:
  - URLs com issues: -10
  - title_len_outside_20_70: -9
  - desc_len_outside_70_180: -1

## Pos-lote 7 (2026-04-16 19:59:09 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 121
- URLs sem issues: 162
- Delta vs baseline:
  - URLs com issues: -91
  - title_len_outside_20_70: 179 -> 97 (-82)
  - desc_len_outside_70_180: 112 -> 63 (-49)
- Delta vs pos-lote 6:
  - URLs com issues: -10
  - title_len_outside_20_70: -10
  - desc_len_outside_70_180: 0

## Pos-lote 8 (2026-04-16 20:07:17 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 111
- URLs sem issues: 172
- Delta vs baseline:
  - URLs com issues: -101
  - title_len_outside_20_70: 179 -> 87 (-92)
  - desc_len_outside_70_180: 112 -> 63 (-49)
- Delta vs pos-lote 7:
  - URLs com issues: -10
  - title_len_outside_20_70: -10
  - desc_len_outside_70_180: 0

## Pos-lote 9 (2026-04-16 21:48:17 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 87
- URLs sem issues: 196
- Delta vs baseline:
  - URLs com issues: -125
  - title_len_outside_20_70: 179 -> 63 (-116)
  - desc_len_outside_70_180: 112 -> 60 (-52)
- Delta vs pos-lote 8:
  - URLs com issues: -24
  - title_len_outside_20_70: -24
  - desc_len_outside_70_180: -3

## Pos-lote 10 (2026-04-16 22:16:00 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 79
- URLs sem issues: 204
- Delta vs baseline:
  - URLs com issues: -133
  - title_len_outside_20_70: 179 -> 55 (-124)
  - desc_len_outside_70_180: 112 -> 52 (-60)
- Delta vs pos-lote 9:
  - URLs com issues: -8
  - title_len_outside_20_70: -8
  - desc_len_outside_70_180: -8

## Pos-lote 11 (2026-04-16 22:28:00 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 72
- URLs sem issues: 211
- Delta vs baseline:
  - URLs com issues: -140
  - title_len_outside_20_70: 179 -> 47 (-132)
  - desc_len_outside_70_180: 112 -> 45 (-67)
  - http_status_not_200: 1
  - missing_canonical: 1
- Delta vs pos-lote 10:
  - URLs com issues: -7
  - title_len_outside_20_70: -8
  - desc_len_outside_70_180: -7
  - Novo residual tecnico: 1 URL com status nao-200 e sem canonical

## Sincronizacao Externa (2026-04-16 22:32:00 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 64
- URLs sem issues: 219
- Delta vs baseline:
  - URLs com issues: -148
  - title_len_outside_20_70: 179 -> 40 (-139)
  - desc_len_outside_70_180: 112 -> 36 (-76)
  - http_status_not_200: 1 (mantido)
  - missing_canonical: 1 (mantido)
- Delta vs pos-lote 11:
  - URLs com issues: -8
  - title_len_outside_20_70: -7
  - desc_len_outside_70_180: -9

## Pos-lotes E4 e E5 (2026-04-16 22:56:35 UTC)

- URLs auditadas (sitemap): 283
- URLs com issues: 48
- URLs sem issues: 235
- Delta vs baseline:
  - URLs com issues: -164
  - title_len_outside_20_70: 179 -> 33 (-146)
  - desc_len_outside_70_180: 112 -> 27 (-85)
  - http_status_not_200: 1 (mantido)
  - missing_canonical: 1 (mantido)
- Delta vs Sincronizacao Externa:
  - URLs com issues: -16
  - title_len_outside_20_70: -7
  - desc_len_outside_70_180: -9

## Prioridade de execucao
4. Revalidar em lote por sitemap no Search Console
5. Reexecutar auditoria e comparar queda das issues

## Prioridade Atual

1. Revalidar que cada página aponta para uma única URL canônica.
2. Padronizar os links internos para a mesma forma de URL.
3. Manter sitemap, canonical e Open Graph alinhados.
4. Reexecutar a auditoria e acompanhar a queda do residual.

## Checklist gerenciavel por sprint

### Sprint 1 - Titles

- [x] Implementar regra de redirecionamento 301 para variantes sem .html (deploy realizado)
- [x] Validar amostra de 50 URLs em produÃ§Ã£o apÃ³s o deploy (validaÃ§Ã£o por auditoria completa: 283 URLs)
- [x] Corrigir lote prioritÃ¡rio inicial (34 URLs: home, regionais, serviÃ§os e EN) no repositÃ³rio
- [x] Corrigir prÃ³ximo lote atÃ© completar 60 URLs prioritÃ¡rias (concluido: 134/60)
- [ ] Garantir unicidade por pagina
- [ ] Evitar repeticao de padrao em massa

### Sprint 2 - Descriptions

- [ ] Corrigir 60 URLs com maior impressao no Search Console
- [ ] Garantir resumo util e orientado ao usuario
- [ ] Evitar excesso de palavras-chave

### Sprint 3 - Consolidacao

- [ ] Revisar URLs restantes de title
- [ ] Revisar URLs restantes de description
- [ ] Atualizar lastmod nos sitemaps alterados
- [ ] Solicitar recrawl/indexing no Search Console

## Criterio de aceite por ciclo

- 0 URLs com status diferente de 200 no sitemap
- 0 URLs com noindex indevido
- 0 URLs sem canonical valido
- 0 variantes sem .html retornando 200 em URL canÃ´nica .html
- Reducao continua de title_len_outside_20_70
- Reducao continua de desc_len_outside_70_180

## Comandos de revalidacao

1. Rodar auditoria geral

python _tmp_full_indexing_audit.py

2. Comparar resultados

- Abrir INDEXACAO_AUDITORIA_RESULT.json
- Comparar summary.issue_counts com o ciclo anterior
- Atualizar este plano com os novos numeros

## Observacoes

- Este ciclo mediu principalmente prontidao de indexacao on-page via sitemap.
- Para diagnostico completo de "Crawled - currently not indexed", combinar com:
  - URL Inspection por amostra de URLs prioritarias
  - Relatorio de canonical selecionada pelo Google
  - Verificacao de conteudo duplicado entre paginas regionais



## Pos-lote E9

- URLs auditadas (sitemap): 283
- URLs com issues: 21
- URLs sem issues: 262
- Delta vs Pos-lotes E8:
  - URLs com issues: -8
  - title_len_outside_20_70: 21 -> 16 (-5)
  - desc_len_outside_70_180: 29 -> 21 (-8)

## Resultado Final - Pos-Lotes E9, E10, E11 e E12 (2026-04-16)

- URLs auditadas (sitemap): 283
- URLs com issues: 0 ??
- URLs sem issues: 283
- Delta vs Pos-lote E8:
  - URLs com issues: -29
  - title_len_outside_20_70: 21 -> 0 (-21)
  - desc_len_outside_70_180: 29 -> 0 (-29)

**Meta Atingida!** O site esta 100% com titulos e descricoes adequados aos padroes de SEO (20-70 caracteres para titulos e 70-180 para descricoes).

---

## Convencao de URL (2026-12-11)

Regra unica, aplicada em canonical, sitemap, OG e links internos:

| Secao | Formato final | Exemplo |
|---|---|---|
| Raiz e `/en/` | sem `.html` | `/analise-vibracao-elevadores` |
| `/artigos/` e pastas regionais | com `.html` | `/brasilia/analise-vibracao-elevadores-brasilia.html` |

- `generate_sitemaps.py` e a unica fonte dos sitemaps. Ele aplica essa regra em `to_loc()`.
- `fix_sitemap_urls.py` foi removido: forcava `.html` em `/artigos/` e contrariava o canonical.
- Paginas `noindex`, redirecionamentos e `404.html` ficam fora do sitemap via `EXCLUDED_FILES`/`EXCLUDED_DIRS`.

## hreflang (2026-12-11)

- Cada par PT/EN e reciproco: `pt-BR`, `en` e um unico `x-default`.
- `x-default` aponta para a versao PT (mercado principal).
- Paginas sem versao traduzida declaram apenas `hreflang="en"` ou apenas `pt-BR` auto-referente.
- Validacao: 288 paginas com canonical, 0 tags duplicadas, 0 problemas de reciprocidade.

## Limpeza aplicada (2026-12-11)

- Removidos 224 diretorios-stub `artigos/*.html/` que respondiam 200 vazio e cujo destino retornava 404.
- URLs quebradas corrigidas: 54 links para `inspecao-predial.html` (inexistente) passaram a apontar para `/landing-servicos`, e 2 links da home para artigos ganharam o segmento `/elevadores/`.
- `ibitinga/avcb-clcb-ibitinga.html` virou redirecionamento com `noindex` e canonical no destino, fora do sitemap.
- Links internos para paginas de raiz e `/en/` normalizados para a forma canonica (1.657 hrefs).
