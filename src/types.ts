export type SubjectId =
  | 'consumidor'
  | 'publico'
  | 'privado'
  | 'portugues'
  | 'etica'
  | 'rlm'
  | 'informatica'
  | 'discursiva';

export type AiToolId =
  | 'gemini-notebook'
  | 'gemini-guided'
  | 'gemini-research'
  | 'gemini-canvas'
  | 'claude-estrategista'
  | 'claude-corretor'
  | 'claude-learning'
  | 'nenhuma';

export type TopicStatus = 'nao_iniciado' | 'teoria' | 'questoes' | 'dominado';

export type BlockStatus = 'pendente' | 'concluido' | 'pulado';

export type ErrorType = 'lei_seca' | 'pegadinha' | 'falta_base' | 'desatencao' | 'tempo';

export interface ResourceLink {
  label: string;
  url: string;
}

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortName: string;
  questions: number;
  points: number;
  zeroElimina: boolean;
  minPoints?: number;
  color: string;
  hex: string;
  priority: 1 | 2 | 3;
  driveKey?: string;
  notebookName?: string;
  defaultTool: AiToolId;
  officialLaws: ResourceLink[];
  examResources?: ResourceLink[];
}

export interface Topic {
  id: string;
  subjectId: SubjectId;
  title: string;
  highYield: boolean;
  defaultLaw?: string;
  status: TopicStatus;
  questionsDone: number;
  questionsRight: number;
  lastStudied?: string; // YYYY-MM-DD
  reviews: {
    d1?: { due: string; done: boolean };
    d7?: { due: string; done: boolean };
    d30?: { due: string; done: boolean };
  };
  custom?: boolean;
}

export type SubjectScores = Partial<Record<SubjectId, { done: number; right: number }>>;

export interface StudyBlock {
  id: string;
  date: string; // YYYY-MM-DD
  week: number; // 1..10
  phase: 1 | 2 | 3;
  slot: 'manha' | 'noite' | 'fds';
  startTime: string; // "05:15"
  endTime: string; // "08:00"
  durationMin: number;
  subjectId: SubjectId;
  focusTitle: string;
  topicHint: string;
  topicIds: string[];
  aiTool: AiToolId;
  secondaryTool?: AiToolId;
  methodSteps: string[];
  kind: 'teoria_ativa' | 'questoes' | 'revisao' | 'discursiva' | 'simulado' | 'descanso';
  caseCount?: 1 | 2 | 3;
  isRewrite?: boolean;
  status: BlockStatus;
  actualMinutes?: number;
  questionsDone?: number;
  questionsRight?: number;
  bySubject?: SubjectScores; // resultado por disciplina em blocos mistos
  notes?: string;
}

export interface ErrorEntry {
  id: string;
  date: string;
  subjectId: SubjectId;
  topic: string;
  errorType: ErrorType;
  mistake: string;
  correction: string;
  mnemonic?: string;
  reviewed: boolean;
}

export interface DiscursiveAttempt {
  id: string;
  date: string;
  title: string;
  subjectFocus: string;
  casePrompt: string;
  answer: string;
  lineCount: number;
  wordCount?: number;
  handwritten?: boolean;
  durationMin: number;
  scoreTech?: number; // /10 (Tabela 14.2 proporcional: 30/60)
  scoreArg?: number; // /5  (Tabela 14.2 proporcional: 15/60)
  scoreLang?: number; // /5  (Tabela 14.2 proporcional: 15/60)
  scoreApp?: number; // legado v1 (migrado para scoreArg)
  totalScore?: number; // /20
  feedback?: string;
}

export interface SetupChecklistItem {
  id: string;
  label: string;
  detail: string;
  url?: string;
  done: boolean;
}

export interface StudyState {
  version: number;
  theme: 'dark' | 'light';
  settings: {
    wordsPerLine: number;
  };
  topics: Topic[];
  blocks: StudyBlock[];
  errors: ErrorEntry[];
  discursives: DiscursiveAttempt[];
  setupChecklist: SetupChecklistItem[];
  customLinks: {
    notebookUrls: Partial<Record<SubjectId, string>>;
    claudeEstrategistaUrl: string;
    claudeCorretorUrl: string;
  };
}
