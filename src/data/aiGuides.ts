import { AiToolId } from '../types';

export interface AiToolMeta {
  id: AiToolId;
  provider: 'Google AI Pro' | 'Claude Pro';
  name: string;
  shortName: string;
  url: string;
  bestFor: string;
  badgeClass: string;
  whenToUse: string;
  stepsTip: string;
}

export const AI_TOOLS: Record<AiToolId, AiToolMeta> = {
  'gemini-notebook': {
    id: 'gemini-notebook',
    provider: 'Google AI Pro',
    name: 'Gemini Notebook (NotebookLM)',
    shortName: 'Gemini Notebook',
    url: 'https://notebooklm.google.com',
    bestFor: 'Lei seca, Flashcards, Quiz com citação e Áudio de revisão',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    whenToUse: 'Sempre que precisar estudar lei seca sem risco de alucinação, fazer flashcards ou gerar quiz ancorado nas suas fontes.',
    stepsTip: 'Abra o caderno da matéria → Studio → gere Flashcards ou Quiz → se errar, clique em "Explicar" para ver o artigo exato.',
  },
  'gemini-guided': {
    id: 'gemini-guided',
    provider: 'Google AI Pro',
    name: 'Gemini — Guided Learning',
    shortName: 'Guided Learning',
    url: 'https://gemini.google.com',
    bestFor: 'Aprender RLM, Informática e temas do zero com tutoria socrática',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    whenToUse: 'Quando travar em lógica, matemática básica, fórmulas de Excel ou conceito jurídico que você não entendeu só lendo a lei.',
    stepsTip: 'Ative o modo Guided Learning no Gemini e diga "me ensine passo a passo com perguntas curtas antes de avançar".',
  },
  'gemini-research': {
    id: 'gemini-research',
    provider: 'Google AI Pro',
    name: 'Gemini — Deep Research',
    shortName: 'Deep Research',
    url: 'https://gemini.google.com',
    bestFor: 'Mapear perfil da banca Instituto Avalia e jurisprudência recente',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    whenToUse: 'Para levantar súmulas/teses recentes do STJ/STF em Consumidor e entender o estilo de cobrança da banca.',
    stepsTip: 'Peça fontes oficiais, revise o relatório e salve o PDF direto na pasta da disciplina no Drive 5TB.',
  },
  'gemini-canvas': {
    id: 'gemini-canvas',
    provider: 'Google AI Pro',
    name: 'Gemini — Canvas',
    shortName: 'Gemini Canvas',
    url: 'https://gemini.google.com',
    bestFor: 'Tabelas comparativas, quadros de prazos e resumos enxutos',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
    whenToUse: 'Para comparar vício vs fato, decadência vs prescrição, anulação vs revogação, dolo vs culpa em tabelas visuais.',
    stepsTip: 'Cole seu resumo ou lei e abra no Canvas para editar lado a lado e exportar para o Docs/Drive.',
  },
  'claude-estrategista': {
    id: 'claude-estrategista',
    provider: 'Claude Pro',
    name: 'Claude Pro — Project Estrategista',
    shortName: 'Claude Estrategista',
    url: 'https://claude.ai',
    bestFor: 'Reajustar semana, analisar métricas e priorizar Pareto 80/20',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    whenToUse: 'Aos domingos ou quando acumular atraso / cair rendimento em alguma matéria.',
    stepsTip: 'Cole seus % de acertos da aba "Erros & Métricas" e peça o ajuste exato de foco da próxima semana.',
  },
  'claude-corretor': {
    id: 'claude-corretor',
    provider: 'Claude Pro',
    name: 'Claude Pro — Project Corretor Discursiva',
    shortName: 'Claude Corretor',
    url: 'https://claude.ai',
    bestFor: 'Simular e corrigir Estudos de Caso (15–20 linhas, 0–20 pts)',
    badgeClass: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    whenToUse: 'Todo treino de discursiva! São 60 dos 130 pontos da prova (46,2%).',
    stepsTip: 'Escreva primeiro no Treinador da aba Discursiva, respeitando 15–20 linhas, e só depois cole no Claude para correção rigorosa.',
  },
  'claude-learning': {
    id: 'claude-learning',
    provider: 'Claude Pro',
    name: 'Claude Pro — Learning Mode',
    shortName: 'Claude Learning',
    url: 'https://claude.ai',
    bestFor: 'Desvendar pegadinhas de Português, Direito e criar mnemônicos',
    badgeClass: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    whenToUse: 'Quando errar uma questão que "parecia certa" ou precisar fixar regra de crase, concordância e interpretação.',
    stepsTip: 'Ative o Learning Mode e cole a questão errada + sua resposta antes de ver o comentário.',
  },
};

export const MASTER_SYSTEM_PROMPTS = [
  {
    id: 'sys-estrategista',
    title: 'Project 1 (Claude Pro) — PROCON-ES | Estrategista',
    tool: 'Claude Pro → Projects → Project Instructions',
    content: `Você é meu estrategista pessoal de aprovação para o concurso do PROCON-ES (Edital nº 001/2026), cargo Agente em Defesa do Consumidor — Área Direito, banca Instituto Avalia, prova em 14/03/2027. Este é meu primeiro concurso público.

Contexto fixo:
- Rotina: seg–sex 05:15–08:00 (2h45, foco pesado) e 19:00–20:15 (1h15, estudo ativo); sáb–dom 07:00–09:30 (2h30/dia, depois praia livre). Total: 25h líquidas/semana.
- Nota total: 130 pontos — Objetiva 70 pts (Consumidor 20 e Português 10 eliminatórias; Público 15; Privado 10; Ética/Improbidade/Crimes/Anticorrupção/Abuso 5; RLM 5; Informática 5) + Discursiva 60 pts (3 estudos de caso, 15–20 linhas cada, mín. 50%).

Regras:
1. Priorize sempre retorno em pontos por hora (Pareto 80/20).
2. Exija estudo ativo (lei seca oficial, questões, revisão espaçada D+1/D+7/D+30 e discursiva).
3. Quando eu informar meus percentuais de acerto e horas da semana, aponte exatamente o que cortar, o que manter e o que reforçar.`,
  },
  {
    id: 'sys-corretor',
    title: 'Project 2 (Claude Pro) — PROCON-ES | Corretor de Discursivas',
    tool: 'Claude Pro → Projects → Project Instructions',
    content: `Você é um examinador rigoroso da banca Instituto Avalia avaliando Estudos de Caso para o cargo de Agente em Defesa do Consumidor (Área Direito) do PROCON-ES (Edital nº 001/2026).

Cada estudo de caso vale 20 pontos e deve ter obrigatoriamente entre 15 e 20 linhas.
Critérios de correção:
1. Conhecimento técnico e fundamentação legal exata (CDC, Dec. 2.181/97, Dec. 7.962/13, Lei 14.181/21, Direito Público/Privado/LC ES 373/06 aplicáveis) — 12 pontos.
2. Aplicação prática, lógica jurídica e solução completa ao caso concreto — 4 pontos.
3. Estrutura objetiva, coesão, clareza e norma culta — 4 pontos.

Penalize explicitamente: fuga ao tema, ausência ou erro de artigo de lei, prolixidade e texto fora do limite de 15–20 linhas.

Formato obrigatório da resposta:
- Nota por critério + Nota Final (/20)
- Os 3 erros mais graves (com justificativa direta)
- Pontos fortes
- Versão modelo ideal com exatamente 18 linhas (pronta para estudar)`,
  },
  {
    id: 'sys-gemini-action',
    title: 'Scheduled Action (Gemini) — Radar Semanal de Atualidades Jurídicas',
    tool: 'Gemini → Scheduled Actions (Toda segunda às 05:00)',
    content: `Faça um resumo objetivo (máximo de 10 tópicos curtos) das principais novidades legislativas, súmulas ou julgados relevantes do STJ/STF da última semana envolvendo: (1) Direito do Consumidor e Superendividamento; (2) Comércio eletrônico e práticas abusivas; (3) Poder de polícia/processo administrativo sancionador; (4) Improbidade Administrativa. Cite sempre a fonte oficial ou número do julgado/lei. Se não houver novidade relevante na semana em algum tema, diga isso claramente sem inventar.`,
  },
  {
    id: 'sys-gemini-audio',
    title: 'Prompt para Audio Overview (Gemini Notebook) — Revisão Ida/Volta Trabalho ou Praia',
    tool: 'Gemini Notebook → Studio → Audio Overview (Customize)',
    content: `Crie um episódio de revisão direta e energética em português (8 a 12 minutos) para um candidato de primeiro concurso ao PROCON-ES (banca Instituto Avalia). Foque exclusivamente nos prazos, exceções, diferenças conceituais e pegadinhas clássicas mais cobradas deste caderno. Evite enrolação introdutória: termine com 3 perguntas rápidas de revisão oral.`,
  },
];

export function buildBlockPrompt(
  subjectName: string,
  focusTitle: string,
  topicHint: string,
  toolId: AiToolId,
  kind: string,
): string {
  if (toolId === 'gemini-notebook') {
    if (kind === 'revisao') {
      return `Com base EXCLUSIVAMENTE nas fontes deste caderno (sem inventar artigos), monte uma revisão cirúrgica sobre "${focusTitle}" (${topicHint}) para o PROCON-ES (Instituto Avalia): (1) tabela dos prazos, exceções e pegadinhas; (2) 8 questões objetivas inéditas de múltipla escolha (A–E) no nível da banca. Só mostre o gabarito depois que eu responder, citando o artigo exato da fonte.`;
    }
    return `Estou estudando "${focusTitle}" (${topicHint}) de ${subjectName} para o PROCON-ES (banca Instituto Avalia). Usando EXCLUSIVAMENTE as fontes oficiais deste caderno: (1) destaque os 8 pontos/artigos com maior chance de cair em prova; (2) aponte 5 pegadinhas de troca de palavras que bancas adoram; (3) ao final, crie 10 questões objetivas inéditas (A–E) e aguarde minhas respostas antes de corrigir citando o trecho exato da fonte.`;
  }
  if (toolId === 'gemini-guided') {
    return `Atue como meu tutor socrático de ${subjectName} para o concurso PROCON-ES (banca Instituto Avalia). É meu primeiro concurso. Quero aprender "${focusTitle}" (${topicHint}) do zero até resolver questões. Não entregue tudo pronto: explique um microconceito por vez, faça 1 pergunta curta para checar se entendi e só avance quando eu acertar.`;
  }
  if (toolId === 'gemini-research') {
    return `Faça uma pesquisa com fontes oficiais sobre a cobrança do tema "${focusTitle}" (${topicHint}) em provas do Instituto Avalia (nível superior) e entendimentos consolidados do STJ/STF aplicáveis ao PROCON-ES. Entregue em formato enxuto para estudo de reta final, separando regra legal de jurisprudência.`;
  }
  if (toolId === 'gemini-canvas') {
    return `Crie uma tabela comparativa ultra-enxuta e visual no Canvas sobre "${focusTitle}" (${topicHint}) de ${subjectName}, destacando: conceito, fundamento legal, prazos, exceções e "como a banca tenta te confundir".`;
  }
  if (toolId === 'claude-corretor') {
    return `Gere 1 Estudo de Caso INÉDITO no padrão do Instituto Avalia para Agente em Defesa do Consumidor (Direito) do PROCON-ES sobre "${focusTitle}" (${topicHint}). Exija resposta de 15 a 20 linhas valendo 20 pontos (com 3 itens objetivos para eu enfrentar). NÃO mostre o espelho nem a resposta agora — aguarde eu enviar meu texto!`;
  }
  if (toolId === 'claude-estrategista') {
    return `Vamos fazer nossa revisão semanal estratégica do PROCON-ES (${focusTitle}). Vou te passar meus % de acertos, horas líquidas feitas e matérias em que travei. Aponte ajustes concretos para maximizar meus pontos nos próximos 7 dias dentro das minhas 25h/semana.`;
  }
  return `Ative o modo aprendizado (Learning Mode). Estou estudando "${focusTitle}" (${topicHint}) de ${subjectName} para o PROCON-ES (Instituto Avalia). Primeiro, faça 1 diagnóstico rápido com 3 questões curtas sobre os pontos que mais caem; depois corrija minhas respostas me conduzindo a descobrir onde caí em pegadinha e crie 1 mnemônico curto para cada erro.`;
}
