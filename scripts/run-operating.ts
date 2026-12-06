import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {compareDesigns, episodeScenarios, exportEpisode, replayEpisode, assertEpisodeIntegrity} from '../src/operating/index';

// Reproduce teaching comparisons. This is deliberately separate from the live-study runner.
const output=resolve('output/operating');
mkdirSync(output,{recursive:true});
const comparisons=episodeScenarios.flatMap(s=>(['expedite','economy'] as const).map(policy=>compareDesigns(s.id,policy)));
let episodes=0;
for(const comparison of comparisons)for(const state of comparison.states){
  assertEpisodeIntegrity(state);
  if(state.stage!=='complete'||state.liveModelCalls!==0)throw new Error('Incomplete or incorrectly labeled teaching run.');
  const replay=replayEpisode(exportEpisode(state));
  if(JSON.stringify(replay)!==JSON.stringify(state))throw new Error('Deterministic replay differs.');
  episodes++;
}
const content=JSON.stringify({schemaVersion:'atlas-operating-comparisons/1',status:'synthetic-teaching-calculations-not-model-evidence',liveModelCalls:0,comparisons},null,2)+'\n';
writeFileSync(resolve(output,'comparisons.json'),content);
const sources=['src/operating/index.ts','src/operating/types.ts','src/domain/engine.ts','src/domain/scenarios.ts','company/operating-episode.md','publication/operating-lab.md'];
const manifest={schemaVersion:'atlas-operating-artifacts/1',status:'local-teaching-preview-not-release',sourceRevision:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),workingTreeMayDiffer:true,episodes,comparisons:comparisons.length,liveModelCalls:0,resultSha256:createHash('sha256').update(content).digest('hex'),sourceHashes:Object.fromEntries(sources.map(path=>[path,createHash('sha256').update(readFileSync(path)).digest('hex')]))};
writeFileSync(resolve(output,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');
const rows=comparisons.flatMap(c=>c.states.map(s=>`| ${c.scenarioId} | ${c.policy.includes(': economy')?'economy':'expedite'} | ${s.designId} | ${s.ledger.serviceUnavailableHours} | $${(s.ledger.cashSpentCents/100).toLocaleString('en-US')} | $${(s.ledger.modeledRevenueExposureCents/100).toLocaleString('en-US')} | ${s.ledger.reviewMinutes} | ${s.ledger.openExceptions} |`));
writeFileSync(resolve(output,'comparison-summary.md'),`# Operating-design calculations\n\n${episodes} reproducible deterministic episodes; ${comparisons.length} matched comparisons. Zero live model calls. These are consequences of authored synthetic assumptions, not measured AI or organizational performance. Cash, conditional revenue exposure and assumed effort are separate. Identical purchasing policy is used within each comparison; missing qualification escalates.\n\n| Condition | Common policy | Design | Unavailable hours | Cash outflow | Revenue exposure | Review minutes | Open exceptions |\n| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |\n${rows.join('\n')}\n\nFull decisions, operating states and assumptions: comparisons.json. Source hashes: manifest.json. No winner is inferred from a single column.\n`);
process.stdout.write(`Reproduced ${episodes} teaching episodes in ${comparisons.length} matched comparisons; every export replayed exactly; zero live calls.\nArtifacts: output/operating\n`);
