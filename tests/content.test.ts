import test from 'node:test';
import assert from 'node:assert/strict';
import { enterprise, functions, processes, rigs, financials, systems, layers, templates, valueFlows } from '../src/content/enterprise.ts';

const unique = (items: {id:string}[]) => assert.equal(new Set(items.map(x => x.id)).size, items.length);
test('enterprise structure reconciles with approved fictional profile', () => {
  assert.equal(functions.length, 9);
  assert.equal(functions.filter(x => x.detail === 'detailed').length, 4);
  assert.equal(functions.reduce((sum, x) => sum + x.people, 0), enterprise.people);
  assert.equal(functions.filter(x => x.detail === 'detailed').reduce((sum, x) => sum + x.people, 0), 2750);
  assert.equal(rigs.length, 12);
  assert.equal(rigs.filter(x => x.type === 'drillship').length, 8);
  assert.equal(rigs.filter(x => x.type === 'semisubmersible').length, 4);
  assert.equal(new Set(rigs.map(x => x.region)).size, 5);
  assert.equal(enterprise.annualUtilization, .72);
});
test('the twenty original processes retain valid ownership and connected references', () => {
  assert.equal(processes.length, 20);
  for (const xs of [functions, processes, rigs, financials, systems, layers, templates, valueFlows]) unique(xs);
  const functionIds = new Set(functions.map(x => x.id));
  const processIds = new Set(processes.map(x => x.id));
  const systemIds = new Set(systems.map(x => x.id));
  for (const fn of functions.filter(x => x.detail === 'detailed')) assert.equal(processes.filter(x => x.functionId === fn.id).length, 5);
  for (const p of processes) {
    assert.ok(functionIds.has(p.functionId));
    p.systems.forEach(id => assert.ok(systemIds.has(id), `${p.id}: missing system ${id}`));
    p.dependencies.forEach(id => assert.ok(processIds.has(id), `${p.id}: missing dependency ${id}`));
    assert.ok(p.inputs.length && p.outputs.length && p.baseline && p.opportunity.caveat);
    assert.equal(p.stage, 'mapped', 'content map alone cannot claim an executable workflow');
  }
  systems.forEach(x => assert.ok(functionIds.has(x.ownerFunctionId)));
  valueFlows.forEach(flow => flow.steps.forEach(id => assert.ok(processIds.has(id))));
});
test('P&L reconciles without double counting subtotals', () => {
  const get = (id: string) => financials.find(x => x.id === id)!.valueM;
  assert.equal(['crew','maintenance','spares','logistics','insurance','onshore'].reduce((sum,id) => sum+get(id), 0), get('operating-cost'));
  assert.equal(get('revenue')+get('operating-cost')+get('ga'), get('ebitda'));
  assert.equal(get('ebitda')+get('depreciation'), get('operating-income'));
  assert.equal(get('operating-income')+get('interest')+get('tax'), get('net-income'));
  assert.equal(enterprise.fleetSize * 365 * enterprise.annualUtilization * enterprise.averageDayrate, 1299283200);
  assert.equal(enterprise.fleetSize * 365 * .01 * enterprise.averageDayrate, 18045600);
});
test('framework and practitioner artifacts state their evidence boundaries', () => {
  assert.equal(layers.length, 5);
  assert.equal(templates.length, 6);
  layers.forEach(x => assert.ok(x.question && x.artifact && x.example && x.boundary));
  templates.forEach(x => assert.ok(x.markdown.includes('Atlas') && x.markdown.length > 750));
  assert.ok(enterprise.disclaimer.includes('fictional'));
  assert.ok(enterprise.limitations.some(x => x.includes('not an implemented workflow')));
});
