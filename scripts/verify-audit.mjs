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
export { generateInitialSchedule } from ${JSON.stringify(path.join(root, 'src/data/schedule.ts'))};
`,
);

buildSync({
  entryPoints: [entryFile],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: outFile,
});

const mod = await import(pathToFileURL(outFile).href);
const { INITIAL_TOPICS, SUBJECTS, INITIAL_SETUP_CHECKLIST, generateInitialSchedule } = mod;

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

// Summary by subject
const hoursBySubj = {};
for (const b of blocks) {
  hoursBySubj[b.subjectId] = (hoursBySubj[b.subjectId] ?? 0) + b.durationMin;
}

fs.rmSync(tmpDir, { recursive: true, force: true });

console.log(`Topics: ${INITIAL_TOPICS.length} | Covered: ${coveredTopics.size}/${uniqueTopicIds.size}`);
console.log(`Blocks: ${blocks.length} | Total time: ${totalMin / 60}h | Date range: ${blocks[0].date} .. ${blocks[blocks.length - 1].date}`);
console.log('Hours by subject:', Object.fromEntries(Object.entries(hoursBySubj).map(([k, v]) => [k, `${(v / 60).toFixed(2)}h`])));

if (failures.length > 0) {
  console.error('\nAUDIT VERIFICATION FAILED:');
  for (const f of failures) console.error(' - ' + f);
  process.exit(1);
}
console.log('\nALL AUDIT CHECKS PASSED!');
