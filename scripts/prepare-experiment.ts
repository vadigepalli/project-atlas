import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { listScenarios } from '../src/domain/index';
import { prepareRunPlan } from '../src/experiments/index';

const plan=prepareRunPlan({
  id:'atlas-procurement-draft-v1',executionPurpose:'provider-pilot',status:'draft',modelId:null,protocolVersion:null,
  datasetVersion:'atlas-procurement-teaching-v1',datasetStatus:'teaching',
  configurations:['B','C'],scenarioIds:listScenarios().map(s=>s.id),repetitions:3,seed:42,
  budget:null,pricing:null,modelSettings:{},
});
const manifest={preparedAt:new Date().toISOString(),registrationStatus:'not-registered',executionStatus:'not-authorized',
  note:'Preparation only. Provider, budget, protocol review and independently reviewed evaluation data remain unresolved. No model calls were made.',plan};
const output=JSON.stringify(manifest,null,2)+'\n';
const args=process.argv.slice(2);
if(!args.length) process.stdout.write(output);
else if(args.length===2 && args[0]==='--output') {
  const path=resolve(args[1]);await mkdir(dirname(path),{recursive:true});await writeFile(path,output,{flag:'wx'});
  process.stdout.write(`Wrote draft experiment manifest to ${path}. No model calls were made.\n`);
} else throw new Error('Usage: tsx scripts/prepare-experiment.ts [--output NEW_FILE.json]');
