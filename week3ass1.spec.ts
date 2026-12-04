import { test } from '@playwright/test';

test("ass 1", async({page})=>{

await page.goto('https://www.leafground.com/alert.xhtml')
page.on('dialog',async(alert)=>{
    
    console.log(alert.message());
    
})

await page.locator('(//span[text()="Show"])[5]').click()

//await page.getByText( 'Alert (Prompt Dialog)').click()


})




