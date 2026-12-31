import { buildSync } from 'esbuild';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { pathToFileURL } from 'url';

const root = path.resolve(process.cwd());
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'procon-verify-'));
const entryFile = path.join(tmpDir, 'entry.ts');
const outFile = path.join(tmpDir, 'bundle.mjs');

fs.writeFileSync(
  entryFile,
  `export { INITIAL_TOPICS, SUBJECTS, INITIAL_SETUP_CHECKLIST } from ${JSON.stringify(path.join(root, 'src/data/syllabus.ts'))};
export { buildBlockPrompt } from ${JSON.stringify(path.join(root, 'src/data/aiGuides.ts'))};
export { isMixedExam, examVerdict, blockToolUrl } from ${JSON.stringify(path.join(root, 'src/utils/exam.ts'))};
export { weekOfDate } from ${JSON.stringify(path.join(root, 'src/data/schedule.ts'))};
export { migrateState, advanceStatus } from ${JSON.stringify(path.join(root, 'src/store/useStudyStore.ts'))};
export { generateInitialSchedule } from ${JSON.stringify(path.join(root, 'src/data/schedule.ts'))};
export { TOPIC_LESSONS } from ${JSON.stringify(path.join(root, 'src/data/topicLessons.ts'))};
export { STUDY_QUESTIONS } from ${JSON.stringify(path.join(root, 'src/data/questionBank.ts'))};
export { STUDY_FLASHCARDS } from ${JSON.stringify(path.join(root, 'src/data/flashcardsBank.ts'))};
export { PRACTICE_CASES } from ${JSON.stringify(path.join(root, 'src/data/practiceCases.ts'))};
export { POCKET_GUIDES } from ${JSON.stringify(path.join(root, 'src/data/pocketGuides.ts'))};
`,
);

buildSync({
  entryPoints: [entryFile],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: outFile,
  nodePaths: [path.join(root, 'node_modules')],
});

const mod = await import(pathToFileURL(outFile).href);
const { INITIAL_TOPICS, SUBJECTS, INITIAL_SETUP_CHECKLIST, generateInitialSchedule, buildBlockPrompt, migrateState, advanceStatus, isMixedExam, examVerdict, blockToolUrl, weekOfDate, TOPIC_LESSONS, STUDY_QUESTIONS, STUDY_FLASHCARDS, PRACTICE_CASES, POCKET_GUIDES } = mod;

const failures = [];
const assert = (cond, msg) => {
  if (!cond) failures.push(msg);
};

// 1. Check 91 exact topics (63 v1 + 28 new)
assert(INITIAL_TOPICS.length === 91, `Expected 91 topics, got ${INITIAL_TOPICS.length}`);
const topicIds = INITIAL_TOPICS.map((t) => t.id);
const uniqueTopicIds = new Set(topicIds);
assert(uniqueTopicIds.size === INITIAL_TOPICS.length, 'Duplicate topic IDs detected');

const expectedV1 = [
  ...Array.from({ length: 15 }, (_, i) => `c${i + 1}`),
  ...Array.from({ length: 11 }, (_, i) => `p${i + 1}`),
  ...Array.from({ length: 9 }, (_, i) => `pr${i + 1}`),
  ...Array.from({ length: 9 }, (_, i) => `lp${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `et${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `rl${i + 1}`),
  ...Array.from({ length: 4 }, (_, i) => `in${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `d${i + 1}`),
];
const expectedNew = [
  'c16', 'c17', 'c18', 'c19',
  'p12', 'p13', 'p14', 'p15', 'p16', 'p17', 'p18',
  'pr10', 'pr11', 'pr12', 'pr13',
  'lp10', 'lp11',
  'rl6', 'rl7', 'rl8', 'rl9',
  'in5', 'in6', 'in7',
  'et6', 'et7',
  'd6', 'd7',
];
for (const id of [...expectedV1, ...expectedNew]) {
  assert(uniqueTopicIds.has(id), `Missing expected topic ID: ${id}`);
}

// 2. Check 120 blocks & 250h total & zero orphan topics
const blocks = generateInitialSchedule();
assert(blocks.length === 120, `Expected 120 blocks, got ${blocks.length}`);
assert(blocks[0].date === '2027-01-04', `Expected first date 2027-01-04, got ${blocks[0].date}`);
assert(blocks[blocks.length - 1].date === '2027-03-14', `Expected last date 2027-03-14, got ${blocks[blocks.length - 1].date}`);
const totalMin = blocks.reduce((acc, b) => acc + b.durationMin, 0);
assert(totalMin === 15000, `Expected 15000 total minutes (250h), got ${totalMin}`);

const coveredTopics = new Set();
for (const b of blocks) {
  for (const tid of b.topicIds) {
    assert(uniqueTopicIds.has(tid), `Block ${b.id} references unknown topicId: ${tid}`);
    coveredTopics.add(tid);
  }
}
for (const tid of uniqueTopicIds) {
  assert(coveredTopics.has(tid), `ORPHAN TOPIC (no block assigned): ${tid}`);
}

// 3. Check methodSteps minutes match durationMin for every non-descanso block
for (const b of blocks) {
  if (b.kind === 'descanso') continue;
  let sum = 0;
  let matched = 0;
  for (const step of b.methodSteps) {
    const m = step.match(/^(\d+)\s*min\b/i);
    if (m) {
      sum += Number(m[1]);
      matched++;
    }
  }
  assert(
    matched === b.methodSteps.length && sum === b.durationMin,
    `Block ${b.id} (${b.slot}/${b.kind}): step sum=${sum}min (${matched}/${b.methodSteps.length} matched) !== durationMin=${b.durationMin}`,
  );
}

// 4. Check no officialLaws contains "Provas Instituto Avalia"
for (const [sid, meta] of Object.entries(SUBJECTS)) {
  for (const law of meta.officialLaws) {
    assert(
      !/provas instituto avalia/i.test(law.label),
      `Subject ${sid} has exam bank inside officialLaws: ${law.label}`,
    );
  }
}

// 5. Check setup checklist s1..s9
assert(INITIAL_SETUP_CHECKLIST.length === 9, `Expected 9 setup checklist items, got ${INITIAL_SETUP_CHECKLIST.length}`);

// 6. Prompts: quantidade, tipo e trava antialucinação coerentes com o bloco
for (const b of blocks) {
  const pr = buildBlockPrompt(SUBJECTS[b.subjectId].name, b, 9);
  const stated = `${b.focusTitle} ${b.topicHint}`.match(/(\d+)\s*(?:quest(?:ões|ão)|q\b)/i);
  if (b.kind === 'questoes' || (b.kind === 'simulado' && b.subjectId !== 'discursiva')) {
    if (stated && stated[1] !== '70') assert(pr.includes(`de ${stated[1]} questões`), `${b.id}: prompt não pede ${stated[1]} questões`);
    if (stated?.[1] === '70') assert(pr.includes('Consumidor 20, Direito Público 15'), `${b.id}: simulado 70q sem composição`);
    assert(/gabarito/.test(pr), `${b.id}: bateria sem retenção de gabarito`);
  }
  if (b.kind === 'revisao') assert(!pr.includes('do zero até'), `${b.id}: revisão com prompt de aula do zero`);
  if (b.kind === 'revisao' && b.subjectId === 'discursiva') assert(!pr.includes('Gere '), `${b.id}: revisão gera caso novo`);
  if (b.caseCount && b.aiTool === 'claude-corretor' && !b.isRewrite) assert(pr.includes(`Gere ${b.caseCount} `), `${b.id}: nº de casos`);
  if (b.kind === 'questoes') for (const id of b.topicIds) assert(pr.includes(`- ${id}: `), `${b.id}: prompt sem o título de ${id}`);
  if (!['nenhuma', 'claude-estrategista'].includes(b.aiTool)) assert(/REGRAS DE (FONTE|CONFERÊNCIA)/.test(pr), `${b.id}: prompt sem trava`);
}

// 7. Migração v1 -> v3 preserva o progresso
const v1 = {
  version: 1,
  theme: 'light',
  topics: [
    { id: 'c1', subjectId: 'consumidor', title: 'antigo', status: 'questoes', questionsDone: 10, questionsRight: 7, reviews: { d1: { due: '2027-01-05', done: true } } },
    { id: 'custom-1', subjectId: 'etica', title: 'Meu tópico', status: 'teoria', questionsDone: 0, questionsRight: 0, reviews: {}, custom: true },
  ],
  blocks: [{ id: 'b-2027-01-04-m', date: '2027-01-05', status: 'concluido', actualMinutes: 150, notes: 'n' }],
  errors: [{ id: 'e1' }],
  discursives: [{ id: 'd', scoreTech: 9, scoreApp: 3, scoreLang: 4, totalScore: 16 }],
  setupChecklist: [{ id: 's3', done: true }, { id: 's6', done: true }],
  customLinks: { notebookUrls: { etica: 'x' } },
};
const m = migrateState(v1);
const mc1 = m.topics.find((t) => t.id === 'c1');
const mb = m.blocks.find((b) => b.id === 'b-2027-01-04-m');
assert(m.version === 3 && m.topics.length === 92 && m.blocks.length === 120, 'migração: contagens');
assert(mc1.status === 'questoes' && mc1.questionsRight === 7 && mc1.reviews.d1.done && mc1.title !== 'antigo', 'migração: tópico');
assert(m.topics.some((t) => t.id === 'custom-1'), 'migração: tópico personalizado');
assert(mb.status === 'concluido' && mb.actualMinutes === 150 && mb.notes === 'n' && mb.date === '2027-01-05', 'migração: bloco');
assert(m.discursives[0].scoreArg === 3 && m.errors.length === 1 && m.customLinks.notebookUrls.etica === 'x', 'migração: histórico');
assert(m.setupChecklist.find((s) => s.id === 's3').done && !m.setupChecklist.find((s) => s.id === 's6').done, 'migração: checklist');
assert(JSON.stringify(migrateState(m)) === JSON.stringify(m), 'migração: não é idempotente');

// 8. Semana derivada da data, avanço de status e simulado misto
for (const b of blocks) assert(weekOfDate(b.date) === b.week, `${b.id}: semana`);
const moved = migrateState({ ...m, blocks: m.blocks.map((b) => (b.id === 'b-2027-01-04-m' ? { ...b, date: '2027-02-10' } : b)) });
const mv = moved.blocks.find((b) => b.id === 'b-2027-01-04-m');
assert(mv.week === 6 && mv.phase === 2, 'remarcação: semana/fase');
assert(advanceStatus('dominado', 'teoria') === 'dominado' && advanceStatus('teoria', 'questoes') === 'questoes', 'status rebaixado');
assert(blocks.filter(isMixedExam).length === 9, `mistos: ${blocks.filter(isMixedExam).map((b) => b.id)}`);
const full = blocks.find((b) => b.id === 'b-2027-02-06-f');
const mk = (r) => ({ ...full, bySubject: Object.fromEntries(Object.entries({ portugues: 10, rlm: 5, informatica: 5, etica: 5, consumidor: 20, publico: 15, privado: 10 }).map(([k, d]) => [k, { done: d, right: r[k] ?? Math.ceil(d / 2) }])) });
assert(examVerdict(mk({})).ok, 'corte: aprovado');
assert(!examVerdict(mk({ portugues: 0, consumidor: 20 })).ok, 'corte: zerou Português');
assert(!examVerdict(mk({ consumidor: 1 })).ok, 'corte: abaixo de 35');
const kept = migrateState({ ...m, blocks: m.blocks.map((b) => (b.id === full.id ? mk({}) : b)) });
assert(kept.blocks.find((b) => b.id === full.id).bySubject.consumidor.right === 10, 'placar por disciplina perdido ao recarregar');

// 9. Registro inválido é corrigido, preparação não é remarcada e link inválido não é usado
assert(m.errors[0].subjectId === 'consumidor' && /^\d{4}-\d{2}-\d{2}$/.test(m.errors[0].date), 'registro inválido não corrigido');
assert(m.setupChecklist.find((s) => s.id === 's4').done, 'preparação concluída não marcada');
const unticked = migrateState({ ...m, setupChecklist: m.setupChecklist.map((s) => ({ ...s, done: false })) });
assert(unticked.setupChecklist.every((s) => !s.done), 'desmarcar item não persiste');
const nb = blocks.find((b) => b.aiTool === 'gemini-notebook' && !isMixedExam(b));
const linkFor = (u) => blockToolUrl(nb, { notebookUrls: { [nb.subjectId]: u } });
assert(linkFor('https://notebooklm.google.com/notebook/abc').endsWith('/abc'), 'link do caderno ignorado');
assert(linkFor('notebooklm.google.com/x') === 'https://notebooklm.google.com', 'link inválido usado');

// 10. Native Study Workstation databases integrity
for (const tid of uniqueTopicIds) {
  const l = TOPIC_LESSONS[tid];
  assert(Boolean(l), `TOPIC_LESSONS missing topicId: ${tid}`);
  if (l) {
    assert(typeof l.legalBasis === 'string' && l.legalBasis.trim().length > 0, `TOPIC_LESSONS[${tid}] empty legalBasis`);
    assert(Array.isArray(l.summaryBullets) && l.summaryBullets.length >= 3, `TOPIC_LESSONS[${tid}] needs >= 3 summaryBullets`);
    assert(typeof l.examTrap === 'string' && l.examTrap.trim().length > 0, `TOPIC_LESSONS[${tid}] empty examTrap`);
  }
}

assert(STUDY_QUESTIONS.length >= 105, `Expected >= 105 questions, got ${STUDY_QUESTIONS.length}`);
const qBySubj = {};
const seenQIds = new Set();
for (const q of STUDY_QUESTIONS) {
  assert(!seenQIds.has(q.id), `Duplicate question id: ${q.id}`);
  seenQIds.add(q.id);
  assert(Array.isArray(q.options) && q.options.length === 5, `Question ${q.id} must have 5 options`);
  assert(Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex <= 4, `Question ${q.id} invalid correctIndex`);
  assert(typeof q.explanation === 'string' && q.explanation.trim().length > 0, `Question ${q.id} empty explanation`);
  assert(uniqueTopicIds.has(q.topicId), `Question ${q.id} unknown topicId: ${q.topicId}`);
  assert(Boolean(SUBJECTS[q.subjectId]), `Question ${q.id} unknown subjectId: ${q.subjectId}`);
  qBySubj[q.subjectId] = (qBySubj[q.subjectId] ?? 0) + 1;
}
const objectiveSubjects = ['portugues', 'consumidor', 'publico', 'privado', 'etica', 'rlm', 'informatica'];
for (const sid of objectiveSubjects) {
  assert((qBySubj[sid] ?? 0) >= 10, `Subject ${sid} has fewer than 10 questions (${qBySubj[sid] ?? 0})`);
}

assert(STUDY_FLASHCARDS.length >= 91, `Expected >= 91 flashcards, got ${STUDY_FLASHCARDS.length}`);
const fcSubjs = new Set(STUDY_FLASHCARDS.map((f) => f.subjectId));
for (const sid of Object.keys(SUBJECTS)) {
  assert(fcSubjs.has(sid), `STUDY_FLASHCARDS missing subjectId: ${sid}`);
}

assert(PRACTICE_CASES.length >= 10, `Expected >= 10 practice cases, got ${PRACTICE_CASES.length}`);
const caseAreas = new Set(PRACTICE_CASES.map((c) => c.area));
for (const d of ['Consumidor', 'Direito Público', 'Direito Privado']) {
  assert(caseAreas.has(d), `PRACTICE_CASES missing area: ${d}`);
}

const ptGuides = POCKET_GUIDES.filter((g) => g.subjectId === 'portugues');
assert(ptGuides.length >= 8, `Expected >= 8 Portuguese pocket guides, got ${ptGuides.length}`);

// Summary by subject
const hoursBySubj = {};
for (const b of blocks) {
  hoursBySubj[b.subjectId] = (hoursBySubj[b.subjectId] ?? 0) + b.durationMin;
}

fs.rmSync(tmpDir, { recursive: true, force: true });

console.log(`Topics: ${INITIAL_TOPICS.length} | Covered: ${coveredTopics.size}/${uniqueTopicIds.size}`);
console.log(`Blocks: ${blocks.length} | Total time: ${totalMin / 60}h | Date range: ${blocks[0].date} .. ${blocks[blocks.length - 1].date}`);
console.log(`Workstation DB: ${Object.keys(TOPIC_LESSONS).length} lessons | ${STUDY_QUESTIONS.length} questions | ${STUDY_FLASHCARDS.length} flashcards | ${PRACTICE_CASES.length} cases | ${POCKET_GUIDES.length} pocket guides (${ptGuides.length} PT)`);
console.log('Questions by subject:', qBySubj);
console.log('Hours by subject:', Object.fromEntries(Object.entries(hoursBySubj).map(([k, v]) => [k, `${(v / 60).toFixed(2)}h`])));

if (failures.length > 0) {
  console.error('\nAUDIT VERIFICATION FAILED:');
  for (const f of failures) console.error(' - ' + f);
  process.exit(1);
}
console.log('\nALL AUDIT CHECKS PASSED!');
