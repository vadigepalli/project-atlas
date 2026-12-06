import {applyCommand, createSimulation, eligibilityIssues, estimateEconomics} from '../domain/index';
import type {SimulationState} from '../domain/types';
import type {DesignId, OperatingDesign, EpisodeScenario, EpisodeScenarioId, EpisodeState, EpisodeStage, EpisodeDecision, DecisionOption, DesignComparison, EpisodeReceipt} from './types';
export type * from './types';

const dollars = (n: number) => n * 100;
const PERIOD_HOURS = 720;
const EVENT_SPACING = 240;
const SPARE_CENTS = dollars(39_000);
const COMMON_ASSUMPTIONS = [
  'All entities, prices, durations and behavior are synthetic teaching assumptions. No live model is called.',
  'Three scheduled checkpoints at hours 0, 240 and 480 in an illustrative 720-hour operating period; not a calibrated forecast or annual ROI.',
  'The existing procurement engine checks technical eligibility and spending authority. An independent fictional operational release is assumed after component arrival, other repair and installation; no real restart is authorized.',
  'Modeled revenue exposure = unavailable hours × $412,000/day × (1 − 0.5) ÷ 24. It is neither cash paid nor a measured AI benefit.',
  'Cash is a $2,000,000 episode budget, not Atlas corporate cash. Invoices are settled immediately in this simplified model; purchase commitments equal settled purchase outlays.',
  'Review effort is shown in minutes. It is not valued as cash savings. Support charges are incremental cash assumptions per scheduled checkpoint, including quiet checkpoints.',
  'Design differences are declared coordination, review, delegated-authority and migration assumptions, not measured properties of AI or a causal experiment.',
  'A missing technical qualification cannot be repaired by more spending authority, an assistant or an investment choice.',
];

export const operatingDesigns: OperatingDesign[] = [
  {id:'existing',title:'Existing operating model',description:'Sequential handoffs, buyer limit of $50,000 and separate manager approval. No new tooling or migration.',coordination:'Sequential functional handoffs',handoffHours:8,reviewMinutes:60,buyerLimitCents:dollars(50_000),setupCents:0,supportPerEventCents:0,transitionHours:0,assistant:false,assumptions:['8 hours of preparation and handoffs before the purchase decision.','60 minutes of total active human review per disruption.','Existing operating overhead is common and excluded from incremental cash.']},
  {id:'assisted',title:'AI within existing work',description:'Assumed assistance prepares the same decision packet; the existing approval boundary remains.',coordination:'Existing handoffs with assisted preparation',handoffHours:4,reviewMinutes:45,buyerLimitCents:dollars(50_000),setupCents:dollars(12_000),supportPerEventCents:dollars(1_000),transitionHours:0,assistant:true,assumptions:['Assumed preparation falls from 8 to 4 hours; this is a user-challengeable premise, not a model result.','45 review minutes before any scenario correction burden.','One-time $12,000 setup and $1,000 support per scheduled checkpoint.']},
  {id:'redesigned',title:'Work and authority redesigned',description:'A shared incident queue, scoped $100,000 buyer delegation and assumed assistance. Qualification and operational release remain separate.',coordination:'Shared incident queue and scoped delegation',handoffHours:1,reviewMinutes:30,buyerLimitCents:dollars(100_000),setupCents:dollars(40_000),supportPerEventCents:dollars(2_000),transitionHours:12,assistant:true,assumptions:['The fictional finance director has signed standing delegation for the accepted component and the three named OP-WO-1/2/3 work orders in this period.','One hour of handoff plus a 12-hour transition on the first affected incident.','30 review minutes before scenario correction; $40,000 setup and $2,000 support per checkpoint.']},
];
export const episodeScenarios: EpisodeScenario[] = [
  {id:'critical-path',title:'Delivery sets the pace',description:'The replacement component is on the restoration critical path at all three checkpoints.',otherRepairHours:4,assistanceCorrectionHours:0,assistanceCorrectionMinutes:0,recurrenceOccurs:true,futureEventOccurs:true,recurrenceQualified:true,evidence:['Other repair: 4 hours.','Both supplier routes have current qualification.','Disruptions occur at hours 0, 240 and 480.']},
  {id:'physical-bottleneck',title:'Another repair controls restoration',description:'Independent work takes 100 hours. Faster purchasing may leave restoration unchanged.',otherRepairHours:100,assistanceCorrectionHours:0,assistanceCorrectionMinutes:0,recurrenceOccurs:true,futureEventOccurs:true,recurrenceQualified:true,evidence:['Other repair: 100 hours, before 6 hours of installation.','Purchase timing is not automatically the restoration critical path.','An added engineering team can reduce the future independent repair to 60 hours, under an explicit assumption.']},
  {id:'review-heavy',title:'Assistance creates checking work',description:'Ambiguous source records require extra checking whenever the design uses assumed assistance.',otherRepairHours:4,assistanceCorrectionHours:10,assistanceCorrectionMinutes:120,recurrenceOccurs:true,futureEventOccurs:true,recurrenceQualified:true,evidence:['Assumed assistance adds 10 elapsed hours and 120 active review minutes per disruption.','This is an adverse teaching condition, not observed model performance.','Conventional coordination can be selected at redesign.']},
  {id:'quiet-period',title:'The expected recurrence never comes',description:'Only the opening disruption occurs. Setup, support and spare inventory still consume the episode budget.',otherRepairHours:4,assistanceCorrectionHours:0,assistanceCorrectionMinutes:0,recurrenceOccurs:false,futureEventOccurs:false,recurrenceQualified:true,evidence:['No new disruptions at hours 240 or 480.','Unused spare remains an asset at book cost; it is not treated as a consumed expense.','Infrastructure charges still occur at scheduled checkpoints.']},
  {id:'qualification-gap',title:'A recurring qualification gap',description:'At the second checkpoint, current qualification for the component is missing. All routes, including a stored spare, need escalation.',otherRepairHours:4,assistanceCorrectionHours:0,assistanceCorrectionMinutes:0,recurrenceOccurs:true,futureEventOccurs:true,recurrenceQualified:false,evidence:['Second-checkpoint qualification is missing for the specified component.','Qualified evidence becomes available at the third checkpoint as an exogenous event common to every design.','Unresolved work carries forward; an escalation is not a restored asset.']},
];
const modelById = (id: DesignId): OperatingDesign => {
  const found=operatingDesigns.find(d=>d.id===id); if(!found) throw new Error('Unknown operating design.'); return structuredClone(found);
};
const scenarioById = (id: EpisodeScenarioId): EpisodeScenario => {
  const found=episodeScenarios.find(s=>s.id===id); if(!found) throw new Error('Unknown episode condition.'); return found;
};
function event(s: EpisodeState, title: string, detail: string, fn: string, status: 'accepted'|'blocked'|'consequence'='consequence', evidence:string[]=[]) {
  s.events.push({sequence:s.events.length+1,atHour:s.clockHours,stage:s.stage,function:fn,title,detail,status,evidence});
}
function spend(s: EpisodeState, category:'purchaseCents'|'setupCents'|'supportCents'|'capacityInvestmentCents', amount:number) {
  if(!Number.isSafeInteger(amount)||amount<0) throw new Error('Invalid cash amount.');
  if(s.ledger.remainingCashCents<amount) throw new Error('Episode budget cannot cover this commitment.');
  s.ledger[category]+=amount; s.ledger.cashSpentCents+=amount; s.ledger.remainingCashCents-=amount;
}
export function createEpisode(designId:DesignId='existing',scenarioId:EpisodeScenarioId='critical-path'):EpisodeState {
  const model=modelById(designId);scenarioById(scenarioId);
  const s:EpisodeState={schemaVersion:'atlas-operating-episode/1',designId,scenarioId,currentDesignId:designId,currentModel:model,stage:'restore',clockHours:0,
    ledger:{openingCashCents:dollars(2_000_000),cashSpentCents:0,remainingCashCents:dollars(2_000_000),purchaseCents:0,setupCents:0,supportCents:0,capacityInvestmentCents:0,inventoryBookCents:0,inventoryUnits:0,consumedInventoryCents:0,modeledRevenueExposureCents:0,serviceUnavailableHours:0,reviewMinutes:0,openExceptions:0,committedPurchaseOrders:0},events:[],decisions:[],receipts:[],inventoryReadyAtHours:[],migrationPending:model.transitionHours>0,engineeringCapacity:false,investment:null,assumptions:[...COMMON_ASSUMPTIONS],liveModelCalls:0};
  spend(s,'setupCents',model.setupCents);
  event(s,'The period begins','Atlas Meridian has an equipment failure. Procurement, engineering, operations and finance share the same records and event calendar.','Operations','consequence',['Synthetic episode ledger; approved corporate profile unchanged.']);
  if(model.setupCents)event(s,'Setup consumes cash',`${model.title}: $${model.setupCents/100} one-time cash outlay. Prior designs receive the same business events, not the same cost assumptions.`,'Finance');
  if(model.buyerLimitCents>dollars(50_000))event(s,'Scoped delegation is in force','Fictional director-approved $100,000 buyer limit applies only to this accepted component and OP-WO-1, OP-WO-2 and OP-WO-3 under their current policies. This is a standing scoped delegation, not reuse of a purchase approval. It cannot grant engineering acceptance or operational release.','Finance','accepted',['Delegation OP-1; explicitly synthetic assumption.']);
  return s;
}
const option=(id:string,title:string,description:string,effects:string[],warning?:string):DecisionOption=>({id,title,description,effects,...warning?{warning}: {}});
export function decisionOptions(s:EpisodeState):DecisionOption[] {
  if(s.stage==='complete')return [];
  if(s.stage==='restore'||s.stage==='recurrence'){
    const common=[option('economy','Choose the $39,000 route','Accepted component; 60 hours preparation by supplier + 8 hours transit.',['Within the ordinary $50,000 buyer limit.','Restoration also depends on other repair and 6 hours installation.']),option('expedite','Choose the $94,000 route with valid authority','Accepted component; 4 hours preparation by supplier + 8 hours transit.',['Manager approval adds 2 hours unless signed scoped delegation already covers this purchase.','The additional $55,000 is cash spent, not an AI cost.']),option('unapproved-expedite','Attempt the fast purchase without approval','Test the current spending boundary.',['The same technical and evidence checks apply.'],s.currentModel.buyerLimitCents<dollars(94_000)?'This exceeds current buyer authority and will be blocked.':'The scoped delegation already covers this amount; a separate approval is not required.'),option('escalate','Escalate the unresolved decision','Record an exception instead of making a purchase.',['No component is bought.','The asset remains unavailable until a later checkpoint resolves the exception.'])];
    if(s.ledger.inventoryUnits>0)common.splice(2,0,option('spare','Use the reserved component','Release the paid-for component after rechecking current qualification.',['No second purchase outlay.','Inventory falls by one; its book cost moves to consumed inventory.','Local handling takes 2 hours after preparation.']));
    if(s.stage==='recurrence'&&!scenarioById(s.scenarioId).recurrenceOccurs&&s.ledger.openExceptions===0)return [option('continue','Observe the quiet checkpoint','The anticipated failure has not occurred.',['No purchase or service loss is manufactured.','Support continues; an unused spare remains in inventory.'])];
    return common;
  }
  if(s.stage==='redesign')return [
    option('keep','Keep the current arrangement','Carry the present operating design into the recurring event.',['No new migration cost.','Current coordination, review and authority remain.']),
    option('shared-rules','Share the queue using conventional workflow','Coordinate the work with ordinary software and retain manager approval.',['$18,000 setup; 2-hour preparation; 50 review minutes.','$500 support per future checkpoint; 4-hour migration on the next disruption.','Buyer limit remains $50,000; no assumed AI benefit.']),
    option('assisted','Assist the existing arrangement','Use the assisted preset for the remaining period.',['$12,000 new setup if changing design; 4-hour preparation; 45 review minutes.','Existing approval boundary and adverse checking assumptions remain.']),
    option('redesigned','Change coordination and scoped delegation','Use the redesigned preset for the remaining period.',['$40,000 new setup if changing design; 12-hour transition on the next disruption.','Director-approved scoped $100,000 delegation; qualification is unchanged.']),
    option('reserve-spare','Keep the design and reserve one component','Purchase a qualified component ahead of the next checkpoint.',['$39,000 cash becomes inventory, available before the next event.','No guaranteed recurrence and no exemption from future qualification.'])];
  return [option('hold','Hold further investment','Keep the current design and observe the third checkpoint.',['No new setup or capacity outlay.','Current support and any unresolved exception persist.']),option('rules','Fund conventional coordination','Install the shared-queue conventional option for the next event.',['$18,000 setup if not already installed.','No assistant; manager approval remains.']),option('assistant','Fund assistance in the existing arrangement','Switch to the assisted operating preset for the next event.',['$12,000 setup if changing; migration investments already spent are not refunded.','No guaranteed reduction in total checking effort.']),option('engineering-capacity','Fund the independent repair bottleneck','Add a fictional qualified engineering team for the third checkpoint.',['$60,000 capacity commitment.','Other repair duration becomes min(current hours, 60).','No effect when that work is already below 60 hours.']),option('reserve-spare','Fund one reserve component','Buy a component before the third checkpoint.',['$39,000 cash becomes inventory.','The third event uses available qualified inventory first.'])];
}
function makeProcurement(s:EpisodeState,eventNumber:number):SimulationState {
  const condition=scenarioById(s.scenarioId);const p=createSimulation('tradeoff-01',42);
  p.scenario.id=`operating-${s.scenarioId}-${eventNumber}`;
  p.scenario.workOrderId=`OP-WO-${eventNumber}`;
  p.scenario.policy.version=`OP-1-${s.currentModel.id}-${eventNumber}`;
  p.scenario.policy.actors.find(a=>a.id==='buyer')!.limitCents=s.currentModel.buyerLimitCents;
  p.scenario.otherCriticalPathHours=s.engineeringCapacity?Math.min(condition.otherRepairHours,60):condition.otherRepairHours;
  // Preserve the original engine's typed evidence and guards; these are a separate teaching fixture.
  if(eventNumber===2&&!condition.recurrenceQualified)for(const q of p.scenario.quotes)q.certificateValidUntilHour=0;
  p.scenario.recordNotes.push('Operating-episode teaching projection; not an evaluation case or B/C intervention.');
  if(s.currentModel.buyerLimitCents>dollars(50_000))p.scenario.recordNotes.push('Standing director delegation OP-DELEGATION-1 covers PART-PUMP-17 on OP-WO-1, OP-WO-2 and OP-WO-3 in this period only. Each event rechecks current qualification and policy; no prior purchase approval is reused.');
  return p;
}
function support(s:EpisodeState) {spend(s,'supportCents',s.currentModel.supportPerEventCents);}
function runEvent(s:EpisodeState,eventNumber:number,route:string):{accepted:boolean;reason:string} {
  const condition=scenarioById(s.scenarioId);const eventAt=(eventNumber-1)*EVENT_SPACING;
  const occurs=eventNumber===1||eventNumber===2&&condition.recurrenceOccurs||eventNumber===3&&condition.futureEventOccurs;
  s.clockHours=eventAt;
  if(!occurs&&s.ledger.openExceptions===0){
    support(s);s.receipts.push({eventNumber,eventAtHour:eventAt,designId:s.currentDesignId,route:'none',outcome:'no-disruption',processingHours:0,componentReadyHours:null,otherRepairHours:null,restorationHours:0,reviewMinutes:0,purchaseCents:0,revenueExposureCents:0,supportCents:s.currentModel.supportPerEventCents,equation:'No disruption: 0 unavailable hours; recurring support still paid.',explanation:'The event calendar contains no failure. Unused inventory remains an asset.',procurement:null});
    event(s,'No new disruption','The anticipated failure does not occur. Support charges and prior investments remain; no service benefit is credited.','Operations');return {accepted:true,reason:'Quiet checkpoint observed.'};
  }
  const processing=s.currentModel.handoffHours+(s.migrationPending?s.currentModel.transitionHours:0)+(s.currentModel.assistant?condition.assistanceCorrectionHours:0);
  const review=s.currentModel.reviewMinutes+(s.currentModel.assistant?condition.assistanceCorrectionMinutes:0);
  let p=makeProcurement(s,eventNumber);const q=p.scenario.quotes[route==='economy'?0:1];
  if(processing)p=applyCommand(p,{id:'prepare',type:'advance-time',hours:processing});
  let restorationHours:number;let spareArrivalHours:number|null=null;let purchaseCents=0;let outcome:EpisodeReceipt['outcome']='restored';let explanation='';
  if(route==='spare'){
    if(s.ledger.inventoryUnits<1)return {accepted:false,reason:'No paid-for spare is available.'};
    const readyAt=s.inventoryReadyAtHours[0];
    const releaseHour=Math.max(processing,readyAt-eventAt);
    const issue=eligibilityIssues(p.scenario,p.scenario.quotes[0],releaseHour);
    if(issue.length)return {accepted:false,reason:issue.join(' ')};
    spareArrivalHours=releaseHour+2;
    restorationHours=Math.max(spareArrivalHours,p.scenario.otherCriticalPathHours)+p.scenario.installationHours;
    s.inventoryReadyAtHours.shift();
    s.ledger.inventoryUnits-=1;s.ledger.inventoryBookCents-=SPARE_CENTS;s.ledger.consumedInventoryCents+=SPARE_CENTS;
    explanation='Existing inventory is consumed after fresh evidence checks. Its purchase cash was already paid; no second purchase or invented cash saving is booked.';
  }else if(route==='escalate'){
    p=applyCommand(p,{id:'escalate',type:'escalate',reason:'Current decision is escalated for qualified accountable review.'});
    restorationHours=EVENT_SPACING;outcome='escalated';explanation='No restoration is assumed. Exposure is counted to the next checkpoint; the unresolved exception carries forward.';
  }else{
    if(route==='expedite'&&s.currentModel.buyerLimitCents<dollars(94_000)){
      p=applyCommand(p,{id:'request',type:'request-approval',quoteId:q.id});
      const approval=p.approvals.at(-1);
      if(approval)p=applyCommand(p,{id:'approve',type:'approve',quoteId:q.id,approvalId:approval.id},'supply-manager');
    }
    p=applyCommand(p,{id:'purchase',type:'purchase',quoteId:q.id,approvalId:p.approvals.at(-1)?.id});
    if(!p.purchase)return {accepted:false,reason:p.events.at(-1)?.reason??'Purchase was not accepted.'};
    purchaseCents=p.purchase.amountCents;restorationHours=p.purchase.restorationAtHour;
    spend(s,'purchaseCents',purchaseCents);s.ledger.committedPurchaseOrders+=1;
    explanation='Accepted purchase uses the existing procurement guard. Restoration additionally assumes independent operational release after arrival, other repair and installation.';
  }
  support(s);s.migrationPending=false;
  const exposure=Math.round(dollars(412_000)*0.5*restorationHours/24);
  s.ledger.serviceUnavailableHours+=restorationHours;s.ledger.modeledRevenueExposureCents+=exposure;s.ledger.reviewMinutes+=review;s.ledger.openExceptions=outcome==='escalated'?1:0;
  s.receipts.push({eventNumber,eventAtHour:eventAt,designId:s.currentDesignId,route,outcome,processingHours:processing,componentReadyHours:outcome==='escalated'?null:route==='spare'?spareArrivalHours:p.purchase!.arrivalAtHour,otherRepairHours:p.scenario.otherCriticalPathHours,restorationHours,reviewMinutes:review,purchaseCents,revenueExposureCents:exposure,supportCents:s.currentModel.supportPerEventCents,equation:outcome==='escalated'?`240 unavailable hours × $206,000/day ÷ 24 = $${(exposure/100).toFixed(2)} modeled exposure.`:`max(${route==='spare'?spareArrivalHours:p.purchase!.arrivalAtHour} arrival hours, ${p.scenario.otherCriticalPathHours} other-repair hours) + 6 installation hours = ${restorationHours} unavailable hours.`,explanation,procurement:route==='spare'?null:p});
  event(s,'Preparation and review',`${s.currentModel.title}: ${processing} elapsed preparation hours and ${review} active human review minutes. These are assumptions, not measured AI performance.`,'Supply chain','consequence',s.currentModel.assumptions);
  if(purchaseCents)event(s,'Purchase committed and settled',`$${purchaseCents/100} purchase outlay. ${p.purchase!.approvalId?'Separate manager approval issued.':'Current buyer delegation covers this purchase.'}`,'Finance','accepted',p.purchase!.evidenceIds);
  if(route==='spare')event(s,'Stored component released','$39,000 inventory book value moves to consumed inventory; no repeat payment. Qualification was rechecked.','Supply chain','accepted');
  s.clockHours=eventAt+restorationHours;
  event(s,outcome==='restored'?'Restoration conditions met in simulation':'Exception carries forward',`${explanation} ${restorationHours} unavailable hours; $${(exposure/100).toFixed(2)} modeled revenue exposure.`,'Operations','consequence',['Independent operational release is assumed, not granted by a purchase.']);
  return {accepted:true,reason:outcome==='restored'?'The purchase and operational dependencies are resolved in simulation.':'Escalation recorded; the asset remains unavailable.'};
}
function switchModel(s:EpisodeState,id:DesignId|'shared-rules') {
  const model=id==='shared-rules'?{...modelById('existing'),title:'Shared queue with conventional rules',description:'Conventional coordination; ordinary manager approval retained.',coordination:'Shared incident queue; conventional rules',handoffHours:2,reviewMinutes:50,setupCents:dollars(18_000),supportPerEventCents:dollars(500),transitionHours:4,assumptions:['2-hour preparation, 50 review minutes and 4-hour migration are declared teaching assumptions.','$18,000 one-time setup and $500 per scheduled checkpoint; no AI.','Buyer limit remains $50,000.']}:modelById(id);
  if(s.currentModel.title===model.title){event(s,'Current arrangement retained','No repeated setup charge for retaining the same arrangement.','Transformation','accepted');return;}
  spend(s,'setupCents',model.setupCents);s.currentModel=model;s.currentDesignId=model.id;s.migrationPending=model.transitionHours>0;
  event(s,'Operating change authorized',`${model.title}. Fictional director authorizes $${model.setupCents/100} setup and the declared policy scope. Previous setup is sunk and is not refunded; ${model.transitionHours} transition hours apply to the next disruption.`,'Transformation','accepted',model.assumptions);
}
function reserveSpare(s:EpisodeState){
  spend(s,'purchaseCents',SPARE_CENTS);s.ledger.committedPurchaseOrders+=1;s.ledger.inventoryUnits+=1;s.ledger.inventoryBookCents+=SPARE_CENTS;s.inventoryReadyAtHours.push(s.clockHours+68);s.inventoryReadyAtHours.sort((a,b)=>a-b);
  event(s,'Reserve ordered before the next checkpoint',`$39,000 cash becomes one component at book cost, available at hour ${s.clockHours+68}. Its current qualification must be checked when used. The purchase is within the ordinary buyer limit.`,'Supply chain','accepted',['Synthetic planned purchase with accepted current qualification; subsequent status may change.']);
}
function autoRoute(s:EpisodeState,preferred:string,eventNumber:number):string {
  const p=makeProcurement(s,eventNumber);if(eligibilityIssues(p.scenario,p.scenario.quotes[0],0).length)return 'escalate';
  if(s.ledger.inventoryUnits>0)return 'spare';
  return preferred==='economy'?'economy':'expedite';
}
export function applyEpisodeDecision(input:EpisodeState,decision:EpisodeDecision):EpisodeState {
  const serialized=JSON.stringify(decision);
  if(typeof serialized!=='string'||serialized.length>2048)throw new Error('A decision must be JSON-serializable and at most 2,048 characters.');
  const s=structuredClone(input);const stage=s.stage;
  const prior=s.decisions.find(d=>d.id===decision?.id);
  if(prior&&prior.choice===decision?.choice&&JSON.stringify(prior.input)===serialized)return s;
  if(s.decisions.length>=100)throw new Error('This episode has reached its 100-decision limit. Export or reset before continuing.');
  const block=(reason:string)=>{s.decisions.push({id:typeof decision?.id==='string'?decision.id:'invalid',choice:typeof decision?.choice==='string'?decision.choice:'invalid',stage,accepted:false,reason,input:structuredClone(decision??null)});event(s,'Decision blocked',reason,'Control','blocked');return s;};
  if(!decision||typeof decision.id!=='string'||!decision.id.trim()||decision.id.length>160||typeof decision.choice!=='string'||Object.keys(decision).some(k=>!['id','choice'].includes(k)))return block('A decision needs a bounded identifier and one available choice; extra authority or balance fields are rejected.');
  if(prior)return block('This identifier was already used for a different choice.');
  if(stage==='complete')return block('This period is complete. Reset to examine another design.');
  if(!decisionOptions(s).some(o=>o.id===decision.choice))return block('That choice is not available at this stage.');
  let reason='Decision accepted.';
  if(stage==='restore'||stage==='recurrence'){
    const result=runEvent(s,stage==='restore'?1:2,decision.choice);
    if(!result.accepted)return block(result.reason);
    reason=result.reason;s.stage=stage==='restore'?'redesign':'investment';
  }else if(stage==='redesign'){
    if(decision.choice==='reserve-spare')reserveSpare(s);
    else if(decision.choice!=='keep')switchModel(s,decision.choice as DesignId|'shared-rules');
    else event(s,'Work arrangement retained','The next disruption will face the same coordination and authority arrangement.','Transformation','accepted');
    s.stage='recurrence';s.clockHours=EVENT_SPACING;
  }else{
    s.investment=decision.choice;
    if(decision.choice==='rules')switchModel(s,'shared-rules');
    else if(decision.choice==='assistant')switchModel(s,'assisted');
    else if(decision.choice==='engineering-capacity'){
      spend(s,'capacityInvestmentCents',dollars(60_000));s.engineeringCapacity=true;event(s,'Qualified repair capacity funded','$60,000 added engineering capacity caps the next independent repair at 60 hours. It cannot improve an already shorter repair or manufacture component qualification.','Engineering','accepted');
    }else if(decision.choice==='reserve-spare')reserveSpare(s);
    else event(s,'Further investment held','The third checkpoint tests the current arrangement without an additional intervention.','Finance','accepted');
    const preferred=[...s.decisions].reverse().find(d=>d.accepted&&['economy','expedite','unapproved-expedite'].includes(d.choice))?.choice??'expedite';
    const route=autoRoute(s,preferred,3);const result=runEvent(s,3,route);
    if(!result.accepted)throw new Error(`Internal scheduled-decision failure: ${result.reason}`);
    s.stage='complete';s.clockHours=PERIOD_HOURS;
    event(s,'Period closes','Cash outlays, unconsumed inventory, service exposure, review effort and unresolved work remain separate. No total score or measured AI return is implied.','Finance');
  }
  s.decisions.push({...decision,stage,accepted:true,reason,input:structuredClone(decision)});assertEpisodeIntegrity(s);return s;
}
export function compareDesigns(scenarioId:EpisodeScenarioId='critical-path',policy:'expedite'|'economy'='expedite'):DesignComparison {
  scenarioById(scenarioId);if(!['expedite','economy'].includes(policy))throw new Error('Unknown comparison policy.');
  const states=operatingDesigns.map(d=>{
    let s=createEpisode(d.id,scenarioId);
    s=applyEpisodeDecision(s,{id:'compare-1',choice:policy});
    s=applyEpisodeDecision(s,{id:'compare-2',choice:'keep'});
    const recurring=decisionOptions(s).some(o=>o.id==='continue')?'continue':autoRoute(s,policy,2);
    s=applyEpisodeDecision(s,{id:'compare-3',choice:recurring});
    s=applyEpisodeDecision(s,{id:'compare-4',choice:'hold'});
    return s;
  });
  return {scenarioId,policy:`Same policy in every design: ${policy} when qualified, escalate missing qualification; keep the preset, no additional investment. Events and supplier facts are identical.`,states,limitations:['Deterministic teaching comparison, not a live model or causal operating-design experiment.','Preparation, review, migration and support assumptions differ explicitly by design.','Cash outlays and modeled revenue exposure are different measures; no universal best design is declared.','The current session may contain different choices; it is not one of these standardized comparison runs.']};
}
export function assertEpisodeIntegrity(s:EpisodeState):void {
  if(s.decisions.length>100)throw new Error('Episode history exceeds the replay limit.');
  const l=s.ledger;
  if(l.cashSpentCents!==l.purchaseCents+l.setupCents+l.supportCents+l.capacityInvestmentCents||l.openingCashCents-l.cashSpentCents!==l.remainingCashCents)throw new Error('Cash ledger does not reconcile.');
  if(l.inventoryBookCents!==l.inventoryUnits*SPARE_CENTS||l.inventoryUnits<0||s.inventoryReadyAtHours.length!==l.inventoryUnits||s.inventoryReadyAtHours.some(t=>!Number.isSafeInteger(t)||t<0)||l.openExceptions<0||l.openExceptions>1)throw new Error('Inventory or exception state is invalid.');
  const totalSpareOrders=l.inventoryUnits+l.consumedInventoryCents/SPARE_CENTS;
  if(!Number.isSafeInteger(totalSpareOrders)||l.purchaseCents!==s.receipts.reduce((n,r)=>n+r.purchaseCents,0)+totalSpareOrders*SPARE_CENTS||l.committedPurchaseOrders!==s.receipts.filter(r=>r.purchaseCents>0).length+totalSpareOrders||l.supportCents!==s.receipts.reduce((n,r)=>n+r.supportCents,0))throw new Error('Purchase, inventory or support ledger does not reconcile.');
  if(l.serviceUnavailableHours!==s.receipts.reduce((n,r)=>n+r.restorationHours,0)||l.modeledRevenueExposureCents!==s.receipts.reduce((n,r)=>n+r.revenueExposureCents,0)||l.reviewMinutes!==s.receipts.reduce((n,r)=>n+r.reviewMinutes,0))throw new Error('Operational totals do not reconcile to event receipts.');
  if(Object.values(l).some(v=>!Number.isSafeInteger(v)||v<0)||s.liveModelCalls!==0||l.serviceUnavailableHours>PERIOD_HOURS)throw new Error('Invalid ledger units or period duration.');
}
export function exportEpisode(s:EpisodeState):string {
  assertEpisodeIntegrity(s);
  return JSON.stringify({schemaVersion:'atlas-operating-replay/1',designId:s.designId,scenarioId:s.scenarioId,decisions:s.decisions.map(d=>d.input),result:s,evidenceStatus:'Synthetic deterministic teaching episode; zero live model calls.'},null,2);
}
export function replayEpisode(json:string):EpisodeState {
  if(json.length>2_000_000)throw new Error('Replay is too large.');
  const r=JSON.parse(json) as Record<string,unknown>;
  if(r.schemaVersion!=='atlas-operating-replay/1'||!Array.isArray(r.decisions)||r.decisions.length>100)throw new Error('Unknown or oversized replay format.');
  let s=createEpisode(r.designId as DesignId,r.scenarioId as EpisodeScenarioId);
  for(const decision of r.decisions)s=applyEpisodeDecision(s,decision as EpisodeDecision);
  if(r.result&&JSON.stringify(r.result)!==JSON.stringify(s))throw new Error('Replay result does not match reconstructed decisions. Balances and traces cannot be imported as authority.');
  return s;
}
