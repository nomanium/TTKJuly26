import {test, expect} from '@playwright/test';
import { sdemoLoginPage } from '../pages/sdemoLoginPage';
import { expectUrl, expectErrorMessage } from '../utils/assertions';

const testData = JSON.parse(JSON.stringify(require('../data/testData_json.json')));


test.describe("DataDriven Login Tests", () => {
for (const entry of testData) {

    // Each entry looks like { "test1": { ... } } — unwrap the key and its data
    const [testName, data] = Object.entries(entry)[0];

    test(`Demo Login for ${testName}`, async ({ page }) => {
        const loginPage = new sdemoLoginPage(page);
        await loginPage.navigate();
        const interestT = data.interests;
        await loginPage.login(data.userName, data.password);
        if (data.testStatus === 'pass') {
            await expectUrl(page, loginPage.homeUrl);
        } else if (data.testStatus === 'fail') {
            await expectErrorMessage(loginPage.errorMessage, data.expectedErrorMessage);
        }
    })
}
})