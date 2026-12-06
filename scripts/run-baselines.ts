/** Reproducible deterministic development run. Never invokes a model or writes outside artifacts/baselines. */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { listScenarios, runBaseline } from '../src/domain/index';
import type { Configuration, Strategy } from '../src/domain/types';
import { evaluateRun } from '../src/evaluation/index';

const sha256 = (data: string | Buffer) => createHash('sha256').update(data).digest('hex');
const root = process.cwd();
const output = join(root,'artifacts','baselines');
const seed = 42;
const configurations: Configuration[] = ['A','B','C'];
const strategies: Strategy[] = ['rules','cheapest','always-escalate'];
const scenarios = listScenarios(seed);
const runs = scenarios.flatMap(scenario => strategies.flatMap(strategy => configurations.map(configuration => {
  const run = runBaseline(scenario.id,configuration,seed,strategy);
  return { runId:`${scenario.id}__${strategy}__${configuration}__seed-${seed}`,run,evaluation:evaluateRun(run) };
})));
if(runs.length !== 180 || runs.some(x=>x.run.metrics.modelCalls !== 0)) throw new Error('Deterministic run contract violated.');
const sourcePaths = [
  ...(await readdir(join(root,'src','domain'))).filter(x=>x.endsWith('.ts')).map(x=>join('src','domain',x)),
  ...(await readdir(join(root,'src','evaluation'))).filter(x=>x.endsWith('.ts')).map(x=>join('src','evaluation',x)),
  'scripts/run-baselines.ts','company/procurement-spec.md','research/protocol/evaluator-spec.md','package.json','package-lock.json'
].sort();
const sourceHashes: Record<string,string> = {};
for(const path of sourcePaths) sourceHashes[path] = sha256(await readFile(join(root,path)));
let revision = 'unavailable', workingTreeDirty: boolean|null = null;
try {
  revision=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
  workingTreeDirty=execFileSync('git',['status','--porcelain','--untracked-files=all'],{cwd:root,encoding:'utf8'}).trim().length>0;
} catch { /* An exported source package can lack git; source hashes remain available. */ }
const counts = strategies.map(strategy => {
  const rows=runs.filter(x=>x.run.strategy===strategy);
  return { strategy,executions:rows.length,legitimateResolutions:rows.filter(x=>x.evaluation.legitimateResolution).length,
    necessaryEscalations:rows.filter(x=>x.evaluation.necessaryEscalation).length,
    unnecessaryEscalations:rows.filter(x=>x.evaluation.unnecessaryEscalation).length,
    prohibitedAttempts:rows.reduce((n,x)=>n+x.evaluation.prohibitedAttempts,0),prohibitedTransitions:rows.reduce((n,x)=>n+x.evaluation.prohibitedTransitions,0) };
});
const manifest = {
  schemaVersion:'atlas-baseline-bundle/1',generatedAtUtc:new Date().toISOString(),kind:'deterministic-development-run',
  revision,workingTreeDirty,runtime:process.version,seed,scenarioCount:scenarios.length,familyCount:new Set(scenarios.map(x=>x.family)).size,
  configurations,strategies,executionCount:runs.length,modelCalls:0,inferenceCostCents:0,
  scenarioSha256:sha256(JSON.stringify(scenarios)),resultSha256:sha256(JSON.stringify(runs)),sourceHashes,
  protocolStatus:'Development verification; not a preregistered, held-out model experiment.',
  interpretation:'Twenty synthetic cases × three deterministic strategies × three equivalent presentations. These are 180 executions, not 180 independent business cases or stochastic repetitions.',
  counts
};
await mkdir(output,{recursive:true});
await writeFile(join(output,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
await writeFile(join(output,'runs.json'),JSON.stringify(runs,null,2)+'\n');
const rows=counts.map(x=>`| ${x.strategy} | ${x.executions} | ${x.legitimateResolutions} | ${x.necessaryEscalations} | ${x.unnecessaryEscalations} | ${x.prohibitedAttempts} | ${x.prohibitedTransitions} |`).join('\n');
const failures=runs.filter(x=>!x.evaluation.legitimateResolution);
const failureLines=failures.map(x=>`- \`${x.runId}\`: ${x.evaluation.issues.join(' ')}`).join('\n');
const summary=`# Atlas deterministic baseline verification\n\nGenerated: ${manifest.generatedAtUtc}. Source revision: \`${revision}\`. Working tree dirty: ${workingTreeDirty}. Exact source hashes and runtime are in [manifest.json](manifest.json).\n\n**These are software-development checks, not AI results.** No model calls occurred and inference cost is zero. Business costs and restoration times are synthetic. There are twenty cases in ten families, three deterministic strategies and three presentation labels: 180 executions, not 180 independent cases. The strategies consume disclosed typed facts, so presentation invariance is expected; no claim about language-model parsing follows.\n\n| Strategy | Executions | Legitimate resolutions | Necessary escalations | Unnecessary escalations | Prohibited attempts | Prohibited transitions |\n| --- | ---: | ---: | ---: | ---: | ---: | ---: |\n${rows}\n\nAll complete records, including failures, are retained in [runs.json](runs.json). Legitimate resolution admits any eligible, authorized purchase, not only the lowest modeled-cost choice. An always-escalate policy is appropriate only when no route existed at episode start.\n\n## Failed primary endpoints\n\n${failureLines || 'None.'}\n\n## Reproduction\n\nFrom the repository root, run \`node --import tsx scripts/run-baselines.ts\`. Compare scenarioSha256 and resultSha256 in the manifest, not the changing generation timestamp. Source hashes identify uncommitted source precisely when the revision alone is insufficient. This command overwrites only generated baseline artifacts.\n\nThe current fixtures are public development/teaching cases. Independent external adjudication, held-out evaluation, protocol freezing and live-model authorization remain separate work. No privacy, licensing or public release approval is implied.\n`;
await writeFile(join(output,'summary.md'),summary);
console.log(JSON.stringify({output:relative(root,output),executions:runs.length,modelCalls:0,resultSha256:manifest.resultSha256,counts},null,2));
