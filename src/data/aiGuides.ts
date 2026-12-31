import { AiToolId, StudyBlock } from '../types';
import { INITIAL_TOPICS } from './syllabus';

export interface AiToolMeta {
  id: AiToolId;
  provider: 'Google AI Pro' | 'Claude Pro' | 'Checklist Pessoal';
  name: string;
  shortName: string;
  url: string;
  bestFor: string;
  badgeClass: string;
  whenToUse: string;
  stepsTip: string;
}

export const SOURCE_RULES_BLOCK = `REGRAS DE FONTE (ANTIALUCINAÇÃO)
1. Use só as fontes anexadas. Para cada afirmação, indique norma, artigo, inciso e um trecho literal curto.
2. Se a fonte não trouxer a resposta, escreva "NÃO CONSTA NA FONTE" e pare. Não complete de memória.
3. Considere apenas legislação vigente até a publicação do Edital 001/2026 (assinado em 29/12/2026, publicado em 30/12/2026).
4. Não cite súmula ou julgado sem fonte anexada.
5. Questões: 5 alternativas (A–E), uma correta. Antes de mostrar, confira cada alternativa contra a fonte e descarte a questão se houver duas defensáveis.
6. Rotule questões criadas como "SIMULAÇÃO". Não atribua à banca estilo ou frequência sem prova real anexada.`;

/** Para RLM, Português e Informática fora do caderno: aqui não há lei anexada, então a trava é conferir a resolução. */
export const EXERCISE_RULES_BLOCK = `REGRAS DE CONFERÊNCIA
1. Questões: 5 alternativas (A–E), uma correta. Resolva cada questão antes de mostrá-la e descarte a que tiver erro ou duas alternativas defensáveis.
2. Na correção, mostre a regra ou o cálculo passo a passo. Se não tiver certeza, diga isso; não invente regra.
3. Rotule questões criadas como "SIMULAÇÃO". Não atribua à banca estilo ou frequência sem prova real anexada.
4. Se o tema envolver lei (ex.: LGPD), cite artigo só com o texto anexado; sem ele, escreva "NÃO CONFERIDO".`;

function rulesFor(block: StudyBlock): string {
  const semLeiAnexada = ['rlm', 'portugues', 'informatica'].includes(block.subjectId);
  return semLeiAnexada && block.aiTool !== 'gemini-notebook' ? EXERCISE_RULES_BLOCK : SOURCE_RULES_BLOCK;
}

/** Lê "40 questões", "(25q)", "15–20 questões" no título ou na dica do bloco. */
function questionCount(block: StudyBlock): number | undefined {
  for (const text of [block.focusTitle, block.topicHint]) {
    const m = text.match(/(\d+)\s*(?:quest(?:ões|ão)|q\b)/i);
    if (m) return Number(m[1]);
  }
  return undefined;
}

export const AI_TOOLS: Record<AiToolId, AiToolMeta> = {
  'gemini-notebook': {
    id: 'gemini-notebook',
    provider: 'Google AI Pro',
    name: 'Gemini Notebook (NotebookLM)',
    shortName: 'Gemini Notebook',
    url: 'https://notebooklm.google.com',
    bestFor: 'Lei seca, Redação Oficial, LGPD, Flashcards, Quiz com citação e Áudio de revisão',
    badgeClass: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    whenToUse: 'Sempre que precisar estudar lei seca sem risco de alucinação, fazer flashcards ou gerar quiz ancorado nas suas fontes oficiais (mantendo menos de 50 fontes enxutas por caderno).',
    stepsTip: 'Abra o caderno da matéria → Studio → gere Flashcards ou Quiz → se errar, clique em "Explicar" para conferir o artigo exato.',
  },
  'gemini-guided': {
    id: 'gemini-guided',
    provider: 'Google AI Pro',
    name: 'Gemini — Guided Learning',
    shortName: 'Guided Learning',
    url: 'https://gemini.google.com',
    bestFor: 'Aprender RLM e Informática conceitual do zero com tutoria socrática',
    badgeClass: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
    whenToUse: 'Quando travar em lógica, análise combinatória, gráficos, hardware ou fórmulas de Excel. (LGPD vai para o Gemini Notebook!)',
    stepsTip: 'Ative o modo Guided Learning no Gemini e responda às perguntas curtas antes de avançar.',
  },
  'gemini-research': {
    id: 'gemini-research',
    provider: 'Google AI Pro',
    name: 'Gemini — Deep Research',
    shortName: 'Deep Research',
    url: 'https://gemini.google.com',
    bestFor: 'Dossiê inicial da banca Instituto Avalia/AOCP com links oficiais',
    badgeClass: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
    whenToUse: 'Ideal no setup para mapear provas reais do Instituto Avalia (e Instituto AOCP) e localizar PDFs oficiais.',
    stepsTip: 'Peça fontes oficiais, confira os links e salve apenas o que for vigente até 30/12/2026 no Drive 5TB.',
  },
  'gemini-canvas': {
    id: 'gemini-canvas',
    provider: 'Google AI Pro',
    name: 'Gemini — Canvas',
    shortName: 'Gemini Canvas',
    url: 'https://gemini.google.com',
    bestFor: 'Tabelas comparativas, quadros de prazos e resumos enxutos',
    badgeClass: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
    whenToUse: 'Para comparar vício vs fato, decadência vs prescrição, anulação vs revogação vs convalidação, art. 50 CC vs art. 28 CDC.',
    stepsTip: 'Cole os trechos da lei e abra no Canvas para editar lado a lado e salvar no Docs/Drive.',
  },
  'claude-estrategista': {
    id: 'claude-estrategista',
    provider: 'Claude Pro',
    name: 'Claude Pro — Project Estrategista',
    shortName: 'Claude Estrategista',
    url: 'https://claude.ai',
    bestFor: 'Reajustar semana, analisar métricas e monitorar cortes (35/70 e top 462 AC)',
    badgeClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
    whenToUse: 'Aos domingos ou quando acumular atraso / cair rendimento em alguma matéria.',
    stepsTip: 'Cole seus % de acertos da aba "Erros & Métricas" e peça o ajuste exato dentro das 25h/semana.',
  },
  'claude-corretor': {
    id: 'claude-corretor',
    provider: 'Claude Pro',
    name: 'Claude Pro — Project Corretor Discursiva',
    shortName: 'Claude Corretor',
    url: 'https://claude.ai',
    bestFor: 'Simular e corrigir Estudos de Caso (15–20 linhas à mão, proporção 10/5/5)',
    badgeClass: 'bg-orange-500/15 text-orange-800 dark:text-orange-300 border-orange-500/30',
    whenToUse: 'Todo treino de discursiva (Consumidor, Direito Público e Direito Privado)! Anexe as leis no Project.',
    stepsTip: 'Escreva à mão na folha pautada (ou calibre palavras/linha no Treinador) e só depois cole no Claude para correção rigorosa.',
  },
  'claude-learning': {
    id: 'claude-learning',
    provider: 'Claude Pro',
    name: 'Claude Pro — Learning Mode',
    shortName: 'Claude Learning',
    url: 'https://claude.ai',
    bestFor: 'Desvendar pegadinhas de Português e criar mnemônicos',
    badgeClass: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
    whenToUse: 'Quando errar questão que "parecia certa" em Português ou precisar fixar regra de crase, concordância e reescrita. (Redação Oficial vai para o Notebook!)',
    stepsTip: 'Ative o Learning Mode e cole a questão errada + sua resposta antes de ver o comentário.',
  },
  nenhuma: {
    id: 'nenhuma',
    provider: 'Checklist Pessoal',
    name: 'Sem IA — Logística / Descanso Estratégico',
    shortName: 'Sem IA (Checklist)',
    url: '',
    bestFor: 'Véspera leve, conferência de documentos e dia da prova',
    badgeClass: 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300 dark:border-slate-700',
    whenToUse: 'Na antevéspera, véspera e manhã da prova — zero estudo novo, foco total em logística e sono.',
    stepsTip: 'Apenas siga o checklist abaixo, desligue telas cedo e confie nas 10 semanas cumpridas.',
  },
};

export const MASTER_SYSTEM_PROMPTS = [
  {
    id: 'sys-estrategista',
    title: 'Project 1 (Claude Pro) — PROCON-ES | Estrategista (Edital 001/2026)',
    tool: 'Claude Pro → Projects → Project Instructions',
    content: `Você é meu estrategista pessoal de aprovação para o concurso do PROCON-ES (Edital nº 001/2026, assinado em 29/12/2026, publicado em 30/12/2026), cargo 404 — Agente em Defesa do Consumidor (Área Direito), banca Instituto Avalia, prova em 14/03/2027 (tarde, duração total de 5 horas). Este é meu primeiro concurso público.

Contexto fixo:
- Rotina: seg–sex 05:15–08:00 (2h45, foco pesado) e 19:00–20:15 (1h15, estudo ativo); sáb–dom 07:00–09:30 (2h30/dia, depois praia livre). Total: 25h líquidas/semana.
- Nota total: 140 pontos = Objetiva (70) + Discursiva (60) + Títulos (até 10, classificatória — Tab. 15.1: Especialização ≥360h 1 pt máx. 2 | Mestrado 3 | Doutorado 5).
- Objetiva (70 questões, 5 alternativas A–E): Consumidor 20, Direito Público 15, Direito Privado 10, Português 10, RLM 5, Informática 5, Ética/Improbidade/Crimes/Anticorrupção/Abuso 5.
- Corte da Objetiva (11.3.1): mínimo 35/70 NO TOTAL, sem zerar Português nem Consumidor (não há mínimo de 50% por matéria).
- Cláusula de barreira p/ correção da Discursiva (Tabela 14.1 — Cód. 404): até o 462º da Ampla Concorrência (PcD 84 | Negros 168 | Indígenas 42 | Hipo 84), respeitados empates. Quem passa do limite é desclassificado mesmo com 35+.
- Discursiva (14.2–14.5): 3 Estudos de Caso de Conhecimentos Específicos (Consumidor, Público e Privado), 15–20 linhas manuscritas cada, 20 pts cada = 60 pts. Mínimo: 30/60 NO TOTAL (não por caso).
- Desempate (18.2): 60+ anos; Consumidor; Conhecimentos da área; Discursiva; Português; RLM; Informática; Ética; Títulos; Jurado; idade.
- Marco legal (11.2.1 e 14.2.1): somente legislação vigente até a publicação do edital, salvo retificação.

Regras:
1. Priorize sempre retorno em pontos por hora (Pareto 80/20) e proteção do corte de 462º AC.
2. Nunca corte Discursiva nem Português ao reagendar atrasos.
3. Quando eu informar percentuais e horas, indique exatamente o que manter, reforçar ou enxugar na próxima semana.`,
  },
  {
    id: 'sys-corretor',
    title: 'Project 2 (Claude Pro) — PROCON-ES | Corretor de Discursivas (Tabela 14.2)',
    tool: 'Claude Pro → Projects → Project Instructions (ANEXAR CDC, Dec. 2.181, Dec. 7.962, LC 373, CC, LINDB e Tabela 14.2)',
    content: `Você corrige Estudos de Caso do cargo 404 — Agente em Defesa do Consumidor — Direito, PROCON-ES, Edital 001/2026.
Temas possíveis: Direito do Consumidor, Direito Público e Direito Privado do Anexo II.
Nota por caso (20), na proporção da Tabela 14.2 (30/15/15 em 60):
- Conhecimento técnico-científico: 0 a 10.
- Clareza na argumentação e senso crítico: 0 a 5. Se o técnico for 0, este é 0.
- Língua Portuguesa: ortografia, pontuação, regência, concordância, parágrafos, margens e legibilidade: 0 a 5. Se os dois anteriores forem 0, este é 0.

Verifique primeiro as causas de nota zero do item 14.7: fuga ao tema, tipologia errada, acentuada desestruturação, lápis/outra cor, texto em branco/ilegível, identificação do candidato.
A resposta deve ter de 15 a 20 linhas manuscritas (fora desses limites há perda de pontos — 14.7.1; texto fora do espaço da resposta é desconsiderado — 14.5). Vou informar o número real de linhas; não estime.
Confira cada artigo citado nas leis anexadas. Artigo que você não puder conferir: marque "NÃO CONFERIDO".

Entregue:
(1) nota por critério com o trecho que a justifica + Nota Final (/20);
(2) os 3 erros mais graves;
(3) erros de português, um a um;
(4) pontos que um espelho provavelmente exigiria e que omiti;
(5) versão modelo com no máximo [MINHAS PALAVRAS POR LINHA × 18] palavras.

Não infle a nota. A nota é uma simulação, não a da banca.`,
  },
  {
    id: 'sys-simulado-70q',
    title: 'Prompt Mestre — Simulado Objetivo 70 Questões (Composição Oficial 404)',
    tool: 'Gemini Notebook / Claude Pro (com provas reais anexadas)',
    content: `Monte o simulado só com as questões reais anexadas, na composição: Português 10, Raciocínio Lógico 5, Informática 5, Ética 5, Consumidor 20, Direito Público 15, Direito Privado 10.
Se faltar questão real, informe quantas faltam por disciplina e complete com questões rotuladas "SIMULAÇÃO", ancoradas nas leis anexadas.
Entregue sem gabarito. Depois das minhas respostas, informe acertos por disciplina, total/70, se passei de 35 e se zerei Português ou Consumidor.

${SOURCE_RULES_BLOCK}`,
  },
  {
    id: 'sys-gemini-action',
    title: 'Scheduled Action (Gemini) — Monitor Semanal de Retificações (Edital 001/2026)',
    tool: 'Gemini → Scheduled Actions (Toda segunda às 05:00)',
    content: `Toda segunda: verifique em www.avalia.org.br se há retificação, comunicado ou mudança de cronograma do Concurso Público 001/2026 do PROCON-ES.
Informe data, link e o que mudou.
Se não conseguir abrir a página, diga isso claramente; não conclua que não houve mudança.
Não liste leis novas: legislação posterior à publicação do edital (30/12/2026) não cai, salvo retificação expressa do edital.`,
  },
  {
    id: 'sys-gemini-audio',
    title: 'Prompt para Audio Overview (Gemini Notebook) — Revisão Ida/Volta Trabalho ou Praia',
    tool: 'Gemini Notebook → Studio → Audio Overview (Customize)',
    content: `Crie um episódio de revisão direta em português (8 a 12 minutos) para candidato de primeiro concurso ao PROCON-ES (cargo 404 — Direito). Foque exclusivamente nos prazos, exceções, diferenças conceituais e artigos vigentes até 30/12/2026 presentes neste caderno. Não invente jurisprudência nem cite lei ausente das fontes. Termine com 3 perguntas rápidas de revisão oral.`,
  },
];

/** Prompt do bloco + títulos dos tópicos: a IA não conhece os códigos internos (c1, lp7...). */
export function buildBlockPrompt(subjectName: string, block: StudyBlock, wordsPerLine = 9): string {
  const prompt = buildBasePrompt(subjectName, block, wordsPerLine);
  const isFullExam = block.kind === 'simulado' && block.subjectId !== 'discursiva' && (questionCount(block) ?? 70) === 70;
  if (block.kind === 'descanso' || block.aiTool === 'claude-estrategista' || isFullExam) return prompt;
  const topics = INITIAL_TOPICS.filter((t) => block.topicIds.includes(t.id));
  if (topics.length === 0) return prompt;
  const list = topics.map((t) => `- ${t.id}: ${t.title}${t.defaultLaw ? ` (${t.defaultLaw})` : ''}`).join('\n');
  return `${prompt}\n\nTÓPICOS DO EDITAL NESTE BLOCO\n${list}`;
}

function buildBasePrompt(
  subjectName: string,
  block: StudyBlock,
  wordsPerLine = 9,
): string {
  const { focusTitle, topicHint, aiTool, kind, caseCount, isRewrite } = block;
  const maxModelWords = Math.max(80, Math.round(wordsPerLine * 18));

  if (aiTool === 'nenhuma' || kind === 'descanso') {
    return `Checklist pessoal (sem IA):
- Documento oficial original com foto (ou app gov.br em tempo real)
- Cartão de Informação do Candidato impresso (emitir a partir de 08/03/2027)
- 2 canetas esferográficas transparentes azul ou preta
- Chegar 60 min antes do fechamento dos portões (Vitória-ES, tarde, 5h de prova)
- Dormir cedo e confiar nas 10 semanas cumpridas!`;
  }

  const rules = rulesFor(block);

  if (kind === 'simulado' && block.subjectId !== 'discursiva') {
    const total = questionCount(block) ?? 70;
    if (total === 70) {
      return MASTER_SYSTEM_PROMPTS.find((p) => p.id === 'sys-simulado-70q')!.content;
    }
    return `Monte um simulado de ${total} questões objetivas (A–E): "${focusTitle}" (${topicHint}), priorizando as questões reais anexadas. Distribua entre as disciplinas indicadas; se nenhuma estiver indicada, siga a proporção da prova (Português 10, RLM 5, Informática 5, Ética 5, Consumidor 20, Público 15, Privado 10).
Se faltar questão real, informe quantas faltam e complete com questões rotuladas "SIMULAÇÃO". Entregue sem gabarito e aguarde minhas respostas para corrigir citando norma e artigo.

${rules}`;
  }

  if (aiTool === 'claude-corretor') {
    if (isRewrite) {
      return `Não gere caso novo agora. Quero fazer a REESCRITA guiada dos meus 3 maiores erros cometidos nos Estudos de Caso anteriores (${focusTitle}: ${topicHint}).
Vou colar meus textos antigos e os feedbacks recebidos. Aponte exatamente o que cortar, qual artigo preciso citar corretamente e como melhorar clareza/português na proporção da Tabela 14.2 (10 técnico / 5 argumentação / 5 língua portuguesa).

${SOURCE_RULES_BLOCK}`;
    }
    if (kind === 'revisao') {
      return `Não gere caso novo. Quero revisar a estrutura da resposta antes da prova (${focusTitle}: ${topicHint}).
Faça-me montar de memória, para um caso de Consumidor, um de Direito Público e um de Direito Privado, o esqueleto de 15 a 20 linhas: tese → fundamento legal → aplicação aos fatos → solução. Pergunte um esqueleto por vez, espere minha resposta e aponte só o que faltou. No fim, me cobre as causas de nota zero do item 14.7.

${rules}`;
    }
    const qty = caseCount ?? 1;
    return `Gere ${qty} Estudo(s) de Caso INÉDITO(S) no padrão do Edital 001/2026 (PROCON-ES — Direito) sobre "${focusTitle}" (${topicHint}).
Cada caso vale 20 pontos na proporção da Tabela 14.2 (10 técnico-científico + 5 argumentação/senso crítico + 5 língua portuguesa) e exige resposta manuscrita de 15 a 20 linhas (35 min por caso).
Inclua itens objetivos (a, b, c) para eu enfrentar. NÃO mostre o espelho nem a resposta agora — aguarde eu enviar meu texto! Quando corrigir, use versão modelo com no máximo ${maxModelWords} palavras (${wordsPerLine} palavras/linha × 18).

${SOURCE_RULES_BLOCK}`;
  }

  if (kind === 'questoes') {
    const total = questionCount(block) ?? (block.slot === 'manha' ? 40 : block.slot === 'fds' ? 35 : 20);
    return `Sem resumo prévio: entregue uma bateria direta de ${total} questões objetivas (A–E) sobre "${focusTitle}" (${topicHint}) de ${subjectName}. Priorize questões reais anexadas; se completar, rotule como "SIMULAÇÃO". Não mostre o gabarito antes de eu responder. Depois, corrija uma a uma e liste os tópicos em que errei.

${rules}`;
  }

  if (kind === 'revisao' && aiTool !== 'gemini-canvas' && aiTool !== 'claude-estrategista') {
    const total = questionCount(block) ?? (block.slot === 'manha' ? 25 : block.slot === 'fds' ? 20 : 10);
    const base =
      aiTool === 'gemini-notebook'
        ? 'Com base EXCLUSIVAMENTE nas fontes deste caderno, monte'
        : 'Já estudei a teoria; não recomece do zero. Vou colar meus erros recentes, se houver. Monte';
    return `${base} uma revisão cirúrgica sobre "${focusTitle}" (${topicHint}) de ${subjectName}: (1) quadro curto das regras, exceções e pegadinhas; (2) ${total} questões objetivas (A–E). Só mostre o gabarito depois que eu responder, com o fundamento de cada resposta.

${rules}`;
  }

  if (aiTool === 'gemini-notebook') {
    return `Estou estudando "${focusTitle}" (${topicHint}) de ${subjectName} para o PROCON-ES (cargo 404 — Direito). Usando EXCLUSIVAMENTE as fontes oficiais deste caderno: (1) destaque os 8 pontos/artigos mais relevantes; (2) aponte 5 armadilhas literais de troca de palavras/prazos; (3) ao final, crie 10 questões objetivas (A–E) rotuladas "SIMULAÇÃO" e aguarde minhas respostas antes de corrigir.

${SOURCE_RULES_BLOCK}`;
  }

  if (aiTool === 'gemini-guided') {
    return `Atue como meu tutor socrático de ${subjectName} para o PROCON-ES (cargo 404 — Direito). É meu primeiro concurso. Quero aprender "${focusTitle}" (${topicHint}) do zero até resolver questões. Não entregue tudo pronto: explique um microconceito por vez, faça 1 pergunta curta para checar se entendi e só avance quando eu acertar.

${rules}`;
  }

  if (aiTool === 'gemini-research') {
    return `Faça uma pesquisa com fontes oficiais sobre "${focusTitle}" (${topicHint}) para o PROCON-ES (Edital 001/2026). Liste apenas normas vigentes até 30/12/2026 e links diretos verificáveis (evite blogs sem fonte). Separe lei seca de eventuais julgados. Se não conseguir abrir uma fonte, diga isso; não complete de memória.`;
  }

  if (aiTool === 'gemini-canvas') {
    return `Crie uma tabela comparativa enxuta no Canvas sobre "${focusTitle}" (${topicHint}) de ${subjectName}, com colunas: conceito, fundamento legal exato, prazos, exceções e onde a leitura desatenta gera erro.

${rules}`;
  }

  if (aiTool === 'claude-estrategista') {
    return `Vamos fazer nossa revisão semanal estratégica do PROCON-ES (${focusTitle}). Vou te passar meus % de acertos, horas líquidas e matérias em que travei. Aponte ajustes concretos para maximizar meus pontos nos próximos 7 dias dentro das minhas 25h/semana, protegendo o corte global de 35/70, o não-zero em Português/Consumidor e a barreira do top 462 AC.`;
  }

  return `Ative o modo aprendizado (Learning Mode). Estou estudando "${focusTitle}" (${topicHint}) de ${subjectName} para o PROCON-ES (cargo 404 — Direito). Faça um diagnóstico rápido com 3 questões curtas (rotuladas "SIMULAÇÃO" se inéditas); depois corrija me conduzindo a descobrir onde caí em pegadinha e crie 1 mnemônico curto para cada erro.

${rules}`;
}
