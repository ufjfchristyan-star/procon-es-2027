import { AiToolId, StudyBlock, SubjectId } from '../types';
import { addDays, diffDays } from '../utils/dates';
import { EXAM_INFO } from './driveLinks';

export function phaseOfWeek(week: number): 1 | 2 | 3 {
  return week <= 4 ? 1 : week <= 8 ? 2 : 3;
}

/** Semana (1..10) a que uma data pertence no ciclo de 70 dias. */
export function weekOfDate(date: string): number {
  return Math.min(10, Math.max(1, Math.floor(diffDays(EXAM_INFO.startDate, date) / 7) + 1));
}

interface SlotTemplate {
  subjectId: SubjectId;
  focusTitle: string;
  topicHint: string;
  topicIds: string[];
  aiTool: AiToolId;
  secondaryTool?: AiToolId;
  kind: StudyBlock['kind'];
  caseCount?: 1 | 2 | 3;
  isRewrite?: boolean;
}

function getMethodSteps(
  slot: 'manha' | 'noite' | 'fds',
  kind: StudyBlock['kind'],
  subjectId: SubjectId,
  date: string,
): string[] {
  if (kind === 'descanso') {
    if (date === '2027-03-12') {
      return [
        '10 min: Separar documento oficial original com foto (ou gov.br em tempo real) e Cartão de Informação impresso.',
        '5 min: Conferir 2 canetas esferográficas transparentes azul ou preta, água/lanche sem rótulo e horário de saída.',
        'Resto da noite: Desligar celular cedo e dormir bem para render nas 5h de prova.',
      ];
    }
    if (date === '2027-03-13') {
      return [
        'Revisão leve opcional de flashcards ou mnemônicos favoritos (máximo 40 min).',
        'Parar às 09h30: praia, hidratação, alimentação leve e descanso total.',
      ];
    }
    return [
      'Manhã tranquila e sem matéria nova — confie nas 10 semanas cumpridas.',
      'Chegar 60 min antes do fechamento dos portões (Vitória-ES, tarde).',
      'Gestão das 5h: ~165 min objetiva + 15 min cartão + 105 min nos 3 casos à mão + 15 min margem.',
    ];
  }

  if (slot === 'manha') {
    if (kind === 'teoria_ativa') {
      return [
        '10 min: Revise flashcards dos tópicos anteriores ou erros pendentes.',
        '55 min: Lei seca oficial no Gemini Notebook — destaque prazos, verbos e exceções.',
        '45 min: Questões reais ou simuladas (A–E) sobre o tópico do dia.',
        '35 min: Corrija com citação literal da fonte e atualize o Caderno de Erros.',
        '20 min: Gere flashcards difíceis (e Audio Overview se for ouvir no trajeto).',
      ];
    }
    if (kind === 'revisao') {
      return [
        '20 min: Revise o Caderno de Erros e os flashcards marcados como "errei".',
        '60 min: Leitura ativa da lei seca prioritária (prazos, exceções e alterações).',
        '60 min: Bateria de questões sem consulta.',
        '25 min: Correção conferindo artigo/inciso exato na fonte.',
      ];
    }
    if (kind === 'questoes') {
      return [
        '10 min: Aquecimento rápido com flashcards da disciplina.',
        '90 min: Bateria pesada de 40 questões sem consultar a lei antes de marcar.',
        '45 min: Correção artigo por artigo no Gemini Notebook / Claude Learning.',
        '20 min: Registrar falhas no Caderno de Erros e criar flashcards.',
      ];
    }
    if (kind === 'discursiva') {
      return [
        '10 min: Ler enunciados e montar esqueleto rápido dos 2 casos (tese → lei → solução).',
        '70 min: Escrever 2 estudos de caso à mão (35 min cada, 15–20 linhas, caneta azul/preta).',
        '50 min: Correção rigorosa 10/5/5 no Claude Corretor (conferir artigos e português).',
        '35 min: Reescrita cirúrgica dos pontos perdidos e registro de falhas.',
      ];
    }
  }

  if (slot === 'noite') {
    if (kind === 'teoria_ativa') {
      return [
        '5 min: Aquecimento rápido com flashcards pendentes.',
        '30 min: Lei seca oficial ou conceito guiado (sem prolixidade).',
        '25 min: Questões de fixação sem consulta.',
        '15 min: Correção na fonte e registro rápido no Caderno de Erros.',
      ];
    }
    if (kind === 'questoes') {
      return [
        '10 min: Aquecimento rápido com 5 flashcards da semana.',
        '45 min: Bateria focada de questões sem consultar a lei.',
        '20 min: Correção com fonte exata e registro no Caderno de Erros.',
      ];
    }
    if (kind === 'revisao') {
      return [
        '20 min: Flashcards marcados como "errei" no Gemini Notebook.',
        '35 min: Revisão dirigida dos pontos quentes e Caderno de Erros.',
        '20 min: Mini-quiz sem consulta para validar fixação real.',
      ];
    }
    if (kind === 'discursiva') {
      return [
        '10 min: Gerar/ler o estudo de caso e estruturar os tópicos obrigatórios.',
        '35 min: Escrever 1 estudo de caso à mão (15–20 linhas, caneta azul/preta).',
        '30 min: Correção 10/5/5 no Claude Corretor + registrar erros de lei e português.',
      ];
    }
  }

  // fds (150 min)
  if (kind === 'revisao') {
    return [
      '20 min: Revisar erros acumulados da semana.',
      '60 min: Lei seca quente e comparativos essenciais.',
      '45 min: Bateria mista de questões sem consulta.',
      '25 min: Correção por artigo + ajuste semanal no Claude Estrategista.',
    ];
  }
  if (kind === 'questoes') {
    return [
      '10 min: Preparar provas reais (Avalia/AOCP) e folha de rascunho.',
      '80 min: Resolver 35 questões sem consulta e sem pausar.',
      '40 min: Correção detalhada com fonte literal.',
      '20 min: Atualizar Caderno de Erros e métricas.',
    ];
  }
  if (kind === 'discursiva') {
    return [
      '10 min: Ler enunciados e planejar estrutura dos 2 casos.',
      '70 min: Escrever 2 estudos de caso à mão (35 min cada, 15–20 linhas).',
      '45 min: Correção 10/5/5 no Claude Corretor.',
      '25 min: Reescrever trechos com perda de nota.',
    ];
  }
  if (kind === 'simulado' && subjectId === 'discursiva') {
    return [
      '5 min: Separar folha pautada, caneta transparente azul/preta e modo avião.',
      '105 min: Escrever 3 estudos de caso à mão (35 min cada, 15–20 linhas).',
      '40 min: Correção 10/5/5 no Claude Corretor (checagem de nota ≥ 30/60 e item 14.7).',
    ];
  }
  // simulado objetivo
  return [
    '5 min: Preparo (água, modo avião, cartão-resposta — simule prova real!).',
    '125 min: Prova objetiva sem consulta e preenchimento do cartão.',
    '20 min: Conferência rápida (meta: ≥35/70 e não zerar Port./Cons.; erros detalhados vão p/ segunda).',
  ];
}

// Morning Slots (Mon–Fri 05:15–08:00 = 165 min)
const MORNING_PLAN: Record<number, SlotTemplate[]> = {
  1: [
    { subjectId: 'consumidor', focusTitle: 'CDC: Relação de Consumo e Princípios', topicHint: 'c1 + c2: Arts. 1º–5º, vulnerabilidade e boa-fé', topicIds: ['c1', 'c2'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Direitos Fundamentais e Proteção ao Consumidor', topicHint: 'p1: CF arts. 5º–17; art. 5º XXXII; ADCT 48', topicIds: ['p1'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Direitos Básicos e Inversão do Ônus', topicHint: 'c3: CDC art. 6º + equiparados (17 e 29)', topicIds: ['c3'], aiTool: 'gemini-notebook', secondaryTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Interpretação e Tipologia Textual (Avalia)', topicHint: 'lp1 + lp2: inferência, gêneros e coesão', topicIds: ['lp1', 'lp2'], aiTool: 'claude-learning', secondaryTool: 'gemini-research', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'LINDB, Pessoas e Bens', topicHint: 'pr1 (incl. arts. 20–30) + pr13 (CC 1º–103)', topicIds: ['pr1', 'pr13'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  2: [
    { subjectId: 'consumidor', focusTitle: 'Fato do Produto e do Serviço', topicHint: 'c4: CDC arts. 12–17 + excludentes', topicIds: ['c4'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Estado, Administração, Organização e Princípios', topicHint: 'p15 + p4 (+ apoio p3): direta/indireta, autarquias e princípios', topicIds: ['p15', 'p4', 'p3'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Vício, Garantia, Decadência, Prescrição e Desconsideração', topicHint: 'c5 + c6: CDC arts. 18–28', topicIds: ['c5', 'c6'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Classes de Palavras, Verbos e Colocação Pronominal', topicHint: 'lp4: Anexo II itens 5 e 8', topicIds: ['lp4'], aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Negócio Jurídico, Prescrição e Decadência', topicHint: 'pr2: CC arts. 104–211', topicIds: ['pr2'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
  ],
  3: [
    { subjectId: 'publico', focusTitle: 'Competências Constitucionais e Poderes', topicHint: 'p2 (CF 18–33) + p12 (CF 44–126)', topicIds: ['p2', 'p12'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Poderes Administrativos (Poder de Polícia)', topicHint: 'p5: hierárquico, disciplinar, regulamentar e polícia fiscalizatória', topicIds: ['p5'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Oferta, Publicidade Enganosa e Abusiva', topicHint: 'c7: CDC arts. 30–38 + ônus da prova', topicIds: ['c7'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Sintaxe e Orações (Coord. / Subord.)', topicHint: 'lp5: período simples/composto, função do "que" e "se"', topicIds: ['lp5'], aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Obrigações, Mora, Juros e Correção Monetária', topicHint: 'pr3: CC arts. 233–420 + Lei 14.905/2024', topicIds: ['pr3'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  4: [
    { subjectId: 'consumidor', focusTitle: 'Práticas Abusivas, Cobrança, Cadastros e Cadastro Positivo', topicHint: 'c8 (CDC 39–44) + c18 (Lei 12.414/2011)', topicIds: ['c8', 'c18'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Atos: Elementos, Atributos, Anulação, Revogação e Convalidação', topicHint: 'p6 (+ apoio p8 Lei 9.784/1999)', topicIds: ['p6', 'p8'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Contratos, Cláusulas Abusivas, Arrependimento e Comércio Eletrônico', topicHint: 'c9 (CDC 46–54) + c11 (Decreto 7.962/2013)', topicIds: ['c9', 'c11'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Concordância Verbal/Nominal e Regência', topicHint: 'lp6 + lp7 (parte 1): casos clássicos de prova', topicIds: ['lp6', 'lp7'], aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Contratos: Teoria Geral e Espécies do Edital', topicHint: 'pr4 + pr5: compra/venda, serviços, empréstimo, seguro, adesão', topicIds: ['pr4', 'pr5'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  5: [
    { subjectId: 'consumidor', focusTitle: 'Superendividamento (Lei 14.181/2021)', topicHint: 'c10: CDC 54-A–54-G, 104-A–104-C e Dec. 11.150/2022', topicIds: ['c10'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-research', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Ordem Econômica, Direito Econômico, CADE e SNDC', topicHint: 'p10 (CF 170–181) + p11 (Lei 12.529/2011)', topicIds: ['p10', 'p11'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Licitações e Contratos Administrativos', topicHint: 'p16: Lei 14.133/2021 — planejamento, direta, gestão e fiscalização', topicIds: ['p16'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Crase e Pontuação', topicHint: 'lp7 (crase) + lp8 (vírgula, ponto e vírgula, dois-pontos)', topicIds: ['lp7', 'lp8'], aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Responsabilidade Civil (110m) + Posse e Direitos Reais (55m)', topicHint: 'pr6 (dano material, moral e estético) + pr10 (CC 1.196–1.227)', topicIds: ['pr6', 'pr10'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  6: [
    { subjectId: 'consumidor', focusTitle: 'Sanções Adm. e Processo Sancionador Completo', topicHint: 'c12 (CDC 55–60, MP 1.393) + c19 + p18 (Dec. 2.181/97)', topicIds: ['c12', 'c19', 'p18'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Serviços Públicos, Regulação, Usuários e Resp. do Estado', topicHint: 'p7 (Lei 8.987) + p17 (Lei 13.460) + p9 (CF 37 §6º)', topicIds: ['p7', 'p17', 'p9'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'SNDC, PROCON-ES, LC 373/2006 e Normas Internas', topicHint: 'c14 + c15 (+ IS 001/2021 c/ IS 137/2026, IS 020/2008 c/ IS 074/2009 e NP 009/2026)', topicIds: ['c14', 'c15'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Redação Oficial (Manual 3ª ed.) e Reescrita', topicHint: 'lp10 + lp9: princípios, ofício, pronomes de tratamento e sentido', topicIds: ['lp10', 'lp9'], aiTool: 'gemini-notebook', secondaryTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Empresário, Estabelecimento Virtual e Sociedades', topicHint: 'pr7 + pr8: LTDA, S/A (6.404), art. 50 CC vs 28 CDC', topicIds: ['pr7', 'pr8'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
  ],
  7: [
    { subjectId: 'consumidor', focusTitle: 'Conciliação, Tutela Coletiva e Crimes de Consumo', topicHint: 'c16 + c13 (CDC 81–104) + c17 (CDC 61–80 e Lei 8.137 art. 7º)', topicIds: ['c16', 'c13', 'c17'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Bateria com Cota: Licitações, Controle, Funções e Regulação', topicHint: 'p12–p18: 40 questões sem consulta + correção literal', topicIds: ['p12', 'p13', 'p14', 'p15', 'p16', 'p17', 'p18'], aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'consumidor', focusTitle: 'Maratona CDC + Decretos (40 questões)', topicHint: 'c1–c19: fato, vício, práticas, sanções e proc. sancionador', topicIds: ['c4', 'c5', 'c8', 'c12', 'c19'], aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'portugues', focusTitle: 'Bateria Completa de Provas Instituto Avalia / AOCP', topicHint: 'lp1–lp11: 40 questões cronometradas + revisão', topicIds: ['lp1', 'lp6', 'lp7', 'lp8', 'lp9', 'lp10', 'lp11'], aiTool: 'claude-learning', kind: 'questoes' },
    { subjectId: 'privado', focusTitle: 'Títulos de Crédito + Contratos Mercantis e Bancários', topicHint: 'pr11 (cheque/promissória/duplicata) + pr12 (alienação/leasing/cartão)', topicIds: ['pr11', 'pr12'], aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
  ],
  8: [
    { subjectId: 'consumidor', focusTitle: 'Lei Seca CDC 1º–60 (incl. 54-A–54-G e art. 57 §2º)', topicHint: 'c1–c12: leitura ativa + bateria de 20q + flashcards difíceis', topicIds: ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11', 'c12'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'publico', focusTitle: 'Revisão Dir. Público — Poder de Polícia e Atos', topicHint: 'p4, p5, p6, p9: tópicos com menor % de acerto', topicIds: ['p4', 'p5', 'p6', 'p9'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'discursiva', focusTitle: '2 Estudos de Caso: Direito Público + Direito Privado', topicHint: 'd6 + d7: escritos à mão (15–20 linhas, 10/5/5)', topicIds: ['d6', 'd7'], aiTool: 'claude-corretor', kind: 'discursiva', caseCount: 2 },
    { subjectId: 'portugues', focusTitle: 'Reforço de Erros de Português (Não Zerar!)', topicHint: 'lp6, lp7, lp8, lp9, lp10: crase, vírgula e Redação Oficial', topicIds: ['lp6', 'lp7', 'lp8', 'lp9', 'lp10'], aiTool: 'claude-learning', kind: 'revisao' },
    { subjectId: 'privado', focusTitle: 'Bateria de Privado c/ Cota: Títulos, Bancários e LINDB', topicHint: 'pr1–pr13: 40 questões sem consulta', topicIds: ['pr1', 'pr2', 'pr3', 'pr4', 'pr5', 'pr6', 'pr7', 'pr8', 'pr9', 'pr10', 'pr11', 'pr12', 'pr13'], aiTool: 'gemini-notebook', kind: 'questoes' },
  ],
  9: [
    { subjectId: 'consumidor', focusTitle: 'Lei Seca Completa — Sanções, Dec. 2.181, Crimes e LC ES', topicHint: 'c12–c19: decoreba inteligente de competências e prazos', topicIds: ['c12', 'c13', 'c14', 'c15', 'c16', 'c17', 'c18', 'c19'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'publico', focusTitle: 'Revisão Público: Competências, Controle, Licitações, Serviços e Ordem Econ.', topicHint: 'p1–p18: pontos quentes e exceções da CF/leis', topicIds: ['p1', 'p2', 'p7', 'p10', 'p11', 'p12', 'p14', 'p16', 'p17'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'consumidor', focusTitle: 'Mega-Revisão de Erros de Consumidor', topicHint: 'Quiz exclusivo do Caderno de Erros (c1–c19)', topicIds: ['c4', 'c5', 'c6', 'c8', 'c9', 'c10', 'c12', 'c19'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'portugues', focusTitle: 'Bateria Final Português + Norma Culta p/ Discursiva', topicHint: '40 questões de revisão final + correção', topicIds: ['lp1', 'lp2', 'lp4', 'lp5', 'lp6', 'lp7', 'lp8', 'lp9', 'lp10', 'lp11'], aiTool: 'claude-learning', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: '2 Estudos de Caso Cronometrados nas Áreas Mais Fracas', topicHint: 'd2–d7: escolha as 2 áreas com menor média /20', topicIds: ['d2', 'd3', 'd4', 'd5', 'd6', 'd7'], aiTool: 'claude-corretor', kind: 'discursiva', caseCount: 2 },
  ],
  10: [
    { subjectId: 'consumidor', focusTitle: 'Sprint Final: Prazos, Artigos e Pegadinhas CDC', topicHint: 'Flashcards + revisão de leis especiais (14.181, 7.962, 2.181)', topicIds: ['c3', 'c4', 'c5', 'c6', 'c10', 'c11', 'c12'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'publico', focusTitle: 'Sprint Final: Artigos-Chave de Direito Público', topicHint: 'Poder de polícia, atos, controle, licitações e ordem econômica', topicIds: ['p4', 'p5', 'p6', 'p9', 'p10', 'p14', 'p16'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'privado', focusTitle: 'Sprint Final: Diferenças CC × CDC × Empresarial', topicHint: 'Tabela final no Canvas + flashcards de títulos/bancários', topicIds: ['pr1', 'pr3', 'pr6', 'pr8', 'pr11', 'pr12'], aiTool: 'gemini-canvas', secondaryTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'portugues', focusTitle: 'Sprint Final: Português + Redação Oficial', topicHint: 'Garantir pontuação alta na disciplina de corte (não zerar)', topicIds: ['lp1', 'lp6', 'lp7', 'lp8', 'lp10'], aiTool: 'claude-learning', kind: 'revisao' },
    { subjectId: 'consumidor', focusTitle: 'Revisão Leve do Caderno de Erros Geral', topicHint: 'Sem matéria nova! Fixar confiança.', topicIds: ['c1', 'c5', 'c6', 'c19'], aiTool: 'gemini-notebook', kind: 'revisao' },
  ],
};

// Evening Slots (Mon–Fri 19:00–20:15 = 75 min) — dynamic active study!
const EVENING_PLAN: Record<number, SlotTemplate[]> = {
  1: [
    { subjectId: 'rlm', focusTitle: 'Proposições, Tabela-Verdade e Tautologia/Contradição/Contingência', topicHint: 'rl1 + rl6: passo a passo do zero', topicIds: ['rl1', 'rl6'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'etica', focusTitle: 'Ética Pública e Código de Ética do ES', topicHint: 'et1 + et6: Decreto ES 1.595-R/2005 (obs. 1.826-R/2007)', topicIds: ['et1', 'et6'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Hardware, Software e Windows 10/11+', topicHint: 'in5 + in1: arquivos, pastas e configurações', topicIds: ['in5', 'in1'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Questões de Consumidor da Semana', topicHint: '15–20 questões arts. 1º–6º CDC', topicIds: ['c1', 'c2', 'c3'], aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Primeiro Estudo de Caso Manuscrito (15–20 linhas)', topicHint: 'd1 + d2: estrutura 10/5/5 + causas de nota zero (item 14.7)', topicIds: ['d1', 'd2'], aiTool: 'claude-corretor', kind: 'discursiva', caseCount: 1 },
  ],
  2: [
    { subjectId: 'rlm', focusTitle: 'Equivalências Lógicas e Leis de De Morgan', topicHint: 'rl2: campeão de prova — passo a passo', topicIds: ['rl2'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'etica', focusTitle: 'Improbidade Administrativa (Lei 8.429/92)', topicHint: 'et2: atos dolosos, sanções, procedimento e Lei 14.230/21', topicIds: ['et2'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Textos, Planilhas e Apresentações (Office 365+)', topicHint: 'in2: Word, Excel (SOMA/SE/PROCV) e PowerPoint', topicIds: ['in2'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Funções Essenciais à Justiça', topicHint: 'p13: CF arts. 127–135 (MP, Advocacia, Defensoria)', topicIds: ['p13'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Fato e Vício do Produto', topicHint: 'd2: CDC arts. 12–25 (15–20 linhas à mão)', topicIds: ['d2'], aiTool: 'claude-corretor', kind: 'discursiva', caseCount: 1 },
  ],
  3: [
    { subjectId: 'rlm', focusTitle: 'Argumentação, Quantificadores, 1ª Ordem e Venn', topicHint: 'rl3: premissas, inferência, validade e diagramas', topicIds: ['rl3'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'etica', focusTitle: 'Crimes por Funcionário Público', topicHint: 'et3: CP arts. 312–327 (peculato, concussão, corrupção)', topicIds: ['et3'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Segurança: Senhas, Autenticação, Eng. Social, Firewall e Backup', topicHint: 'in4: phishing, antivírus e navegação segura', topicIds: ['in4'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Controle de Constitucionalidade', topicHint: 'p14: difuso, concentrado, ações e efeitos (9.868/9.882)', topicIds: ['p14'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Publicidade Enganosa/Abusiva', topicHint: 'd3: CDC arts. 30–38 (15–20 linhas à mão)', topicIds: ['d3'], aiTool: 'claude-corretor', kind: 'discursiva', caseCount: 1 },
  ],
  4: [
    { subjectId: 'rlm', focusTitle: 'Conjuntos, Contagem e Análise Combinatória', topicHint: 'rl4 + rl7 (parte 1): operações e princípios de contagem', topicIds: ['rl4', 'rl7'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'etica', focusTitle: 'Lei Anticorrupção e Regulamentação', topicHint: 'et4: Lei 12.846/13 + Decreto 11.129/2022', topicIds: ['et4'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Intranet, Navegadores, E-mail, Colaboração, Vídeo e Nuvem', topicHint: 'in3 + in6: Chrome/Firefox/Edge e trabalho remoto', topicIds: ['in3', 'in6'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Ortografia, Acentuação, Semântica e Figuras', topicHint: 'lp3 + lp11: Acordo vigente, ambiguidade e figuras', topicIds: ['lp3', 'lp11'], aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Práticas e Cláusulas Abusivas', topicHint: 'd3: CDC arts. 39–54 (15–20 linhas à mão)', topicIds: ['d3'], aiTool: 'claude-corretor', kind: 'discursiva', caseCount: 1 },
  ],
  5: [
    { subjectId: 'rlm', focusTitle: 'Probabilidade e Raciocínio Sequencial, Espacial e Temporal', topicHint: 'rl7 + rl8 (+ apoio rl5: % e razão)', topicIds: ['rl7', 'rl8', 'rl5'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'etica', focusTitle: 'Abuso de Autoridade (Lei 13.869/19)', topicHint: 'et5: dolo específico e tipos da fiscalização', topicIds: ['et5'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'LGPD na Administração Pública', topicHint: 'in7: Lei 13.709/2018 (ênfase arts. 23–32)', topicIds: ['in7'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Superendividamento', topicHint: 'd4: Lei 14.181/2021 + Dec. 11.150 (15–20 linhas)', topicIds: ['d4'], aiTool: 'claude-corretor', kind: 'discursiva', caseCount: 1 },
    { subjectId: 'privado', focusTitle: 'Recuperação Judicial, Extrajudicial e Falência', topicHint: 'pr9: noções essenciais da Lei 11.101/2005', topicIds: ['pr9'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  6: [
    { subjectId: 'rlm', focusTitle: 'Gráficos, Tabelas e Bateria Curta de RLM', topicHint: 'rl9: leitura e interpretação de dados (Anexo II item 9)', topicIds: ['rl9'], aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'etica', focusTitle: 'Crimes por Particular + 10 Questões de Ética', topicHint: 'et7: CP arts. 328–337-A + revisão rápida', topicIds: ['et7'], aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Bateria Mista com LGPD, Hardware e Segurança', topicHint: 'in1–in7: 20 questões focadas', topicIds: ['in1', 'in2', 'in3', 'in4', 'in5', 'in6', 'in7'], aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Sanções e Proc. Adm. PROCON', topicHint: 'd5: CDC art. 56 + Dec. 2.181/97', topicIds: ['d5'], aiTool: 'claude-corretor', kind: 'discursiva', caseCount: 1 },
    { subjectId: 'publico', focusTitle: 'Revisão D+7 Direito Público + Erros', topicHint: 'Flashcards + quiz rápido p1–p18', topicIds: ['p4', 'p5', 'p6', 'p14', 'p16'], aiTool: 'gemini-notebook', kind: 'revisao' },
  ],
  7: [
    { subjectId: 'etica', focusTitle: 'Lei Seca Flash: Improbidade, Ética ES e Abuso', topicHint: 'et2, et5, et6: prazos, sanções e dolo específico', topicIds: ['et2', 'et5', 'et6'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'rlm', focusTitle: 'Equivalências, Negação e Combinatória — Só Erros', topicHint: 'rl2, rl3, rl7: garantir 4/5 ou 5/5 na prova!', topicIds: ['rl2', 'rl3', 'rl7'], aiTool: 'gemini-guided', kind: 'revisao' },
    { subjectId: 'informatica', focusTitle: 'Segurança, LGPD e Office — Só Erros', topicHint: 'in2, in4, in7: garantir 4/5 ou 5/5 na prova!', topicIds: ['in2', 'in4', 'in7'], aiTool: 'gemini-guided', kind: 'revisao' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Comércio Eletrônico', topicHint: 'd3: Dec. 7.962/13 + arrependimento (15–20 linhas)', topicIds: ['d3'], aiTool: 'claude-corretor', kind: 'discursiva', caseCount: 1 },
    { subjectId: 'privado', focusTitle: 'Quiz de Erros — Direito Privado', topicHint: 'Foco em contratos, LINDB e desconsideração', topicIds: ['pr1', 'pr4', 'pr8', 'pr11', 'pr12'], aiTool: 'gemini-notebook', kind: 'revisao' },
  ],
  8: [
    { subjectId: 'etica', focusTitle: 'Quiz Relâmpago: Crimes (Func./Part.) e Anticorrupção', topicHint: 'et3, et4, et7: troca de verbos típicos de banca', topicIds: ['et3', 'et4', 'et7'], aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'rlm', focusTitle: 'Mini-Simulado RLM (10 questões / 25 min)', topicHint: 'rl1–rl9: velocidade e leitura de gráficos', topicIds: ['rl1', 'rl2', 'rl3', 'rl6', 'rl7', 'rl9'], aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'informatica', focusTitle: 'Mini-Simulado Informática (10 questões)', topicHint: 'in1–in7: pegadinhas de conceitos e LGPD', topicIds: ['in1', 'in2', 'in4', 'in5', 'in7'], aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'consumidor', focusTitle: 'Audio Overview + Flashcards Difíceis', topicHint: 'Fixação de exceções e prazos (c5, c6, c10, c19)', topicIds: ['c5', 'c6', 'c10', 'c19'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'discursiva', focusTitle: 'Reescrita dos 3 Maiores Erros de Discursiva', topicHint: 'd1–d7: corrigir falhas recorrentes no padrão 10/5/5', topicIds: ['d1'], aiTool: 'claude-corretor', kind: 'revisao', isRewrite: true },
  ],
  9: [
    { subjectId: 'etica', focusTitle: 'Revisão Flash: Ética ES + 4 Leis + Crimes', topicHint: 'et1–et7: flashcards de prazos e tipos penais', topicIds: ['et1', 'et2', 'et3', 'et4', 'et5', 'et6', 'et7'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'rlm', focusTitle: 'Folha de Regras de RLM (Canvas)', topicHint: 'Tabela-verdade, tautologia, De Morgan e combinatória', topicIds: ['rl1', 'rl2', 'rl6', 'rl7'], aiTool: 'gemini-canvas', kind: 'revisao' },
    { subjectId: 'informatica', focusTitle: 'Revisão Flash: Segurança, LGPD e Fórmulas', topicHint: 'O que não pode esquecer no domingo', topicIds: ['in2', 'in4', 'in5', 'in7'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'consumidor', focusTitle: 'Bateria Mista de Pontos Fracos (25q)', topicHint: 'Atacar últimos pontos vulneráveis', topicIds: ['c4', 'c5', 'c8', 'c12', 'c17', 'c19'], aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'portugues', focusTitle: 'Revisão Rápida de Vírgula, Crase e Regência', topicHint: 'Apoia objetiva e 25% da discursiva!', topicIds: ['lp6', 'lp7', 'lp8'], aiTool: 'claude-learning', kind: 'revisao' },
  ],
  10: [
    { subjectId: 'etica', focusTitle: 'Cartão de Informação (15m) + Revisão de Ética', topicHint: 'Emitir cartão em avalia.org.br (08/03) + revisar et1–et7', topicIds: ['et1', 'et2', 'et3', 'et4', 'et5', 'et6', 'et7'], aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'rlm', focusTitle: '5 Questões de Confiança + Revisão Visual', topicHint: 'Sem estresse — manter ritmo', topicIds: ['rl2', 'rl3', 'rl9'], aiTool: 'gemini-guided', kind: 'revisao' },
    { subjectId: 'informatica', focusTitle: '5 Questões de Confiança + Segurança/LGPD', topicHint: 'Sem estresse — manter ritmo', topicIds: ['in4', 'in7'], aiTool: 'gemini-guided', kind: 'revisao' },
    { subjectId: 'discursiva', focusTitle: 'Esqueleto Mental dos 3 Estudos de Caso', topicHint: 'd1: estrutura 15–20 linhas (10/5/5) + item 14.7', topicIds: ['d1'], aiTool: 'claude-corretor', kind: 'revisao' },
    { subjectId: 'consumidor', focusTitle: 'Logística de Prova e Descanso (Dormir Cedo)', topicHint: 'Separar RG/gov.br, cartão impresso e canetas transparentes azul/preta', topicIds: [], aiTool: 'nenhuma', kind: 'descanso' },
  ],
};

// Weekend Plan (Sat & Sun 07:00–09:30 = 150 min — depois praia livre!)
const WEEKEND_PLAN: Record<number, [SlotTemplate, SlotTemplate]> = {
  1: [
    { subjectId: 'consumidor', focusTitle: 'Diagnóstico com 35 Questões Reais (Sem Setup)', topicHint: 'Base Instituto Avalia/AOCP (setup feito até 03/01)', topicIds: ['c1', 'c2', 'c3', 'p1', 'lp1'], aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'consumidor', focusTitle: 'Revisão Diagnóstica + Ajuste Semana 2 (Praia às 09h30!)', topicHint: 'Flashcards + planejamento no Claude Estrategista', topicIds: ['c1', 'c2', 'c3', 'pr1'], aiTool: 'claude-estrategista', secondaryTool: 'gemini-notebook', kind: 'revisao' },
  ],
  2: [
    { subjectId: 'consumidor', focusTitle: 'Bateria Semanal: Consumidor + Público (35q)', topicHint: 'Ritmo de prova + Caderno de Erros', topicIds: ['c4', 'c5', 'c6', 'p4', 'p15'], aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Treino Duplo: 2 Estudos de Caso + Correção', topicHint: 'd2 + d6: 15–20 linhas à mão + ajuste Estrategista', topicIds: ['d2', 'd6'], aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'discursiva', caseCount: 2 },
  ],
  3: [
    { subjectId: 'portugues', focusTitle: 'Mini-Simulado Objetivo (35 questões mistas)', topicHint: 'Consumidor, Público, Privado e Português', topicIds: ['c7', 'p2', 'p5', 'p12', 'pr3', 'lp5'], aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: '2 Casos: Publicidade + Poder de Polícia', topicHint: 'd3 + d6: 15–20 linhas à mão + gerar Audio Overview', topicIds: ['d3', 'd6'], aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'discursiva', caseCount: 2 },
  ],
  4: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Fase 1 (50 questões)', topicHint: 'Diagnóstico parcial (conteúdo fecha em 19/02)', topicIds: ['c8', 'c9', 'c11', 'c18', 'p6', 'pr4', 'pr5'], aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: '2 Casos: Cláusulas Abusivas + Anulação/Revogação de Ato', topicHint: 'd3 + d6: correção 10/5/5 + Plano Fase 2', topicIds: ['d3', 'd6'], aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado', caseCount: 2 },
  ],
  5: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Completo #1 (70q — Diagnóstico)', topicHint: 'Composição 10/5/5/5/20/15/10 sem consulta', topicIds: ['c10', 'p10', 'p11', 'p16', 'pr6', 'in7'], aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: '3 Casos: Superendividamento + Licitação + Contrato/Resp. Civil', topicHint: 'd4 + d6 + d7: formato real (15–20 linhas à mão)', topicIds: ['d4', 'd6', 'd7'], aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado', caseCount: 3 },
  ],
  6: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Completo #2 (70 questões)', topicHint: 'Composição 10/5/5/5/20/15/10 (antes de fechar tudo)', topicIds: ['c12', 'c14', 'c15', 'c19', 'p7', 'p17', 'p18', 'pr7', 'pr8'], aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: '3 Casos: Auto de Infração + Resp. do Estado + Desconsideração', topicHint: 'd5 + d6 + d7: correção 10/5/5 + ajuste semanal', topicIds: ['d5', 'd6', 'd7'], aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado', caseCount: 3 },
  ],
  7: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Completo #3 (70q — Edital Fechado!)', topicHint: 'Primeiro simulado pós-fechamento completo em 19/02', topicIds: ['c13', 'c16', 'c17', 'pr11', 'pr12'], aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: '3 Casos: E-commerce + Processo Sancionador + Contrato Bancário', topicHint: 'd3 + d5 + d7: correção 10/5/5 + Reta Final', topicIds: ['d3', 'd5', 'd7'], aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado', caseCount: 3 },
  ],
  8: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Completo #4 (70 questões)', topicHint: 'Meta: consolidar acima de 75% (≥53/70) e top 462 AC', topicIds: ['c1', 'c5', 'c8', 'p4', 'p16', 'pr3', 'lp7'], aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: '3 Casos (1 por área) — Opcional: Simulado Integral 5h à Tarde', topicHint: 'd5 + d6 + d7. Se fizer integral 5h: 165m obj + 15m cartão + 105m casos + 15m margem', topicIds: ['d5', 'd6', 'd7'], aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado', caseCount: 3 },
  ],
  9: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Final Completo #5 (70 questões)', topicHint: 'Último teste pesado antes da semana da prova', topicIds: ['c1', 'c10', 'c19', 'p1', 'p14', 'p16', 'pr1', 'lp10'], aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: '3 Casos Manuscritos em 105 min (1 por área)', topicHint: 'd2–d7: folha pautada, caneta azul/preta, 10/5/5', topicIds: ['d2', 'd3', 'd4', 'd5', 'd6', 'd7'], aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado', caseCount: 3 },
  ],
  10: [
    { subjectId: 'consumidor', focusTitle: 'Véspera Leve: Flashcards e Prazos', topicHint: 'Parar às 09h30! Praia, hidratação e calma.', topicIds: [], aiTool: 'nenhuma', kind: 'descanso' },
    { subjectId: 'discursiva', focusTitle: 'DIA DA PROVA — PROCON-ES (Tarde, Vitória-ES, 5h)', topicHint: 'Manhã tranquila. Você fez o trabalho duro!', topicIds: [], aiTool: 'nenhuma', kind: 'descanso' },
  ],
};

export function generateInitialSchedule(): StudyBlock[] {
  const blocks: StudyBlock[] = [];
  const start = '2027-01-04'; // Monday

  for (let week = 1; week <= 10; week++) {
    const phase = phaseOfWeek(week);

    // Mon–Fri (dayOffset 0..4)
    for (let d = 0; d < 5; d++) {
      const date = addDays(start, (week - 1) * 7 + d);
      const morning = MORNING_PLAN[week][d];
      const evening = EVENING_PLAN[week][d];

      blocks.push({
        id: `b-${date}-m`,
        date,
        week,
        phase,
        slot: 'manha',
        startTime: '05:15',
        endTime: '08:00',
        durationMin: 165,
        subjectId: morning.subjectId,
        focusTitle: morning.focusTitle,
        topicHint: morning.topicHint,
        topicIds: morning.topicIds,
        aiTool: morning.aiTool,
        secondaryTool: morning.secondaryTool,
        methodSteps: getMethodSteps('manha', morning.kind, morning.subjectId, date),
        kind: morning.kind,
        caseCount: morning.caseCount,
        isRewrite: morning.isRewrite,
        status: 'pendente',
      });

      blocks.push({
        id: `b-${date}-n`,
        date,
        week,
        phase,
        slot: 'noite',
        startTime: '19:00',
        endTime: '20:15',
        durationMin: 75,
        subjectId: evening.subjectId,
        focusTitle: evening.focusTitle,
        topicHint: evening.topicHint,
        topicIds: evening.topicIds,
        aiTool: evening.aiTool,
        secondaryTool: evening.secondaryTool,
        methodSteps: getMethodSteps('noite', evening.kind, evening.subjectId, date),
        kind: evening.kind,
        caseCount: evening.caseCount,
        isRewrite: evening.isRewrite,
        status: 'pendente',
      });
    }

    // Sat & Sun (dayOffset 5..6)
    for (let d = 5; d < 7; d++) {
      const date = addDays(start, (week - 1) * 7 + d);
      const wk = WEEKEND_PLAN[week][d - 5];
      blocks.push({
        id: `b-${date}-f`,
        date,
        week,
        phase,
        slot: 'fds',
        startTime: '07:00',
        endTime: '09:30',
        durationMin: 150,
        subjectId: wk.subjectId,
        focusTitle: wk.focusTitle,
        topicHint: wk.topicHint,
        topicIds: wk.topicIds,
        aiTool: wk.aiTool,
        secondaryTool: wk.secondaryTool,
        methodSteps: getMethodSteps('fds', wk.kind, wk.subjectId, date),
        kind: wk.kind,
        caseCount: wk.caseCount,
        isRewrite: wk.isRewrite,
        status: 'pendente',
      });
    }
  }

  return blocks;
}
