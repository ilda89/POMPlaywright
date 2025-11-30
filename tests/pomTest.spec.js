import {test, expect} from '@playwright/test';
import PomManager from '../pages/PomManager.js';
import CheckboxesPage from '../pages/CheckboxesPage.js';

let pm;

test.describe('Login Tests', () => {
    test.beforeEach(async ({page}) => {
       pm = new PomManager(page)

    })

    test.afterEach(async ({page}) => {
        await page.close();
    })  

    test('Valid Login Test', async ({page}) => {
        
        await pm.loginPage.navigateToLoginPage();
        await pm.loginPage.login('tomsmith', 'SuperSecretPassword!')
        await pm.securePage.assertSuccessfulLogin('You logged into a secure area!')

        // Assert value directly in test
        // const message =  await pm.securePage.getMessage()
        //expect(message).toContain('You logged into a secure area!')        
    })
    test('Invalid Login Test', async ({page}) => {
        
        await pm.loginPage.navigateToLoginPage();
        await pm.loginPage.login('test', 'Test1234!')
        await pm.loginPage.assertErrorMessage('Your username is invalid!')

        // Assert value directly in test
        // const errorMessage =  await pm.loginPage.getErrorMessage()
        // expect(errorMessage).toContain('Your username is invalid!')       
    })

    
    

})

test.describe('Checkboxes Verification', () => {
     test.beforeEach(async ({page}) => {
       pm = new PomManager(page)

    })

    test.afterEach(async ({page}) => {
        await page.close();
    })  

    test(' Check and Uncheck checkboxes', async ({page}) => {
        
        await pm.checkboxesPage.navigateToCheckboxesPage();   
        // Check the first checkbox
        await pm.checkboxesPage.checkCheckbox(1);
        await pm.checkboxesPage.assertCheckboxState(1, true);  

         await pm.checkboxesPage.navigateToCheckboxesPage();   
        // Unchech the second checkbox
        await pm.checkboxesPage.checkCheckbox(2);
        await pm.checkboxesPage.assertCheckboxState(2, false);  


    })
})