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
