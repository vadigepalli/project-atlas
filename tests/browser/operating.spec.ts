import {test, expect, type Page, type Download} from '@playwright/test';
import {readFile} from 'node:fs/promises';

async function downloadText(download:Download) {const path=await download.path();expect(path).not.toBeNull();return readFile(path!,'utf8');}
async function choose(page:Page,choice:string) {if(await page.getByRole('button',{name:'Continue without a prediction',exact:true}).count())await page.getByRole('button',{name:'Continue without a prediction',exact:true}).click();await page.locator(`[data-action="operating-decide"][data-choice="${choice}"]`).click();}
async function noOverflow(page:Page) {const size=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));expect(size.scroll).toBeLessThanOrEqual(size.client+1);}

test('connected enterprise decisions retain consequences, reject bypass and export a reproducible episode',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');
 await expect(page.locator('.op-workspace-header h1')).toContainText('Meridian');
 await page.locator('.op-setup > summary').click();
 await expect(page.getByRole('group',{name:'Starting operating design'}).getByRole('button')).toHaveCount(3);
 await page.locator('.op-setup > summary').click();
 await page.locator('[data-operating-field="prediction-restore"]').fill('I expect the fast route to matter only when the part controls restoration.');
 await page.getByRole('button',{name:'Save prediction and choose'}).click();
 await choose(page,'unapproved-expedite');
 await expect(page.locator('.op-message')).toHaveAttribute('role','alert');
 await expect(page.locator('#operating-decision-title')).toHaveText('Restore service');
 await expect(page.locator('[data-operating-field="prediction-restore"]')).toHaveValue(/fast route/);
 await choose(page,'expedite');
 await expect(page.locator('#operating-decision-title')).toHaveText('Rework the handoff');
 await expect(page.locator('.op-receipt')).toContainText('Service restored');
 const cashAfterFirst=await page.locator('.op-state-line').filter({hasText:'Available cash'}).locator('strong').textContent();
 await choose(page,'shared-rules');
 await expect(page.locator('#operating-decision-title')).toHaveText('Face the next event');
 await choose(page,'expedite');
 await expect(page.locator('#operating-decision-title')).toHaveText('Allocate investment');
 await choose(page,'hold');
 await expect(page.locator('#operating-decision-title')).toHaveText('Take a decision forward');
 expect(await page.locator('.op-state-line').filter({hasText:'Available cash'}).locator('strong').textContent()).not.toBe(cashAfterFirst);
 await page.locator('.op-file-menu > summary').click();
 const promise=page.waitForEvent('download');await page.getByRole('button',{name:'Download episode record',exact:true}).first().click();
 const result=JSON.parse(await downloadText(await promise));
 // The export must retain enough inputs/decisions for the engine to replay; not just a screenshot or score.
 const serialized=JSON.stringify(result);
 expect(serialized).toContain('atlas-operating-episode');expect(serialized).toContain('unapproved-expedite');expect(serialized).toContain('shared-rules');expect(serialized).toContain('critical-path');
 await noOverflow(page);
 await page.screenshot({path:`artifacts/browser/${test.info().project.name}-operating-complete.png`,fullPage:test.info().project.name!=='mobile'});
 if((await page.locator('.op-file-menu').getAttribute('open'))===null)await page.locator('.op-file-menu > summary').click();
 await page.getByRole('button',{name:'Start a fresh episode'}).click();
 await expect(page.locator('#operating-decision-title')).toHaveText('Restore service');
 await expect(page.locator('[data-operating-field="prediction-restore"]')).toHaveValue('');
 expect(errors).toEqual([]);
});

test('comparison changes adverse conditions without rewriting the personal episode or notes',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/#operate');
 await page.getByRole('tab',{name:/Decision brief/}).click();
 await page.locator('[data-operating-field="brief-outcome"]').fill('Reduce escalation delays without moving risk to the engineering team.');
 await page.locator('[data-operating-field="brief-work"]').fill('A named owner receives the evidence and authority.');
 await page.locator('[data-operating-field="brief-test"]').fill('Compare against conventional rules and retain checking effort.');
 await page.getByRole('tab',{name:/The episode/}).click();
 await choose(page,'expedite');
 await page.getByRole('tab',{name:/Matched comparison/}).click();
 await page.getByRole('button',{name:'Compare operating designs',exact:true}).click();
 await expect(page.locator('.op-comparison-card')).toHaveCount(3);
 const first=await page.locator('.op-comparison-grid').innerText();
 await page.selectOption('#operating-comparison-scenario','physical-bottleneck');
 await page.getByRole('button',{name:'Compare operating designs',exact:true}).click();
 const adverse=await page.locator('.op-comparison-grid').innerText();expect(adverse).not.toBe(first);
 await page.getByRole('tab',{name:/The episode/}).click();
 await expect(page.locator('#operating-decision-title')).toHaveText('Rework the handoff');
 await page.getByRole('tab',{name:/Decision brief/}).click();
 await expect(page.locator('[data-operating-field="brief-outcome"]')).toHaveValue(/Reduce escalation delays/);
 // Leaving the route does not discard the user's decision note.
 await page.locator('nav[aria-label="Main navigation"] a[href="#enterprise"]').click();
 await page.locator('nav[aria-label="Main navigation"] a[href="#operate"]').click();
 await expect(page.locator('[data-operating-field="brief-outcome"]')).toHaveValue(/Reduce escalation delays/);
 const promise=page.waitForEvent('download');await page.getByRole('button',{name:'Download my decision brief'}).click();
 const text=await downloadText(await promise);expect(text).toContain('Reduce escalation delays');expect(text).toContain('conventional rules');expect(text).toContain('no live AI evidence');
 await noOverflow(page);
 await page.screenshot({path:`artifacts/browser/${test.info().project.name}-operating-comparison.png`,fullPage:test.info().project.name!=='mobile'});
 expect(errors).toEqual([]);
});

test('saved episodes replay locally and a forged balance cannot replace the current state',async({page})=>{
 await page.goto('/#operate');
 await choose(page,'expedite');
 await page.locator('.op-file-menu > summary').click();
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Download episode record',exact:true}).click();
 const text=await downloadText(await download);
 const record=JSON.parse(text);expect(record.result.stage).toBe('redesign');
 if((await page.locator('.op-file-menu').getAttribute('open'))===null)await page.locator('.op-file-menu > summary').click();
 await page.getByRole('button',{name:'Start a fresh episode'}).click();
 await expect(page.locator('#operating-decision-title')).toHaveText('Restore service');
 await page.locator('#operating-import').setInputFiles({name:'saved-episode.json',mimeType:'application/json',buffer:Buffer.from(text)});
 await expect(page.locator('#operating-decision-title')).toHaveText('Rework the handoff');
 await expect(page.locator('.op-message')).toContainText('reconstructed');
 const cashBefore=await page.locator('.op-state-line').filter({hasText:'Available cash'}).locator('strong').innerText();
 record.result.ledger.remainingCashCents+=1;
 await page.locator('#operating-import').setInputFiles({name:'forged-episode.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(record))});
 await expect(page.locator('.op-message')).toHaveAttribute('role','alert');
 await expect(page.locator('.op-message')).toContainText('not opened');
 await expect(page.locator('#operating-decision-title')).toHaveText('Rework the handoff');
 await expect(page.locator('.op-state-line').filter({hasText:'Available cash'}).locator('strong')).toHaveText(cashBefore);
});


test('workspace keyboard navigation and dependency view retain truthful checkpoint context',async({page})=>{
 await page.goto('/#operate');
 const first=page.getByRole('tab',{name:/The episode/});await first.focus();await page.keyboard.press('ArrowRight');
 await expect(page.getByRole('tab',{name:/Matched comparison/})).toBeFocused();
 await expect(page.getByRole('tab',{name:/Matched comparison/})).toHaveAttribute('aria-selected','true');
 await page.keyboard.press('Home');await expect(first).toBeFocused();
 await page.locator('.op-setup > summary').click();await page.selectOption('#operating-scenario','quiet-period');
 await choose(page,'expedite');await choose(page,'keep');await choose(page,'continue');
 await expect(page.getByRole('region',{name:'Restoration dependencies'})).toContainText('No failure at this checkpoint.');
 await expect(page.getByRole('region',{name:'Restoration dependencies'})).not.toContainText('Parallel repair');
 await choose(page,'hold');await noOverflow(page);
});
