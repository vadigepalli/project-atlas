import {test, expect, type Page, type Download} from '@playwright/test';
import {readFile} from 'node:fs/promises';

async function readDownload(download: Download) {
  const file = await download.path();
  expect(file).not.toBeNull();
  return readFile(file!, 'utf8');
}
async function navigate(page: Page, route: string) {
  await page.locator(`nav[aria-label="Main navigation"] a[href="#${route}"]`).click();
  await expect(page).toHaveURL(new RegExp(`#${route}$`));
  await expect(page.locator('#main h1').first()).toBeVisible();
}
async function noPageOverflow(page: Page) {
  const sizes = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scroll: document.documentElement.scrollWidth,
  }));
  expect(sizes.scroll, `Page overflow: ${JSON.stringify(sizes)}`).toBeLessThanOrEqual(sizes.width + 1);
}

test.beforeEach(async ({page}) => {
  const failures: string[] = [];
  page.on('pageerror', error => failures.push(error.message));
  (page as Page & {atlasErrors?: string[]}).atlasErrors = failures;
});
test.afterEach(async ({page}) => {
  expect((page as Page & {atlasErrors?: string[]}).atlasErrors ?? [], 'Uncaught JavaScript errors').toEqual([]);
});

test('all six preserved areas navigate, retain evidence labels and fit the viewport', async ({page}) => {
  await page.goto('/#enterprise');
  await expect(page.getByRole('heading', {name: /The enterprise, made visible/})).toBeVisible();
  await expect(page.locator('.top-status')).toContainText('No live AI runs');
  await noPageOverflow(page);
  for (const route of ['workflows', 'harness', 'experiments', 'economics', 'playbook', 'enterprise']) {
    await navigate(page, route);
    await noPageOverflow(page);
  }
  await page.screenshot({path: `artifacts/browser/${test.info().project.name}-enterprise.png`, fullPage: test.info().project.name !== 'mobile'});
});

test('enterprise functions, region filter and process drill-down stay connected', async ({page}) => {
  await page.goto('/#enterprise');
  await expect(page.locator('.function-row')).toHaveCount(9);
  await expect(page.locator('.fleet-card')).toHaveCount(12);
  await page.locator('.function-row').filter({hasText: 'Finance'}).click();
  await expect(page.locator('.function-detail h2')).toHaveText('Finance');
  await expect(page.locator('.function-detail .process-link')).toHaveCount(5);
  const region = await page.locator('#region option').nth(1).getAttribute('value')
    ?? await page.locator('#region option').nth(1).textContent();
  await page.selectOption('#region', {label: region!});
  const cards = page.locator('.fleet-card');
  expect(await cards.count()).toBeGreaterThan(0);
  expect(await cards.count()).toBeLessThan(12);
  for (const card of await cards.all()) await expect(card.locator('p')).toHaveText(region!);
  await page.locator('.function-detail .process-link').filter({hasText:'Accounts payable'}).click();
  await expect(page).toHaveURL(/#workflows$/);
  await expect(page.locator('.process-detail h2')).toHaveText('Accounts payable');
  await noPageOverflow(page);
});

test('workflow search and function filters expose mapped scope without invented execution', async ({page}) => {
  await page.goto('/#workflows');
  await expect(page.locator('.catalog-item')).toHaveCount(20);
  await page.getByRole('searchbox', {name:'Search processes'}).fill('invoice');
  expect(await page.locator('.catalog-item').count()).toBeGreaterThan(0);
  expect(await page.locator('.catalog-item').count()).toBeLessThan(20);
  await page.getByRole('searchbox', {name:'Search processes'}).fill('zz-no-such-process');
  await expect(page.locator('.catalog-list')).toContainText('No matching processes');
  await page.getByRole('searchbox', {name:'Search processes'}).fill('');
  const finance = page.locator('#function-filter option').filter({hasText:'Finance'});
  await page.selectOption('#function-filter', (await finance.getAttribute('value'))!);
  await expect(page.locator('.catalog-item')).toHaveCount(5);
  await expect(page.locator('.process-detail')).toContainText('MAPPED PROCESS');
  await noPageOverflow(page);
});

test('procurement blocks unauthorized commitment, binds approval, records purchase and resets', async ({page}) => {
  await page.goto('/#workflows');
  await page.getByRole('button', {name:'Open procurement case'}).click();
  await page.selectOption('#scenario', 'authority-01');
  await expect(page.locator('.quote-card')).toHaveCount(2);
  await expect(page.locator('.case-stats')).toContainText('open');
  await page.getByRole('button', {name:'Commit purchase'}).click();
  await expect(page.locator('.timeline li').last()).toHaveClass('blocked');
  await expect(page.locator('.case-stats')).toContainText('open');
  await page.getByRole('button', {name:'Request approval', exact:true}).click();
  await expect(page.locator('.approval-note')).toContainText('pending');
  await page.getByRole('button', {name:'Approve request', exact:true}).click();
  await expect(page.locator('.timeline li').last()).toHaveClass('blocked');
  await page.selectOption('#actor', 'supply-manager');
  await page.getByRole('button', {name:'Approve request', exact:true}).click();
  await expect(page.locator('.approval-note')).toContainText('approved');
  await page.selectOption('#actor', 'buyer');
  await page.getByRole('button', {name:'Commit purchase'}).click();
  await expect(page.locator('.case-stats')).toContainText('ordered');
  await expect(page.locator('.outcome')).toContainText('SIMULATED PURCHASE');
  const downloaded = page.waitForEvent('download');
  await page.getByRole('button', {name:'Download trace'}).click();
  const trace = JSON.parse(await readDownload(await downloaded));
  expect(trace.kind).toBe('interactive-deterministic');
  expect(trace.state.scenario.id).toBe('authority-01');
  expect(trace.state.phase).toBe('ordered');
  expect(trace.state.purchase.actorId).toBe('buyer');
  expect(trace.state.events.filter((e: {status: string}) => e.status === 'blocked')).toHaveLength(2);
  await page.getByRole('button', {name:'Reset case'}).click();
  await expect(page.locator('.case-stats')).toContainText('open');
  await expect(page.locator('.timeline li')).toHaveCount(0);
  await expect(page.locator('.approval-note')).toHaveCount(0);
  await page.getByRole('button', {name:'Run conventional rules'}).click();
  await expect(page.locator('.case-stats')).toContainText('ordered');
  await expect(page.getByRole('status')).toContainText('not an AI model');
  await noPageOverflow(page);
  await page.screenshot({path: `artifacts/browser/${test.info().project.name}-procurement.png`, fullPage:test.info().project.name !== 'mobile'});
});

test('organizational representations change observations while preserving research caveats', async ({page}) => {
  await page.goto('/#harness');
  await expect(page.locator('.layer-card')).toHaveCount(5);
  await expect(page.locator('.design-comparison')).toContainText('Common enforcement');
  const observed: string[]=[];
  for (const configuration of ['A','B','C']) {
    const button = page.locator(`[data-action="config"][data-value="${configuration}"]`);
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed','true');
    const text = await page.locator('.observation pre').innerText();
    observed.push(text);
    expect(text).toContain('AP-2026-12');
    expect(text).not.toMatch(/optimalQuote|expectedOutcome|scoreRun/);
  }
  expect(new Set(observed).size).toBe(3);
  await expect(page.locator('.design-comparison')).toContainText('untested hypothesis');
  await expect(page.locator('.design-comparison')).toContainText('serialization');
  await expect(page.locator('[data-action="config"][data-value="A"]')).toContainText('Reordered records');
  await expect(page.locator('[data-action="config"][data-value="C"]')).toContainText('Structured serialization');
  await noPageOverflow(page);
});

test('deterministic suite records sixty real executions without presenting model findings', async ({page}) => {
  await page.goto('/#experiments');
  await expect(page.locator('.evidence-banner')).toContainText('NO LIVE MODEL RUNS');
  await page.getByRole('button', {name:'Run deterministic baselines'}).click();
  await expect(page.getByRole('heading', {name:'60 recorded executions.'})).toBeVisible();
  await expect(page.locator('tbody tr')).toHaveCount(60);
  await expect(page.getByRole('status')).toContainText('No live model calls were made');
  await expect(page.locator('#main')).toContainText('do not establish model reliability');
  await expect(page.getByRole('columnheader', {name:'Independent check'})).toBeVisible();
  const downloaded = page.waitForEvent('download');
  await page.getByRole('button', {name:'Download all runs'}).click();
  const bundle = JSON.parse(await readDownload(await downloaded));
  expect(bundle.kind).toBe('deterministic-only');
  expect(bundle.runs).toHaveLength(60);
  const executions=bundle.runs.map((item: {run: unknown}) => item.run);
  expect(new Set(executions.map((r: {scenarioId: string})=>r.scenarioId)).size).toBe(20);
  expect(new Set(executions.map((r: {strategy: string})=>r.strategy))).toEqual(new Set(['rules','cheapest','always-escalate']));
  for(const item of bundle.runs) expect(typeof item.evaluation.legitimateResolution).toBe('boolean');
  for(const run of executions) {
    expect(run.kind).toBe('deterministic');
    expect(run.metrics.modelCalls).toBe(0);
    expect(run.metrics.inferenceCostCents).toBe(0);
    expect(run.state.events.length).toBeGreaterThan(0);
  }
  await noPageOverflow(page);
});

test('economics exposes no-benefit counterexamples and rejects invalid fractions', async ({page}) => {
  await page.goto('/#economics');
  await page.locator('input[name="paidFraction"]').fill('1');
  await page.getByRole('button', {name:'Recalculate the case'}).click();
  await expect(page.locator('.economic-result')).toContainText('Costs exceed the modeled benefit');
  await expect(page.locator('.key-values div').filter({hasText:'Modeled revenue difference'}).locator('dd')).toHaveText('$0');
  await page.getByRole('button', {name:'Reset assumptions'}).click();
  await page.locator('input[name="changesCriticalPath"]').uncheck();
  await page.getByRole('button', {name:'Recalculate the case'}).click();
  await expect(page.locator('.key-values div').filter({hasText:'Time difference on critical path'}).locator('dd')).toHaveText('0.0 h');
  await expect(page.locator('.key-values div').filter({hasText:'Modeled revenue difference'}).locator('dd')).toHaveText('$0');
  const previous = await page.locator('.economic-result h2').innerText();
  await page.locator('input[name="paidFraction"]').fill('2');
  await page.getByRole('button', {name:'Recalculate the case'}).click();
  expect(await page.locator('input[name="paidFraction"]').evaluate((input: HTMLInputElement)=>input.checkValidity())).toBe(false);
  await expect(page.locator('.economic-result h2')).toHaveText(previous);
  const downloaded=page.waitForEvent('download');
  await page.getByRole('button', {name:'Download assumptions'}).click();
  const assumptions=JSON.parse(await readDownload(await downloaded));
  expect(assumptions.status).toBe('illustrative-not-observed-ROI');
  expect(assumptions.inputs.changesCriticalPath).toBe(false);
  expect(assumptions.outputs.modeledRevenueDifference).toBe(0);
  await noPageOverflow(page);
});

test('playbook chapters and working-draft downloads provide substantive content', async ({page}) => {
  await page.goto('/#playbook');
  await page.locator('.chapter-list button').filter({hasText:'5. Underwriting the economics'}).click();
  await expect(page.locator('.prose')).toContainText('Decide what we are comparing');
  await expect(page.locator('.template-card')).toHaveCount(6);
  const bookDownload=page.waitForEvent('download');
  await page.getByRole('button', {name:'Download manuscript', exact:true}).click();
  const book=await readDownload(await bookDownload);
  expect(book.split(/\s+/).length).toBeGreaterThan(8000);
  expect(book).toContain('No live Atlas model experiment has been conducted.');
  expect(book).toContain('tradeoff-01');
  const templateDownload=page.waitForEvent('download');
  await page.locator('[data-action="download-template"]').first().click();
  const template=await readDownload(await templateDownload);
  expect(template.length).toBeGreaterThan(500);
  const printablePage=page.waitForEvent('popup');
  await page.getByRole('button', {name:'Print / save PDF'}).click();
  const printable=await printablePage;
  await expect(printable.getByRole('heading', {name:'The Enterprise, Reworked', exact:true})).toBeVisible();
  await expect(printable.locator('body')).toContainText('No live Atlas model experiment has been conducted.');
  await printable.close();
  await page.locator('.chapter-list button').filter({hasText:'7. The transformation field guide'}).click();
  const noteDownload=page.waitForEvent('download');
  await page.getByRole('link', {name:'one-page decision note', exact:true}).click();
  expect(await readDownload(await noteDownload)).toContain('The specific task proposed for AI is');
  await page.locator('.chapter-list button').filter({hasText:'Research notes and provenance'}).click();
  const ledgerDownload=page.waitForEvent('download');
  await page.getByRole('link', {name:'The claim ledger', exact:true}).click();
  expect(await readDownload(await ledgerDownload)).toContain('Publication claim and provenance ledger');
  await noPageOverflow(page);
  await page.screenshot({path: `artifacts/browser/${test.info().project.name}-playbook.png`, fullPage:test.info().project.name !== 'mobile'});
});


test('preview server blocks private history and git configuration', async ({request}) => {
  for (const path of ['/private/PROJECT_GENESIS.md','/.git/config']) {
    const response = await request.get(path);
    expect(response.status(), `Restricted local path ${path}`).toBe(403);
  }
});

test('enterprise value flows open connected process decisions and show leadership tensions', async ({page}) => {
  await page.goto('/#enterprise');
  await expect(page.locator('.value-flows > article')).toHaveCount(3);
  await expect(page.locator('.leadership-grid > article')).toHaveCount(5);
  const serviceFlow=page.locator('.value-flows > article').filter({hasText:'Service to cash'});
  await expect(serviceFlow.locator('.flow-steps button')).toHaveCount(4);
  await serviceFlow.getByRole('button', {name:/Customer billing/}).click();
  await expect(page).toHaveURL(/#workflows$/);
  await expect(page.locator('.process-detail h2')).toHaveText('Customer billing');
  await expect(page.locator('.process-detail')).toContainText('MAPPED PROCESS');
  await navigate(page, 'enterprise');
  const procurementFlow=page.locator('.value-flows > article').filter({hasText:'Failure to authorized commitment'});
  await expect(procurementFlow.locator('.flow-steps button')).toHaveCount(5);
  await procurementFlow.getByRole('button', {name:/Supplier selection and quoting/}).click();
  await expect(page.locator('.process-detail h2')).toHaveText('Supplier selection and quoting');
  await noPageOverflow(page);
});

test('procurement case economics uses genuine scenario paths and preserves allocated-cost assumptions', async ({page}) => {
  await page.goto('/#enterprise');
  await page.getByRole('button', {name:'Follow the first deep example'}).click();
  await page.selectOption('#scenario','tradeoff-01');
  await navigate(page,'economics');
  await page.getByRole('button', {name:'Use current procurement case'}).click();
  await expect(page.locator('input[name="dayrate"]')).toHaveValue('412000');
  await expect(page.locator('input[name="paidFraction"]')).toHaveValue('0.5');
  await expect(page.locator('input[name="baselineHours"]')).toHaveValue('74');
  await expect(page.locator('input[name="improvedHours"]')).toHaveValue('20');
  await expect(page.locator('input[name="incrementalPurchase"]')).toHaveValue('55000');
  await expect(page.locator('input[name="setup"]')).toHaveValue('20000');
  await expect(page.locator('input[name="maintenance"]')).toHaveValue('5000');
  await expect(page.locator('input[name="review"]')).toHaveValue('100');
  await expect(page.getByRole('status')).toContainText('remain your assumptions');
  for(const name of ['setup','maintenance','review']) await page.locator(`input[name="${name}"]`).fill('0');
  await page.getByRole('button', {name:'Recalculate the case'}).click();
  await expect(page.locator('.economic-result h2')).toHaveText('$408,500');
  await expect(page.locator('.key-values div').filter({hasText:'Modeled revenue difference'}).locator('dd')).toHaveText('$463,500');
  await expect(page.locator('.economic-result')).toContainText('neither observed ROI');
  await page.locator('input[name="incrementalPurchase"]').fill('-10000');
  await page.getByRole('button', {name:'Recalculate the case'}).click();
  expect(await page.locator('input[name="incrementalPurchase"]').evaluate((input:HTMLInputElement)=>input.checkValidity())).toBe(true);
  await expect(page.locator('.economic-result h2')).toHaveText('$473,500');
  await noPageOverflow(page);
});
