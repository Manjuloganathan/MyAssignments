import{expect, test}from '@playwright/test';
test('ass3', async({page})=>{

    await page.goto('https://leaftaps.com/opentaps/control/main')

    await page.locator('//input[@id="username"]').fill('DemoSalesManager')
    await page.locator('//input[@id="password"]').fill('crmsfa')
    await page.locator('//input[@type="submit"]').click()

    await page.locator('img[src="/opentaps_images/integratingweb/crm.png"]').click()

    await page.locator('//a[@id="ext-gen629"]').click()
    await page.locator('//a[@id="ext-gen587"]').click()

    await page.locator('//input[@id="createLeadForm_companyName"]').fill('Artizent')
    await page.locator('//input[@id="createLeadForm_firstName"]').fill('Manjula')
    await page.locator('//input[@id="createLeadForm_lastName"]').fill('loganathan')
    await page.locator('//input[@id="createLeadForm_personalTitle"]').fill("assignmnet")
    await page.locator('//input[@id="createLeadForm_annualRevenue"]').fill('12345')

    await page.locator('//input[@id="createLeadForm_primaryPhoneNumber"]').fill('6383575932')

    await page.locator('//input[@id="ext-gen660"]').click()

})
