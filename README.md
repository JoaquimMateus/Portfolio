# Portfólio de Análise de Dados & BI — Mateus Joaquim Oliveira Rocha

Site estático de alta performance desenvolvido em **Astro 5 + TypeScript + Tailwind CSS v4** para deploy na **Vercel**, apresentando estudos de caso reais em **Business Intelligence (Power BI & Microsoft Fabric)**, **Modelagem Dimensional e Relacional (Star Schema & PostgreSQL)** e **Pipelines ETL em Python**.

## Estudos de Caso Apresentados

1. **Governança & Reestruturação de CSAT (Power BI & DAX):** consolidação histórica bilíngue (PT/EN), *Star Schema*, matriz de elegibilidade (`Grupo × Produto`) e auditoria estatística (*Top 2 Box* vs. `Média × 20`) com base sintética anonimizada.
2. **Pipeline ETL — PFAT Bimestral (Dataprev):** automação em Python (`Pandas`, `SQLAlchemy`) com persistência histórica idempotente em MariaDB e suíte de testes em `Pytest` ([repositório](https://github.com/JoaquimMateus/Pfat_Bimestral)).
3. **Arquitetura de Dados — AlugApp (PostgreSQL):** modelagem Entidade-Relacionamento (+3.500 linhas de SQL em 6 migrations), conciliação financeira exata em centavos, locks transacionais e trilha de auditoria imutável ([repositório](https://github.com/AlugApp/AlugApp)).

## Comandos Locais

```bash
npm install
npm run dev      # Servidor de desenvolvimento
npm test         # Suíte Vitest (dados, interações, segurança e build)
npm run build    # Gera build estático em dist/
```

## Como Adicionar Prints Anonimizados do Power BI no Futuro

1. Salve as imagens `.webp` anonimizadas em `public/dashboards/`.
2. Preencha o array `screenshots` do projeto correspondente em `src/data/portfolio.ts` (e ajuste os percentuais de `CSAT_SIMULATION` se necessário). A aba **Painéis (Power BI)** aparecerá automaticamente no painel lateral.
