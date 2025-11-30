import {expect} from '@playwright/test';
import CommonActions from '../utils/CommonActions.js';

export default class SecurePage {
    constructor(page) {
        this.actions = new CommonActions(page);  //  initializing new object (this.actions) to initialize and making available in the whole file
        
    }
    async getMessage() {
        return await this.actions.getText('#flash');
    }

    async assertSuccessfulLogin(passedMessage) {
        const message =  await this.getMessage();
        expect(message).toContain(passedMessage);
         
}}
