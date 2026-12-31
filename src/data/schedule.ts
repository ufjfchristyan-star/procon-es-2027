import { AiToolId, StudyBlock, SubjectId } from '../types';
import { addDays } from '../utils/dates';

interface SlotTemplate {
  subjectId: SubjectId;
  focusTitle: string;
  topicHint: string;
  aiTool: AiToolId;
  secondaryTool?: AiToolId;
  kind: StudyBlock['kind'];
}

const STEPS_BY_KIND: Record<StudyBlock['kind'], string[]> = {
  teoria_ativa: [
    '10 min: Revise flashcards dos tópicos anteriores ou erros pendentes.',
    '55 min: Lei seca oficial no Gemini Notebook — destaque prazos, verbos e exceções.',
    '45 min: Questões inéditas ou de provas do Instituto Avalia sobre o tópico.',
    '35 min: Corrija com citação da fonte e atualize o Caderno de Erros.',
    '20 min: Gere 10 flashcards difíceis (e Audio Overview se for ouvir no trajeto).',
  ],
  questoes: [
    '10 min: Aquecimento rápido com 5 flashcards da semana.',
    '45 min: Bateria focada de questões (sem consultar a lei antes de marcar).',
    '20 min: Destrinche cada erro no Claude Learning Mode / Gemini Notebook e anote a regra.',
  ],
  revisao: [
    '20 min: Flashcards marcados como "errei" no Gemini Notebook.',
    '35 min: Revisão dirigida dos pontos quentes da semana e Caderno de Erros.',
    '20 min: Mini-quiz sem consulta para validar fixação real.',
  ],
  discursiva: [
    '10 min: Peça 1 Estudo de Caso inédito ao Claude Corretor (não veja o espelho!).',
    '40 min: Escreva sua resposta no Treinador (faixa obrigatória: 15–20 linhas) citando artigos.',
    '25 min: Cole no Claude Corretor, analise nota /20, registre erros e estude a versão modelo.',
  ],
  simulado: [
    '10 min: Preparação (água, cronômetro, modo avião no celular — simule prova real!).',
    '120 min: Resolva sem consulta e sem pausar (objetiva ou 3 estudos de caso).',
    '20 min: Confira resultado, lance os dados no painel e priorize a semana no Claude Estrategista.',
  ],
  descanso: [
    'Dia de recarregar a energia e confiar na preparação acumulada!',
    'Se quiser, apenas releia seus 10 mnemônicos favoritos por no máximo 30 min.',
  ],
};

// Week 1-10 Morning Slots (Mon-Fri 05:15–08:00 = 165 min)
const MORNING_PLAN: Record<number, SlotTemplate[]> = {
  1: [
    { subjectId: 'consumidor', focusTitle: 'CDC: Relação de Consumo e Princípios', topicHint: 'Arts. 1º–5º + vulnerabilidade + boa-fé', aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'CF/88: Direitos Fundamentais e Competências', topicHint: 'Arts. 5º e 22–24 (consumo/economia)', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Direitos Básicos e Inversão do Ônus', topicHint: 'CDC art. 6º + equiparados (17 e 29)', aiTool: 'gemini-notebook', secondaryTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Interpretação e Tipologia Textual (Avalia)', topicHint: 'Provas recentes + inferência e coesão', aiTool: 'claude-learning', secondaryTool: 'gemini-research', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Negócio Jurídico, Prescrição e Decadência', topicHint: 'Código Civil arts. 104–211', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  2: [
    { subjectId: 'consumidor', focusTitle: 'Fato do Produto e do Serviço', topicHint: 'CDC arts. 12–17 + excludentes', aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Adm. Pública na CF/88 e Princípios (LIMPE)', topicHint: 'CF/88 arts. 37–41 + implícitos', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Vício do Produto e do Serviço', topicHint: 'CDC arts. 18–25 + prazo de 30 dias', aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Morfologia e Pronomes Relativos', topicHint: 'Classes, verbos e colocação pronominal', aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Teoria Geral das Obrigações', topicHint: 'Modalidades e inadimplemento (CC 233–420)', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  3: [
    { subjectId: 'consumidor', focusTitle: 'Decadência, Prescrição e Desconsideração', topicHint: 'CDC arts. 26–28 (vs art. 50 CC!)', aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Poderes Administrativos (Poder de Polícia)', topicHint: 'Foco fiscalização e sanção PROCON', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Oferta, Publicidade Enganosa e Abusiva', topicHint: 'CDC arts. 30–38 + ônus da prova', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Sintaxe e Orações (Coord. / Subord.)', topicHint: 'Função do "que" e do "se"', aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Teoria Geral dos Contratos e Vícios Redibitórios', topicHint: 'CC arts. 421–480 + boa-fé objetiva', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  4: [
    { subjectId: 'consumidor', focusTitle: 'Práticas Abusivas, Cobrança e SPC/Serasa', topicHint: 'CDC arts. 39–44 + repetição do indébito', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Atos Administrativos e Processo Adm.', topicHint: 'Anulação vs Revogação + Lei 9.784/99', aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Proteção Contratual e Cláusulas Abusivas', topicHint: 'CDC arts. 46–54 + arrependimento', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Concordância Verbal e Nominal', topicHint: 'Casos clássicos + exercícios Avalia', aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Responsabilidade Civil no Código Civil', topicHint: 'CC arts. 927–954 (objetiva vs subjetiva)', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  5: [
    { subjectId: 'consumidor', focusTitle: 'Superendividamento (Lei 14.181/2021)', topicHint: 'Mínimo existencial e repactuação', aiTool: 'gemini-notebook', secondaryTool: 'gemini-research', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Ordem Econômica CF/88 e Concorrência', topicHint: 'Arts. 170–174 + Lei 12.529/2011', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Comércio Eletrônico (Decreto 7.962/2013)', topicHint: 'Sítios eletrônicos e atendimento', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Regência Verbal/Nominal e Crase', topicHint: 'Altíssima incidência + discursiva', aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Direito Empresarial: Empresário e Sociedades', topicHint: 'CC arts. 966–1.141 + art. 50 vs 28 CDC', aiTool: 'gemini-notebook', secondaryTool: 'gemini-canvas', kind: 'teoria_ativa' },
  ],
  6: [
    { subjectId: 'consumidor', focusTitle: 'Sanções Adm., Penais e Dec. 2.181/1997', topicHint: 'CDC arts. 55–80 + SNDC + fiscalização', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Serviços Públicos, Controle e Resp. Estado', topicHint: 'CF/88 art. 37 §6º e art. 175', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'LC ES 373/2006 (PROCON-ES) + Ações Coletivas', topicHint: 'Estrutura ES + CDC arts. 81–104', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'portugues', focusTitle: 'Pontuação e Reescrita de Frases', topicHint: 'Vírgula + equivalência semântica', aiTool: 'claude-learning', kind: 'teoria_ativa' },
    { subjectId: 'privado', focusTitle: 'Contratos em Espécie + Falência/Recuperação', topicHint: 'Pontos Pareto da Lei 11.101/2005', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
  ],
  7: [
    { subjectId: 'consumidor', focusTitle: 'Revisão Pesada + Jurisprudência STJ/STF', topicHint: 'Súmulas de Consumo (bancos, saúde, e-commerce)', aiTool: 'gemini-research', secondaryTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'publico', focusTitle: 'Bateria Pesada: Const. + Adm. + Econômico', topicHint: 'Questões inéditas e pegadinhas Avalia', aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'consumidor', focusTitle: 'Maratona CDC + Decretos (40 questões)', topicHint: 'Foco em fato/vício/práticas/sanções', aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'portugues', focusTitle: 'Bateria Completa de Provas Instituto Avalia', topicHint: '20 questões cronometradas + revisão', aiTool: 'claude-learning', kind: 'questoes' },
    { subjectId: 'privado', focusTitle: 'Revisão Cirúrgica Civil + Empresarial', topicHint: 'Quadros comparativos CC vs CDC', aiTool: 'gemini-canvas', secondaryTool: 'gemini-notebook', kind: 'revisao' },
  ],
  8: [
    { subjectId: 'consumidor', focusTitle: 'Revisão Lei Seca Quente — Arts. 1º–54 CDC', topicHint: 'Leitura ativa + flashcards difíceis', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'publico', focusTitle: 'Revisão Dir. Público — Poder de Polícia e Atos', topicHint: 'Tópicos com menor % de acerto', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso Guiado (2 casos seguidos)', topicHint: 'Superendividamento + Processo Sancionador', aiTool: 'claude-corretor', kind: 'discursiva' },
    { subjectId: 'portugues', focusTitle: 'Reforço de Erros de Português (Eliminatória!)', topicHint: 'Crase, concordância, vírgula e reescrita', aiTool: 'claude-learning', kind: 'revisao' },
    { subjectId: 'privado', focusTitle: 'Questões Mistas Direito Privado (30q)', topicHint: 'Obrigações, contratos e desconsideração', aiTool: 'gemini-notebook', kind: 'questoes' },
  ],
  9: [
    { subjectId: 'consumidor', focusTitle: 'Lei Seca Completa — Sanções, Dec. 2.181 e LC ES', topicHint: 'Decoreba inteligente de competências e prazos', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'publico', focusTitle: 'Revisão Final Dir. Público + Atualidades Econ.', topicHint: 'CF/88 arts. 5º, 37, 170–175 + Lei 9.784', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'consumidor', focusTitle: 'Mega-Revisão de Erros de Consumidor', topicHint: 'Quiz exclusivo do Caderno de Erros', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'portugues', focusTitle: 'Bateria Final Português + Correção de Redação', topicHint: 'Norma culta para discursiva + 15 questões', aiTool: 'claude-learning', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Treino Rápido: 2 Estudos de Caso (15–20 linhas)', topicHint: 'Cronometrado — máx. 40 min por caso', aiTool: 'claude-corretor', kind: 'discursiva' },
  ],
  10: [
    { subjectId: 'consumidor', focusTitle: 'Sprint Final: Prazos, Artigos e Pegadinhas CDC', topicHint: 'Flashcards + revisão de leis especiais', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'publico', focusTitle: 'Sprint Final: Súmulas e Artigos-Chave Público', topicHint: 'Poder de polícia, atos e ordem econômica', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'privado', focusTitle: 'Sprint Final: Diferenças CC × CDC × Empresarial', topicHint: 'Tabela final no Canvas + flashcards', aiTool: 'gemini-canvas', secondaryTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'portugues', focusTitle: 'Sprint Final: Português + Regras de Ouro', topicHint: 'Garantir pontuação alta na eliminatória', aiTool: 'claude-learning', kind: 'revisao' },
    { subjectId: 'consumidor', focusTitle: 'Revisão Leve do Caderno de Erros Geral', topicHint: 'Sem matéria nova! Fixar confiança.', aiTool: 'gemini-notebook', kind: 'revisao' },
  ],
};

// Week 1-10 Evening Slots (Mon-Fri 19:00–20:15 = 75 min) — dynamic active study!
const EVENING_PLAN: Record<number, SlotTemplate[]> = {
  1: [
    { subjectId: 'rlm', focusTitle: 'Proposições, Conectivos e Tabela-Verdade', topicHint: 'Base passo a passo do zero', aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'etica', focusTitle: 'Ética Pública e Princípios de Conduta', topicHint: 'Questões rápidas + lei seca', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Windows 10/11, Arquivos e Atalhos', topicHint: 'Aprendizado ativo com exercícios', aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Questões de Consumidor da Semana', topicHint: '15–20 questões arts. 1º–6º CDC', aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Primeiro Estudo de Caso (15–20 linhas)', topicHint: 'Treino estrutural guiado no Claude', aiTool: 'claude-corretor', kind: 'discursiva' },
  ],
  2: [
    { subjectId: 'rlm', focusTitle: 'Equivalências Lógicas e Leis de De Morgan', topicHint: 'Campeão de prova — passo a passo', aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'etica', focusTitle: 'Improbidade Administrativa (Lei 8.429/92)', topicHint: 'Atos dolosos e alterações da 14.230/21', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Word/Writer e Excel/Calc (Fórmulas)', topicHint: 'SOMA, MÉDIA, SE, PROCV', aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'publico', focusTitle: 'Questões de Direito Público da Semana', topicHint: '15 questões CF/88 e LIMPE', aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Fato e Vício do Produto', topicHint: 'CDC arts. 12–25 (15–20 linhas)', aiTool: 'claude-corretor', kind: 'discursiva' },
  ],
  3: [
    { subjectId: 'rlm', focusTitle: 'Diagramas Lógicos e Quantificadores', topicHint: 'Todo / algum / nenhum + argumentação', aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'etica', focusTitle: 'Crimes contra a Administração Pública', topicHint: 'CP arts. 312–327 (peculato, corrupção, etc.)', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Segurança da Informação (Phishing, Backup)', topicHint: 'Malware, ransomware e criptografia', aiTool: 'gemini-guided', kind: 'teoria_ativa' },
    { subjectId: 'consumidor', focusTitle: 'Revisão + Quiz CDC (Arts. 18–38)', topicHint: 'Foco nas trocas de prazos e exceções', aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Publicidade Enganosa/Abusiva', topicHint: 'CDC arts. 30–38 (15–20 linhas)', aiTool: 'claude-corretor', kind: 'discursiva' },
  ],
  4: [
    { subjectId: 'rlm', focusTitle: 'Porcentagem, Razão/Proporção e Regra de 3', topicHint: 'Problemas rápidos no estilo Avalia', aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'etica', focusTitle: 'Lei Anticorrupção (12.846/13)', topicHint: 'Resp. objetiva PJ e acordo de leniência', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Internet, Navegadores, E-mail e Nuvem', topicHint: 'Questões rápidas de fixação', aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'portugues', focusTitle: 'Questões de Concordância e Sintaxe', topicHint: 'Revisar pegadinhas no Claude Learning', aiTool: 'claude-learning', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Práticas e Cláusulas Abusivas', topicHint: 'CDC arts. 39–54 (15–20 linhas)', aiTool: 'claude-corretor', kind: 'discursiva' },
  ],
  5: [
    { subjectId: 'rlm', focusTitle: 'Sequências, Conjuntos e Probabilidade', topicHint: 'Exercícios práticos passo a passo', aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'etica', focusTitle: 'Abuso de Autoridade (Lei 13.869/19)', topicHint: 'Dolo específico e fiscalização', aiTool: 'gemini-notebook', kind: 'teoria_ativa' },
    { subjectId: 'informatica', focusTitle: 'Bateria Mista de Informática (20q)', topicHint: 'Excel + Segurança + Windows', aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Superendividamento', topicHint: 'Lei 14.181/2021 (15–20 linhas)', aiTool: 'claude-corretor', kind: 'discursiva' },
    { subjectId: 'consumidor', focusTitle: 'Revisão Espaçada D+7 + Erros da Semana', topicHint: 'Gerar quiz dos erros no Gemini Notebook', aiTool: 'gemini-notebook', kind: 'revisao' },
  ],
  6: [
    { subjectId: 'rlm', focusTitle: 'Bateria Mista RLM (Instituto Avalia)', topicHint: '15 questões cronometradas', aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'etica', focusTitle: 'Bateria Mista: Ética + 4 Leis (25q)', topicHint: '8.429, 12.846, 13.869 e CP', aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'informatica', focusTitle: 'Revisão de Erros de Informática', topicHint: 'Atalhos, fórmulas e ameaças', aiTool: 'gemini-guided', kind: 'revisao' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Sanções e Proc. Adm. PROCON', topicHint: 'CDC art. 56 + Dec. 2.181/97', aiTool: 'claude-corretor', kind: 'discursiva' },
    { subjectId: 'publico', focusTitle: 'Revisão D+7 Direito Público + Erros', topicHint: 'Flashcards + quiz rápido', aiTool: 'gemini-notebook', kind: 'revisao' },
  ],
  7: [
    { subjectId: 'etica', focusTitle: 'Lei Seca Flash: Improbidade e Abuso', topicHint: 'Prazos, sanções e dolo específico', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'rlm', focusTitle: 'Equivalências e Negação — Só Erros', topicHint: 'Garantir 4/5 ou 5/5 na prova!', aiTool: 'gemini-guided', kind: 'revisao' },
    { subjectId: 'informatica', focusTitle: 'Segurança + Excel — Só Erros', topicHint: 'Garantir 4/5 ou 5/5 na prova!', aiTool: 'gemini-guided', kind: 'revisao' },
    { subjectId: 'discursiva', focusTitle: 'Estudo de Caso: Comércio Eletrônico', topicHint: 'Decreto 7.962/13 + arrependimento', aiTool: 'claude-corretor', kind: 'discursiva' },
    { subjectId: 'privado', focusTitle: 'Quiz de Erros — Direito Privado', topicHint: 'Foco em contratos e desconsideração', aiTool: 'gemini-notebook', kind: 'revisao' },
  ],
  8: [
    { subjectId: 'etica', focusTitle: 'Quiz Relâmpago: Crimes Adm. e Anticorrupção', topicHint: 'Troca de verbos típicos de banca', aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'rlm', focusTitle: 'Mini-Simulado RLM (10 questões / 25 min)', topicHint: 'Praticar velocidade de resolução', aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'informatica', focusTitle: 'Mini-Simulado Informática (10 questões)', topicHint: 'Praticar pegadinhas de conceitos', aiTool: 'gemini-guided', kind: 'questoes' },
    { subjectId: 'consumidor', focusTitle: 'Audio Overview + Flashcards Difíceis', topicHint: 'Fixação de exceções e prazos', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'discursiva', focusTitle: 'Reescrita dos 3 Maiores Erros de Discursiva', topicHint: 'Comparar com versões modelo de 18 linhas', aiTool: 'claude-corretor', kind: 'revisao' },
  ],
  9: [
    { subjectId: 'etica', focusTitle: 'Revisão Flash: 4 Leis de Ética/Adm.', topicHint: 'Flashcards de prazos e tipos penais', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'rlm', focusTitle: 'Folha de Fórmulas e Regras de RLM', topicHint: 'Tabela-verdade, De Morgan e regra de 3', aiTool: 'gemini-canvas', kind: 'revisao' },
    { subjectId: 'informatica', focusTitle: 'Revisão Flash de Segurança e Fórmulas', topicHint: 'O que não pode esquecer no domingo', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'consumidor', focusTitle: 'Bateria Mista de Pontos Fracos (25q)', topicHint: 'Atacar os últimos pontos vulneráveis', aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'portugues', focusTitle: 'Revisão Rápida de Vírgula, Crase e Regência', topicHint: 'Apoia objetiva e discursiva!', aiTool: 'claude-learning', kind: 'revisao' },
  ],
  10: [
    { subjectId: 'etica', focusTitle: 'Check Final: Prazos de Improbidade e Crimes', topicHint: 'Leitura leve + flashcards', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'rlm', focusTitle: '5 Questões de Confiança + Revisão Visual', topicHint: 'Sem estresse — manter ritmo', aiTool: 'gemini-guided', kind: 'revisao' },
    { subjectId: 'informatica', focusTitle: '5 Questões de Confiança + Segurança', topicHint: 'Sem estresse — manter ritmo', aiTool: 'gemini-guided', kind: 'revisao' },
    { subjectId: 'discursiva', focusTitle: 'Esqueleto Mental dos 3 Estudos de Caso', topicHint: 'Rever estrutura: tese → artigo → solução', aiTool: 'claude-corretor', kind: 'revisao' },
    { subjectId: 'consumidor', focusTitle: 'Conferir Local de Prova, Caneta e Logística', topicHint: 'Vitória-ES, tarde de 14/03. Dormir cedo!', aiTool: 'claude-estrategista', kind: 'descanso' },
  ],
};

// Weekend Plan (Sat & Sun 07:00–09:30 = 150 min — depois praia livre!)
const WEEKEND_PLAN: Record<number, [SlotTemplate, SlotTemplate]> = {
  1: [
    { subjectId: 'consumidor', focusTitle: 'Setup de IAs + Revisão Geral Semana 1', topicHint: 'Subir fontes no Notebook + 25q mistas', aiTool: 'gemini-notebook', kind: 'revisao' },
    { subjectId: 'consumidor', focusTitle: 'Diagnóstico + Ajuste Semana 2 (Praia às 09h30!)', topicHint: 'Flashcards + planejamento no Claude Estrategista', aiTool: 'claude-estrategista', secondaryTool: 'gemini-notebook', kind: 'revisao' },
  ],
  2: [
    { subjectId: 'consumidor', focusTitle: 'Bateria Semanal: Consumidor + Público (35q)', topicHint: 'Ritmo de prova + Caderno de Erros', aiTool: 'gemini-notebook', kind: 'questoes' },
    { subjectId: 'discursiva', focusTitle: 'Treino Duplo: 2 Estudos de Caso + Correção', topicHint: '15–20 linhas cada + ajuste no Estrategista', aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'discursiva' },
  ],
  3: [
    { subjectId: 'portugues', focusTitle: 'Mini-Simulado Objetivo (35 questões mistas)', topicHint: 'Consumidor, Público, Privado e Português', aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: 'Revisão Semanal + 1 Estudo de Caso + Áudio', topicHint: 'Gerar Audio Overview para ouvir na praia!', aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'discursiva' },
  ],
  4: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Fase 1 (50 questões)', topicHint: 'Medir evolução real após 1 mês', aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: 'Simulado: 2 Estudos de Caso Cronometrados', topicHint: 'Correção rigorosa /20 + Plano Fase 2', aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado' },
  ],
  5: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Completo (70q — Parte 1)', topicHint: 'Cronometrar sem consulta — 50 a 70 questões', aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: 'Simulado Discursivo (3 Estudos de Caso!)', topicHint: 'Formato real da prova: 15–20 linhas cada', aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado' },
  ],
  6: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Completo #2 (70 questões)', topicHint: 'Progresso em relação ao #1 + erros', aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: 'Simulado Discursivo #2 (3 Estudos de Caso)', topicHint: 'Superendividamento, e-commerce e sanções', aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado' },
  ],
  7: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Completo #3 (70 questões)', topicHint: 'Foco em tempo + zerar erros bobos', aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: 'Simulado Discursivo #3 (3 Estudos de Caso)', topicHint: 'Correção rigorosa + ajuste Reta Final', aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado' },
  ],
  8: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Objetivo Completo #4 (70 questões)', topicHint: 'Consolidar acima de 75% de acerto', aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: 'Simulado Discursivo #4 (3 Estudos de Caso)', topicHint: 'Chegar na média 16+/20 em cada caso', aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado' },
  ],
  9: [
    { subjectId: 'consumidor', focusTitle: 'Simulado Final Completo #5 (70 questões)', topicHint: 'Último teste pesado antes da semana da prova', aiTool: 'gemini-notebook', kind: 'simulado' },
    { subjectId: 'discursiva', focusTitle: 'Simulado Discursivo Final #5 (3 Casos)', topicHint: 'Revisar apenas Caderno de Erros à frente', aiTool: 'claude-corretor', secondaryTool: 'claude-estrategista', kind: 'simulado' },
  ],
  10: [
    { subjectId: 'consumidor', focusTitle: 'Véspera Leve: Revisão de Flashcards e Prazos', topicHint: 'Parar às 09h30! Praia, hidratação e calma.', aiTool: 'gemini-notebook', kind: 'descanso' },
    { subjectId: 'discursiva', focusTitle: 'DIA DA PROVA — PROCON-ES (Tarde, Vitória-ES)', topicHint: 'Manhã tranquila. Você fez o trabalho duro!', aiTool: 'claude-estrategista', kind: 'descanso' },
  ],
};

export function generateInitialSchedule(): StudyBlock[] {
  const blocks: StudyBlock[] = [];
  const start = '2027-01-04'; // Monday

  for (let week = 1; week <= 10; week++) {
    const phase: 1 | 2 | 3 = week <= 4 ? 1 : week <= 8 ? 2 : 3;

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
        aiTool: morning.aiTool,
        secondaryTool: morning.secondaryTool,
        methodSteps: STEPS_BY_KIND[morning.kind],
        kind: morning.kind,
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
        aiTool: evening.aiTool,
        secondaryTool: evening.secondaryTool,
        methodSteps: STEPS_BY_KIND[evening.kind].slice(0, 3),
        kind: evening.kind,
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
        aiTool: wk.aiTool,
        secondaryTool: wk.secondaryTool,
        methodSteps: STEPS_BY_KIND[wk.kind],
        kind: wk.kind,
        status: 'pendente',
      });
    }
  }

  return blocks;
}
