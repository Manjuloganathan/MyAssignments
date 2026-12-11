import {test,expect}from "@playwright/test"
//import path from 'path' 
test('upload file',async({page})=>{
 
  await page.goto('https://www.leafground.com/file.xhtml')
  await page.locator('(//input[@type="file"])[2]').setInputFiles('Data/construction.jpg')
  await page.locator('(//input[@type="file"])[2]').setInputFiles('Data/cat 1.jpg')
  //page.setDefaultTimeout(2000)
  await page.locator('//div[@id="j_idt97:j_idt98"]/div[1]/button[1]').click()
//let dialog='pagedialog'
  page.on('dialog',async dialog=>{
    await dialog.accept()
  })
  //expect(page.dialog().message()).toBe('construction.jpg is uploaded.')
await expect(page.getByRole('alert')).toContainText('construction.jpg is uploaded.')

})
