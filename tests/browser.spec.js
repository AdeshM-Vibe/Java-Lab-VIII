import {test,expect} from '@playwright/test';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const url=pathToFileURL(resolve('java_tutor.html')).href;
const sizes=[[320,568],[390,844],[430,932],[768,1024],[1024,768],[1366,768],[1920,1080],[767,500],[1023,768],[1099,768],[1100,768]];
for(const [width,height] of sizes)test('layout '+width+'x'+height,async({page})=>{
 await page.setViewportSize({width,height});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(url);
 for(let i=0;i<10;i++){
 if(width<1024)await page.locator('#menu-toggle').click();
 await page.locator('#nav button').nth(i).click();
 await expect(page.locator('#view h2').first()).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 }
 expect(errors).toEqual([]);
});
test('drawer keyboard and skip link',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto(url);await page.locator('#menu-toggle').click();
 expect(await page.locator('.skip-link').evaluate(e=>e.inert)).toBeTruthy();await page.keyboard.press('Escape');await expect(page.locator('#menu-toggle')).toBeFocused();
});
test('playground execution',async({page})=>{
 await page.goto(url);await page.locator('#nav button').nth(5).click();await page.locator('#editor').fill('System.out.println(5/2);');await page.getByRole('button',{name:'Run',exact:true}).click();await expect(page.locator('#pout')).toHaveText('2');
});
test('exam cancellation and retained answer',async({page})=>{
 await page.goto(url);await page.locator('#nav button').nth(8).click();await page.getByRole('button',{name:'Start examination'}).click();await page.locator('#ea').fill('Input Process Output');await page.getByRole('button',{name:'Next',exact:true}).click();await page.getByRole('button',{name:'Previous',exact:true}).click();await expect(page.locator('#ea')).toHaveValue('Input Process Output');await page.locator('#exam-submit-trigger').click();await page.getByRole('button',{name:'Continue examination'}).click();await expect(page.locator('#exam-submit-trigger')).toBeFocused();
});
test('theme persistence',async({page})=>{
 await page.goto(url);await page.locator('#theme-settings summary').click();await page.getByRole('radio',{name:'Dark',exact:true}).check();await page.reload();await expect(page.locator('body')).toHaveClass(/dark/);
});
