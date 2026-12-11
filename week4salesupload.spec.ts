import{test}from '@playwright/test'
//import * as path from 'path'
test('upload saleforce',async({page})=>{

    await page.goto('https://login.salesforce.com/')
    await page.locator('//input[@id="identifier-11"]').fill('manjuladevi21666@gmail.com')
    await page.locator('//button[text()="Continue"]').click()
    await page.locator('//input[@id="password-14"]').fill('Trimble@02')
    await page.locator('//button[text()="Log In"]').click()
    //storage state
    await page.context().storageState({path:'data/Storelogin.json'})
    await page.waitForTimeout(8000)

    await page.locator('//div[@aria-label="App"]').click()
    await page.locator('//button[text()="View All"]').click()
    await page.locator('//input[@id="input-180"]').fill('Accounts')
    await page.locator('//a[@data-label="Accounts"]').click()
    await page.locator('//a[@title="New"]').click()
    await page.locator('//input[@name="Name"]').fill('test account')
    await page.locator('//button[@id="combobox-button-871"]').selectOption('Warm')
    await page.locator('//button[@aria-label="Type"]').selectOption('Prospect')
    await page.locator('//button[@name="SaveEdit"]').click()

    // uploading the files
    await page.locator('//input[@id="input-file-1432"]').setInputFiles("data/manju Image.jpeg")
    await page.getByRole("button",{name:"Done"}).click()

    
    




    })