import {test, expect} from '@playwright/test';
import { sdemoLoginPage } from '../pages/sdemoLoginPage';
import { expectUrl, expectErrorMessage } from '../utils/assertions';

const testData = JSON.parse(JSON.stringify(require('../data/testData_json.json')));


test.describe("DataDriven Login Tests", () => {
for (const data of testData) {

    const data = object.values(testData)[0];
    console.log("data: ", data);

    test(`Demo Login for ${data.userName}`, async ({ page }) => {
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