import { test, Browser, BrowserContext, Page } from '@playwright/test';
import { DropdownCheckboxRadioPage } from '../pages/DropdownCheckboxRadioPage';

let context: BrowserContext;
let page: Page;
let dropdownCheckboxRadioPage: DropdownCheckboxRadioPage;

test.describe('Dropdown Checkbox Radio Buttons Tests', () => {

    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext();
        page = await context.newPage();

        dropdownCheckboxRadioPage = new DropdownCheckboxRadioPage(page);

        await dropdownCheckboxRadioPage.navigate();
    });

    test.afterAll(async () => {
        await context.close();
    });

    test('Select Python in Dropdown', async () => {
        await dropdownCheckboxRadioPage.selectPythonDropdown();
    });

    test('Verify Default Checkboxes', async () => {
        await dropdownCheckboxRadioPage.verifyDefaultCheckboxes();
    });

    test('Select All Checkboxes', async () => {
        await dropdownCheckboxRadioPage.selectAllCheckboxes();
    });

    test('Verify All Radio Buttons', async () => {
        await dropdownCheckboxRadioPage.verifyAllRadioButtons();
    });

    test('Verify Selected and Disabled Section', async () => {
        await dropdownCheckboxRadioPage.verifySelectedAndDisabledSection();
    });

});