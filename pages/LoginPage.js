import {expect} from '@playwright/test';
import CommonActions from '../utils/CommonActions.js';

export default class LoginPage {
    constructor(page) {
        this.actions = new CommonActions(page);  //  initializing new object (this.actions) to initialize and making available in the whole file
        
    }
    async navigateToLoginPage() {
        await this.actions.navigate('https://the-internet.herokuapp.com/login');
    }

    async login(username, password) {
        await this.actions.fill('#username', username);
        await this.actions.fill('#password', password);
        await this.actions.click('button[type="submit"]');
    }

    async getErrorMessage() {
        return await this.actions.getText('#flash');
    }

    async assertErrorMessage(expectedMessage) {
        const actualMessage =  await this.getErrorMessage();
        expect(actualMessage).toContain(expectedMessage);   
}
}