
import { test } from '@playwright/test';
import { DropdownCheckboxRadioPage } from '../pages/DropdownCheckboxRadioPage';

test.describe('Dropdown Checkbox Radio Buttons Tests', () => {
    test.beforeEach(async ({ page }) => {
        // Navigate to the page before each test
        const dropdownCheckboxRadioPage = new DropdownCheckboxRadioPage(page);
        await dropdownCheckboxRadioPage.navigate();
    });

    test('Select Python in Dropdown', async ({ page }) => {
        const dropdownCheckboxRadioPage = new DropdownCheckboxRadioPage(page);
        await dropdownCheckboxRadioPage.selectPythonDropdown();
    });

    test('Verify Default Checkboxes', async ({ page }) => {
        const dropdownCheckboxRadioPage = new DropdownCheckboxRadioPage(page);
        await dropdownCheckboxRadioPage.verifyDefaultCheckboxes();
    });

    test('Select All Checkboxes', async ({ page }) => {
        const dropdownCheckboxRadioPage = new DropdownCheckboxRadioPage(page);
        await dropdownCheckboxRadioPage.selectAllCheckboxes();
    });

    test('Verify All Radio Buttons', async ({ page }) => {
        const dropdownCheckboxRadioPage = new DropdownCheckboxRadioPage(page);
        await dropdownCheckboxRadioPage.verifyAllRadioButtons();
    });

    test('Verify Selected and Disabled Section', async ({ page }) => {
        const dropdownCheckboxRadioPage = new DropdownCheckboxRadioPage(page);
        await dropdownCheckboxRadioPage.verifySelectedAndDisabledSection();
    });
});
