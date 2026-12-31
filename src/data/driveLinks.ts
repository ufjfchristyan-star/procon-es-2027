export const DRIVE_LINKS = {
  root: {
    name: 'PROCON-ES 2027 - Agente (Direito)',
    url: 'https://drive.google.com/drive/folders/1B1blh8UCqXv8WeaD5LiU3scPmHZmJOJH',
  },
  guiaDoc: {
    name: '00 LEIA PRIMEIRO — Guia dos cadernos NotebookLM e Projects',
    url: 'https://docs.google.com/document/d/1-E8idVVMo7pRLzHB3HovbrFzib-f2XAjvS_R2QlyEw0/edit',
  },
  playbookDoc: {
    name: 'Playbook Mestre — Google AI Pro + Claude Pro',
    url: 'https://docs.google.com/document/d/1ln4meSm0BMm80FPciGf4rtOdvaBIiSKpjvJtWsDi6s4/edit',
  },
  folders: {
    edital: {
      name: '00_Edital_e_Planejamento',
      url: 'https://drive.google.com/drive/folders/1jpB5cDr80B5laonCGYSj4cw6Vl7dJI0A',
    },
    provas: {
      name: '01_Provas_Anteriores_Avalia',
      url: 'https://drive.google.com/drive/folders/1Jxwi1HfWANUlPpCY2J4NNkXoSbgK_w9e',
    },
    disciplinas: {
      name: '02_Disciplinas',
      url: 'https://drive.google.com/drive/folders/1YtCvhXEIkChnG_bpgC0mY-xP7WBK6ogl',
    },
    erros: {
      name: '03_Caderno_de_Erros_e_Resumos',
      url: 'https://drive.google.com/drive/folders/1q8r5EuDA54w65kM0d9enFrIUlPehKWuH',
    },
    discursivas: {
      name: '04_Discursivas_Estudos_de_Caso',
      url: 'https://drive.google.com/drive/folders/12si70gglYitbkD1QvHKEuQUnSRREK7_X',
    },
    audios: {
      name: '05_Audios_de_Revisao_Notebook',
      url: 'https://drive.google.com/drive/folders/1uGlvl8PtSXdiNIYC18N00qHtxHfN_c1H',
    },
  },
  disciplinas: {
    consumidor: {
      name: '01_Direito_do_Consumidor',
      url: 'https://drive.google.com/drive/folders/1RqL5e4Q-8wHxcP0Y-4aRIJkc8r86O_xm',
    },
    publico: {
      name: '02_Direito_Publico',
      url: 'https://drive.google.com/drive/folders/1DK1r3W2g-bqs-j6YJdyhglSQoidZWA-_',
    },
    privado: {
      name: '03_Direito_Privado',
      url: 'https://drive.google.com/drive/folders/1Q7xrcFp6EpPvl1-mLy2vY01gpG-RXct5',
    },
    portugues: {
      name: '04_Lingua_Portuguesa',
      url: 'https://drive.google.com/drive/folders/1JTp9yl12k9t1ToASbAS7pVNFtDZEs0cX',
    },
    etica: {
      name: '05_Etica_Improbidade_Anticorrupcao',
      url: 'https://drive.google.com/drive/folders/1uYqSPsvWZjwzIcFRwZDZMcCDO0i6CSdm',
    },
    rlm: {
      name: '06_Raciocinio_Logico',
      url: 'https://drive.google.com/drive/folders/1cgRjR88W6EGKKa2ww7a0OW6A7_7xoyzM',
    },
    informatica: {
      name: '07_Nocoes_de_Informatica',
      url: 'https://drive.google.com/drive/folders/1fxnDarv5r3rxvTNDsIZJA-V4yzUUY_Lz',
    },
  },
} as const;

export const EXAM_INFO = {
  title: 'PROCON-ES 2027',
  subtitle: 'Agente em Defesa do Consumidor — Direito',
  codigoCargo: '404',
  edital: 'Edital nº 001/2026',
  editalAssinatura: '2026-12-29',
  editalPublicacao: '2026-12-30',
  banca: 'Instituto Avalia',
  bancaUrl: 'https://www.avalia.org.br',
  startDate: '2027-01-04',
  examDate: '2027-03-14',
  examShift: 'Tarde',
  examDurationHours: 5,
  isencaoStart: '2027-01-18',
  isencaoEnd: '2027-01-20',
  isencaoHoraFim: '19h00',
  isencaoDocsEnd: '2027-01-21',
  inscricaoStart: '2027-01-18',
  inscricaoEnd: '2027-02-18',
  pagamentoEnd: '2027-02-19',
  cartaoInfoDate: '2027-03-08',
  taxa: 'R$ 100,00',
  vagas: '14 imediatas + 140 CR',
  salario: 'R$ 8.151,60',
  totalPoints: 140,
  writtenPoints: 130,
  objPoints: 70,
  objMinPoints: 35,
  discPoints: 60,
  discMinPoints: 30,
  titulosPoints: 10,
  discCases: 3,
  discLinesMin: 15,
  discLinesMax: 20,
  discursivaCutoffs: {
    ampla: 462,
    pcd: 84,
    negros: 168,
    indigenas: 42,
    hipo: 84,
  },
  weeklyTargetMin: 25 * 60, // 1500 min = 25h
};

export interface DriveInventoryGroup {
  id: string;
  title: string;
  url: string;
  summary: string;
  items: string[];
}

export const DRIVE_INVENTORY: DriveInventoryGroup[] = [
  {
    id: 'edital',
    title: '00_Edital_e_Planejamento',
    url: DRIVE_LINKS.folders.edital.url,
    summary: '5 PDFs oficiais do Edital nº 001/2026 (PROCON-ES / Instituto Avalia)',
    items: [
      'Edital_001_2026_PROCON_ES.pdf (completo)',
      'Anexo_I_Quadro_de_Vagas_e_Remuneracao.pdf',
      'Anexo_II_Conteudo_Programatico.pdf (itens Cargo 404)',
      'Anexo_III_Cronograma_Previsto.pdf',
      'Anexo_IV_Atribuicoes_do_Cargo.pdf',
    ],
  },
  {
    id: 'provas',
    title: '01_Provas_Anteriores_Avalia',
    url: DRIVE_LINKS.folders.provas.url,
    summary: '7 provas reais + gabaritos definitivos e 4 espelhos discursivos',
    items: [
      'IMASUL 2024 — Analista Ambiental (Direito, Cargo 405) + Gabarito Definitivo',
      'IBGE 2026 NS — 6 provas (incl. 406 Contábeis, 410 Economia, 423 TI) + Gabaritos_Oficiais_Definitivos_Avalia_2026_6_Provas_NS.md (Q52/Q53 anuladas)',
      'Avalia_2026_IBGE_201_Agente_Qualidade_NIVEL_MEDIO_Tipo1.pdf',
      '4 espelhos oficiais de correção discursiva (Instituto Avalia)',
    ],
  },
  {
    id: 'consumidor',
    title: '02_Disciplinas / 01_Direito_do_Consumidor',
    url: DRIVE_LINKS.disciplinas.consumidor.url,
    summary: 'Limpa (duplicatas de Dec. 2.181 e Lei 8.137 removidas)',
    items: [
      'CDC consolidado (c/ MP 1.393/2026), Lei 14.181/2021, Dec. 11.150/2022',
      'Dec. 7.962/2013, Lei 12.414/2011, Lei 8.137/1990 (art. 7º), ACP 7.347/1985',
      'LC ES 373/2006 (PROCON-ES), IS 001/2021 (Dosimetria) e IS 020/2008 (Autos)',
    ],
  },
  {
    id: 'publico',
    title: '02_Disciplinas / 02_Direito_Publico',
    url: DRIVE_LINKS.disciplinas.publico.url,
    summary: 'Limpa + Decreto 2.181 auditado + Caderno de Doutrina Essencial',
    items: [
      'Decreto_2181_1997_SNDC_AUDITADA_2026-12-31.md',
      'Caderno_Doutrina_Essencial_Direito_Publico_Cargo_404.md',
      'CF/88, Lei 14.133/2021, Lei 13.460/2017, Lei 8.987/1995, Lei 12.529/2011 (sem duplicata), Leis 9.868 e 9.882/1999',
    ],
  },
  {
    id: 'privado',
    title: '02_Disciplinas / 03_Direito_Privado',
    url: DRIVE_LINKS.disciplinas.privado.url,
    summary: 'Leis civis/empresariais + Caderno de Doutrina Essencial',
    items: [
      'Caderno_Doutrina_Essencial_Direito_Privado_Cargo_404.md',
      'LINDB, Código Civil (c/ Lei 14.905/2024), S.A. 6.404, Falência 11.101',
      'Títulos de crédito (Cheque, Duplicatas, LUG), Alienação Fiduciária (DL 911 / Lei 9.514), Leasing',
    ],
  },
  {
    id: 'portugues',
    title: '02_Disciplinas / 04_Lingua_Portuguesa',
    url: DRIVE_LINKS.disciplinas.portugues.url,
    summary: '6 arquivos completos (base reforçada + Acordo Ortográfico vigente)',
    items: [
      'Apostila_PT_01, Apostila_PT_02 e Apostila_PT_03 (Itens 1–10 Anexo II + 15 pts Discursiva, c/ questões reais Avalia comentadas)',
      'Decreto_6583_2008_Acordo_Ortografico_Vigente.md (105 KB, sem trechos riscados)',
      'Manual_Redacao_Presidencia_3ed_2018_INTEGRAL.pdf',
      'Guia_Redacao_Oficial_CORRIGIDO.md',
    ],
  },
  {
    id: 'etica',
    title: '02_Disciplinas / 05_Etica_Improbidade_Anticorrupcao',
    url: DRIVE_LINKS.disciplinas.etica.url,
    summary: 'Legislação federal e estadual ES + quadro-síntese',
    items: [
      'Decreto_ES_3956R_2016_Regulamenta_Lei_Anticorrupcao_no_ES.pdf (CGE-ES)',
      'Quadro_Sintese_Codigo_Etica_ES_1595R_e_Anticorrupcao_ES_3956R.md',
      'Dec. ES 1.595-R/2005, Improbidade 8.429 (alt. 14.230), CP 312–337-A, Lei 12.846, Dec. 11.129, Abuso 13.869',
    ],
  },
  {
    id: 'rlm',
    title: '02_Disciplinas / 06_Raciocinio_Logico',
    url: DRIVE_LINKS.disciplinas.rlm.url,
    summary: 'Apostila completa orientada ao estilo Instituto Avalia',
    items: [
      'Apostila_RLM_Completa_Tabelas_Equivalencias_Negacoes_Contagem_Avalia.md',
    ],
  },
  {
    id: 'informatica',
    title: '02_Disciplinas / 07_Nocoes_de_Informatica',
    url: DRIVE_LINKS.disciplinas.informatica.url,
    summary: 'Apostila completa com foco em Windows, Office 365, segurança e LGPD',
    items: [
      'Apostila_Informatica_Completa_Windows_Office365_Seguranca_LGPD_Avalia.md',
    ],
  },
];
