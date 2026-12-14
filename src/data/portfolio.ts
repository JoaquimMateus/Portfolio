export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectCodeBlock {
  label: string;
  language: 'dax' | 'python' | 'sql';
  provenanceLabel: string;
  code: string;
}

export interface CaseStudyProject {
  id: 'projeto-csat' | 'projeto-pfat' | 'projeto-alugapp';
  category: string;
  title: string;
  cardSummary: string;
  tags: string[];
  diagramType: 'star-schema' | 'etl-pipeline' | 'er-relational';
  complianceNote?: string;
  repoUrl?: string;
  repoLabel?: string;
  problemBullets: string[];
  impactBullets: string[];
  modelingTitle: string;
  modelingSummary: string;
  modelingHighlights: string[];
  diagramPdf?: {
    url: string;
    label: string;
  };
  codeBlocks: ProjectCodeBlock[];
  screenshots?: ProjectScreenshot[];
}

export const PROFILE = {
  fullName: 'Mateus Joaquim Oliveira Rocha',
  brandName: 'MATEUS JOAQUIM OLIVEIRA ROCHA',
  shortBrandName: 'MATEUS JOAQUIM',
  roleBadge: 'ANÁLISE DE DADOS, BI & MODELAGEM',
  location: 'Brasília, DF',
  email: 'mateusjoaquim10@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mateus-joaquim',
  githubUrl: 'https://github.com/JoaquimMateus',
  cvUrl: '/cv/Mateus_Joaquim_Oliveira_Rocha_CV.pdf',
  heroTitle: 'Transformando dados em modelos confiáveis e decisões estratégicas',
  heroSubtitle:
    'Graduando em Ciência da Computação com vivência prática em Business Intelligence (Power BI & Microsoft Fabric), modelagem dimensional e relacional, automação de pipelines ETL em Python e governança de indicadores executivos.',
  kpis: [
    { value: '3 Painéis', label: 'Executivos via Fabric (Dataprev)' },
    { value: '3.5k+ SQL', label: 'Modelagem Relacional em Produção' },
    { value: 'DP-900', label: 'Certificado Microsoft Azure Data' },
  ],
} as const;

export const CSAT_SIMULATION = {
  badge: 'Simulação Ilustrativa · Base Sintética',
  title: 'Auditoria CSAT · Top 2 Box vs. Média × 20',
  subtitleOfficial: 'Evolução real da satisfação após expurgo de ruído e padronização PT/EN',
  subtitleCompare: 'Comparativo revelando como a métrica legada (neutros = 60%) mascarava a alta real',
  points: [
    { cycle: '2023', top2Box: 64, legacyAvg20: 84 },
    { cycle: '2024', top2Box: 67, legacyAvg20: 83 },
    { cycle: '2025', top2Box: 71, legacyAvg20: 82 },
    { cycle: '2026', top2Box: 78, legacyAvg20: 79 },
  ],
  pills: ['Top 2 Box Oficial: +7 pp ▲', '60 Pares Grupo×Produto', 'Star Schema'],
};

export const PROJECTS: CaseStudyProject[] = [
  {
    id: 'projeto-csat',
    category: 'Business Intelligence · Power BI & DAX',
    title: 'Governança & Reestruturação de CSAT',
    cardSummary:
      'Consolidação histórica de ciclos (PT até 2025 e EN em 2026), modelagem Star Schema, matriz de elegibilidade em DAX (60 pares Grupo × Produto) e auditoria Top 2 Box.',
    tags: ['Power BI', 'DAX', 'Star Schema', 'Power Query (M)', 'Python'],
    diagramType: 'star-schema',
    complianceNote:
      'Por questões de confidencialidade e compliance, todos os dados e métricas exibidos utilizam base sintética anonimizada que preserva integralmente a arquitetura e as regras de negócio do projeto.',
    problemBullets: [
      'Schema Drift bilíngue: escala Likert em português até 2025 ("Muito Insatisfeito" a "Muito Satisfeito") e em inglês em 2026 ("Very Poor" a "Very Good"), com novos produtos.',
      'Quebra de histórico da categoria OUTROS nos gráficos evolutivos devido a bloqueios de relacionamento na dimensão de grupos.',
      'Ruído de coleta: respondentes avaliando produtos e temas não contratados pelo seu grupo de clientes.',
      'Divergência metodológica: coexistência entre CSAT padrão (Top 2 Box) e cálculo legado (Média × 20), que atribuía 60% de peso a respostas neutras.',
    ],
    impactBullets: [
      'Fonte Única de Verdade (SSOT): adoção oficial do CSAT Top 2 Box em painel, relatório técnico e apresentação executiva.',
      'Correção da narrativa executiva: revelou evolução positiva real entre 2025 e 2026, revertendo falsa leitura de queda.',
      'Expurgo automático de ruído via matriz de elegibilidade validada com stakeholders (60 combinações Grupo × Produto + 3 grupos elegíveis para Marketplace).',
      'Série histórica 100% íntegra para todos os segmentos, incluindo o agrupamento dinâmico OUTROS.',
    ],
    modelingTitle: 'Modelo Dimensional (Star Schema) & Matriz de Elegibilidade',
    modelingSummary:
      'Tabelas fato padronizadas no Power Query (Text.Trim, Text.Upper e tipagem explícita) conectadas às dimensões dCalendario, dGrupos, dNivel e Legenda, apoiadas por tabela de regras MatrizGrupoProduto.',
    modelingHighlights: [
      'Normalização bilíngue PT/EN centralizada nas medidas DAX sem duplicar colunas.',
      'Recuperação histórica de OUTROS com CALCULATE + REMOVEFILTERS(\'dGrupos\').',
      'Unificação de 13 produtos via UNION/SELECTCOLUMNS filtrada por CONTAINS sobre DATATABLE.',
    ],
    codeBlocks: [
      {
        label: 'DAX · Recuperação Histórica de OUTROS & Top 2 Box',
        language: 'dax',
        provenanceLabel: 'Implementação representativa da arquitetura',
        code: `CSAT Oficial (Top 2 Box) =
VAR RespostasValidas =
    CALCULATE(
        COUNTROWS(fPesquisa),
        fPesquisa[NotaTexto] IN {
            "Muito Insatisfeito", "Insatisfeito", "Neutro", "Satisfeito", "Muito Satisfeito",
            "Very Poor", "Poor", "Fair", "Good", "Very Good"
        }
    )
VAR RespostasPositivas =
    CALCULATE(
        COUNTROWS(fPesquisa),
        fPesquisa[NotaTexto] IN { "Satisfeito", "Muito Satisfeito", "Good", "Very Good" }
    )
RETURN
    DIVIDE(RespostasPositivas, RespostasValidas)

CSAT Grupo OUTROS =
CALCULATE(
    [CSAT Oficial (Top 2 Box)],
    REMOVEFILTERS('dGrupos'),
    KEEPFILTERS('dGrupos'[GrupoPadronizado] IN { "OUTROS", "LEGADO_DESCONTINUADO" })
)`,
      },
      {
        label: 'DAX · Filtro de Uso Real (AvaliaProduto 2026)',
        language: 'dax',
        provenanceLabel: 'Implementação representativa da arquitetura',
        code: `AvaliaProduto 2026 =
VAR BaseUnificada =
    UNION(
        SELECTCOLUMNS('Total até 2025', "Grupo", UPPER(TRIM([Grupo])), "Produto", [Produto], "Nota", [Nota]),
        SELECTCOLUMNS('Total 2026', "Grupo", UPPER(TRIM([Grupo])), "Produto", [Produto], "Nota", [Nota])
    )
RETURN
    FILTER(
        BaseUnificada,
        CONTAINS(
            MatrizGrupoProduto,
            MatrizGrupoProduto[Grupo], [Grupo],
            MatrizGrupoProduto[Produto], [Produto]
        )
    )`,
      },
    ],
    screenshots: [],
  },
  {
    id: 'projeto-pfat',
    category: 'Engenharia Analítica & ETL · Dataprev',
    title: 'Pipeline ETL — PFAT Bimestral',
    cardSummary:
      'Pipeline configurável em Python para cruzamento automatizado de pesquisas bimestrais e base cadastral, com upsert idempotente em MariaDB para alimentar o Power BI.',
    tags: ['Python', 'Pandas', 'SQLAlchemy', 'MariaDB / SQL', 'Pytest (TDD)'],
    diagramType: 'etl-pipeline',
    repoUrl: 'https://github.com/JoaquimMateus/Pfat_Bimestral',
    repoLabel: 'Ver repositório no GitHub',
    problemBullets: [
      'Cruzamento manual recorrente entre planilhas bimestrais de resultados e base cadastral operacional usando chave de e-mail.',
      'Risco de duplicação de registros ao reprocessar lotes corrigidos ou sobrescrever histórico de ciclos bimestrais anteriores.',
      'Necessidade de garantir a entrega da base consolidada para o Power BI mesmo se o banco de dados estiver temporariamente indisponível.',
    ],
    impactBullets: [
      'Automação ponta a ponta configurável via YAML e variáveis de ambiente, com logging estruturado de tempo e volume processado.',
      'Persistência histórica idempotente em MariaDB preservando cada ciclo bimestral pela chave composta (email, criacao_em).',
      'Resiliência operacional: geração garantida do Excel consolidado e cópia histórica com timestamp mesmo em falha de conexão.',
      'Qualidade validada por suíte de 7 testes automatizados em Pytest (TDD) com SQLite em memória.',
    ],
    modelingTitle: 'Persistência Histórica Idempotente (MariaDB)',
    modelingSummary:
      'A tabela contatos_pfat utiliza chave única composta (email, criacao_em) para distinguir atualizações do mesmo lote de novas respostas em ciclos bimestrais futuros.',
    modelingHighlights: [
      'Left Join em Pandas preservando 100% dos resultados de pesquisa.',
      'Conversão explícita de datas com coerção segura (errors="coerce") e NaN → NULL.',
      'Upsert parametrizado via SQLAlchemy (ON DUPLICATE KEY UPDATE / ON CONFLICT).',
    ],
    codeBlocks: [
      {
        label: 'Python · Transformação & Tipagem (main_dado.py)',
        language: 'python',
        provenanceLabel: 'Trecho higienizado do repositório Pfat_Bimestral',
        code: `def transformar_dados(
    df_resultados: pd.DataFrame,
    df_identificacao: pd.DataFrame,
    mapeamento: list[dict]
) -> tuple[pd.DataFrame, pd.DataFrame]:
    # Cruzamento à esquerda preservando todos os resultados da pesquisa
    df_consolidado = pd.merge(df_resultados, df_identificacao, on="E mail", how="left")

    colunas_excel = [item["origem"] for item in mapeamento if item["origem"] in df_consolidado.columns]
    df_excel = df_consolidado[colunas_excel].copy()

    dados_db = {}
    for item in mapeamento:
        origem, destino = item["origem"], item["destino_db"]
        if origem in df_consolidado.columns:
            serie = df_consolidado[origem].copy()
            if item.get("tipo") == "datetime":
                serie = pd.to_datetime(serie, errors="coerce")
            dados_db[destino] = serie
        else:
            dados_db[destino] = None

    df_db = pd.DataFrame(dados_db).replace({np.nan: None})
    return df_excel, df_db`,
      },
      {
        label: 'SQL · DDL & Upsert Idempotente (setup_db.sql)',
        language: 'sql',
        provenanceLabel: 'Trecho higienizado do repositório Pfat_Bimestral',
        code: `CREATE TABLE IF NOT EXISTS contatos_pfat (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    valor_string VARCHAR(255),
    criacao_em DATETIME NOT NULL,
    obtido_em DATETIME,
    grupo VARCHAR(100),
    identificacao_operacional VARCHAR(255),
    UNIQUE KEY uk_email_criacao (email, criacao_em)
);

-- Inserção idempotente preservando ciclos bimestrais anteriores
INSERT INTO contatos_pfat (email, valor_string, criacao_em, obtido_em, grupo, identificacao_operacional)
VALUES (:email, :valor_string, :criacao_em, :obtido_em, :grupo, :identificacao_operacional)
ON DUPLICATE KEY UPDATE
    valor_string = VALUES(valor_string),
    obtido_em = VALUES(obtido_em),
    grupo = VALUES(grupo);`,
      },
    ],
    screenshots: [],
  },
  {
    id: 'projeto-alugapp',
    category: 'Modelagem Relacional & SQL em Produção',
    title: 'Arquitetura de Dados — AlugApp',
    cardSummary:
      'Modelagem E-R em PostgreSQL (+3.500 linhas de SQL em 6 migrations), conciliação financeira exata em centavos, trilha de auditoria imutável e métricas analíticas.',
    tags: ['PostgreSQL', 'Modelagem E-R', 'SQL Avançado', 'Governança & Auditoria', 'Supabase'],
    diagramType: 'er-relational',
    repoUrl: 'https://github.com/AlugApp/AlugApp',
    repoLabel: 'Ver repositório no GitHub',
    problemBullets: [
      'Necessidade de garantir Fonte Única de Verdade no banco para cálculos de diárias/pacotes (7d e 30d), disponibilidade e conciliação financeira.',
      'Risco de condições de corrida (reservas simultâneas no mesmo item) e erros de ponto flutuante em relatórios de receita e tarifas.',
      'Exigência de trilha de auditoria imutável e controle de acesso em nível de linha (RLS) para proteção de dados sensíveis.',
    ],
    impactBullets: [
      '6 migrations principais somando 3.529 linhas de SQL em produção, com integridade referencial, triggers e locks transacionais (pg_advisory_xact_lock).',
      'Conciliação financeira determinística em centavos inteiros separando receita líquida, taxa de intermediação e tarifa do meio de pagamento.',
      'Trilha de auditoria imutável (admin_audit_logs) e visões analíticas seguras para acompanhamento de indicadores operacionais.',
    ],
    modelingTitle: 'Modelo Entidade-Relacionamento (DER) & Integridade no PostgreSQL',
    modelingSummary:
      'Transposição do Modelo E-R (desenhado originalmente no MySQL Workbench) para tabelas relacionais normalizadas com proteção de colunas sensíveis, máquina de estados validada no servidor e schema privado isolado para credenciais.',
    diagramPdf: {
      url: '/diagrams/DiagramaERR_Alugapp.pdf',
      label: 'Abrir Diagrama EER Completo (MySQL Workbench · PDF)',
    },
    modelingHighlights: [
      'fluxo_aluguel_blindagem — Crítica (Core do Negócio): integridade de datas, recálculo obrigatório de preços no servidor, máquina de estados por papel, bloqueio de reservas simultâneas (advisory lock) e proteção contra exclusão de itens em uso.',
      'mercadopago_pagamentos — Crítica (Fundação Financeira Zero Trust): bloqueia escrita financeira pelo cliente, cria fila durável de webhooks (Zona 1), idempotência (Zona 2), confirmação oficial no servidor, expiração automática e alertas operacionais.',
      'split_pagamentos_mp_v1 — Muito Alta (Monetização Marketplace & Cofre OAuth): schema privado com tokens OAuth cifrados via Vault, tabela dinâmica de tarifas, repasse direto ao locador e reconciliação exata das taxas reais.',
      'admin_blindagem — Alta (Segurança de Privilégios & Governança): bloqueia escalonamento de privilégio em users, protege ações destrutivas via RPCs is_admin() e mantém trilha imutável de auditoria (admin_audit_logs).',
      'chat_mensagens_blindagem — Média-Alta (Integridade de Prova & Comunicação): protege o registro das negociações com imutabilidade (REVOKE UPDATE), carimbo temporal oficial do servidor e censura server-side.',
      'notificacoes_plataforma — Média (UX & Acompanhamento Assíncrono): persiste avisos de solicitações, pagamentos e estornos com proteção de colunas para acompanhamento offline.',
    ],
    codeBlocks: [
      {
        label: 'SQL · Conciliação Financeira em Centavos & Auditoria',
        language: 'sql',
        provenanceLabel: 'Trecho representativo da arquitetura SQL',
        code: `-- Registro analítico de conciliação em centavos inteiros (zero erro de ponto flutuante)
SELECT
    t.id_transacao,
    s.id_solicitacao,
    t.valor_pago_centavos,
    t.taxa_alugapp_real_centavos,
    t.taxa_gateway_real_centavos,
    (t.valor_pago_centavos - t.taxa_alugapp_real_centavos - t.taxa_gateway_real_centavos)
        AS valor_liquido_recebedor_centavos,
    t.criado_em AT TIME ZONE 'America/Sao_Paulo' AS data_brasilia
FROM public.transacao_aluguel t
INNER JOIN public.solicitacao_aluguel s
    ON s.idsolicitacao = t.idsolicitacao
WHERE t.status_pagamento = 'aprovado';`,
      },
      {
        label: 'SQL · Lock Transacional contra Concorrência de Reservas',
        language: 'sql',
        provenanceLabel: 'Trecho representativo da arquitetura SQL',
        code: `-- Garante exclusão mútua por item durante validação de janela de datas
PERFORM pg_advisory_xact_lock(hashtext('item_reserva_' || NEW.iditem::text));

IF EXISTS (
    SELECT 1
    FROM public.solicitacao_aluguel s
    WHERE s.iditem = NEW.iditem
      AND s.idsolicitacao <> NEW.idsolicitacao
      AND s.status IN ('aprovado', 'aguardando_pagamento', 'em_andamento')
      AND daterange(s.data_inicio, s.data_fim, '[]') && daterange(NEW.data_inicio, NEW.data_fim, '[]')
) THEN
    RAISE EXCEPTION 'Conflito de disponibilidade detectado para o período selecionado';
END IF;`,
      },
    ],
    screenshots: [],
  },
];

export const TECH_STRIP = [
  'Power BI',
  'DAX & Power Query',
  'Microsoft Fabric',
  'Python (Pandas)',
  'PostgreSQL',
  'MariaDB / SQL',
  'Star Schema',
  'Azure (DP-900)',
  'Git',
] as const;

export const SKILL_PILLARS = [
  {
    title: 'Business Intelligence & Visualização',
    items: [
      'Microsoft Power BI & Microsoft Fabric',
      'DAX Avançado & Power Query (Linguagem M)',
      'Excel Avançado & Auditoria de Fórmulas',
      'Storytelling Executivo & Governança de KPIs',
    ],
  },
  {
    title: 'Modelagem & Governança de Dados',
    items: [
      'Modelagem Dimensional (Star Schema, Fatos & Dimensões)',
      'Modelagem Relacional (DER, 3FN, Constraints & Triggers)',
      'Data Warehouse, Lakehouse & Qualidade de Dados',
      'Tratamento de Schema Drift & Anonimização (Compliance)',
    ],
  },
  {
    title: 'SQL & Bancos de Dados',
    items: [
      'PostgreSQL & Supabase (RLS, Functions, Auditoria)',
      'MariaDB / MySQL & Microsoft SQL Server',
      'CTEs, Joins, Window Functions & Upserts Idempotentes',
      'Integridade Referencial & Locks Transacionais',
    ],
  },
  {
    title: 'Python, ETL & Cloud Data',
    items: [
      'Python (Pandas, NumPy, SQLAlchemy, OpenPyXL, PyYAML)',
      'Integração com APIs REST (TOTVS CRM, ServiceNow)',
      'Testes Automatizados de Pipeline (Pytest / TDD)',
      'Microsoft Azure Data Fundamentals (DP-900) & AWS',
    ],
  },
] as const;

export const EXPERIENCES = [
  {
    role: 'Estagiário de TI (BI & Automação de Dados)',
    organization: 'Dataprev',
    period: '09/2025 – Atual',
    highlights: [
      'Sustentação e evolução de 3 dashboards executivos em Power BI (faturamento, satisfação anual e atendimento) via Microsoft Fabric para diretorias e presidência.',
      'Desenvolvimento de scripts de automação em Python para geração de relatórios corporativos, higienização de dados e integrações via APIs (TOTVS CRM e ServiceNow Pronto).',
      'Apoio na sustentação de ambientes Linux e fluxos operacionais no ServiceNow.',
    ],
  },
  {
    role: 'Estagiário de Análise de Dados',
    organization: 'Ministério da Gestão e Inovação em Serviços Públicos (MGI)',
    period: '07/2025 – 09/2025',
    highlights: [
      'Desenvolvimento de painel analítico estruturado a partir do Painel Estatístico de Pessoal.',
      'Análise exploratória de dados (EDA), mapeamento e identificação de cargos públicos ociosos e extintos para suporte à tomada de decisão estratégica.',
    ],
  },
  {
    role: 'Professor Voluntário de Informática',
    organization: 'CEUB — Projeto de Inclusão Digital',
    period: '08/2024 – Atual',
    highlights: [
      'Facilitação prática de conceitos de informática para jovens aprendizes, exercitando comunicação clara e tradução de termos técnicos para públicos não técnicos.',
    ],
  },
] as const;

export const EDUCATION_AND_CERTS = [
  {
    title: 'Bacharelado em Ciência da Computação',
    institution: 'CEUB — Centro Universitário de Brasília',
    detail: 'Previsão de formatura: 07/2027',
    badge: 'Graduação',
  },
  {
    title: 'Microsoft Certified: Azure Data Fundamentals (DP-900)',
    institution: 'Microsoft',
    detail: 'Conceitos de dados relacionais, não relacionais, analytics e workloads em nuvem.',
    badge: 'Certificação Oficial',
  },
  {
    title: 'AWS Cloud Foundations',
    institution: 'AWS Academy',
    detail: 'Fundamentos de arquitetura em nuvem, armazenamento e segurança.',
    badge: 'Cloud',
  },
  {
    title: 'Inglês Intermediário (A2/B1)',
    institution: 'Leitura Técnica & Bases Bilíngues',
    detail: 'Interpretação de documentação técnica e tratamento de bases multilíngues (PT/EN).',
    badge: 'Idioma',
  },
] as const;
