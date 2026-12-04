//playwright input & assertion
import { test,expect } from '@playwright/test';
{
test("ass 2", async({page})=>{
await page.goto('https://www.leafground.com/input.xhtml')
//await page.locator('//input[@id="j_idt88:j_idt93"]').click()
//await expect(page.locator('//input[@id="j_idt88:j_idt93"]')).toBeDisabled()
await page.waitForTimeout(2000)

await expect(page.locator('//input[@id="j_idt88:name"]')).toBeEditable()
await page.locator('//input[@id="j_idt88:name"]').fill("Manjula")

await expect.soft(page.locator('//input[@id="j_idt88:j_idt93"]')).toBeDisabled()

//await page.locator('//input[id="j_idt88:j_idt101"]').click()
//await page.locator('//input[id="j_idt88:j_idt101"]').fill("playwright")
//await page.locator('//input[id="j_idt88:j_idt95"]').clear()
await page.locator('//input[@id="j_idt88:j_idt95"]').fill("Playwright")


})
}
