import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SignupLoginPage } from "../pages/SignupLoginPage";
import { AccountInfoPage } from "../pages/AccountInfoPage";
import { AccountCreatedPage } from "../pages/AccountCreatedPage";
import { TestUtils } from "../utils/TestUtils";
import testData from "../data/testData.json";

test.describe("Test Case 1: Register User", () => {
  test("should successfully register a new user", async ({ page }) => {
    const homePage = new HomePage(page);
    const signupLoginPage = new SignupLoginPage(page);
    const accountInfoPage = new AccountInfoPage(page);
    const accountCreatedPage = new AccountCreatedPage(page);

    // Generate unique data for this test
    const uniqueEmail = TestUtils.generateUniqueEmail();
    const uniqueName = TestUtils.generateUniqueUsername();
    const userData = {
      ...testData.validUser,
      email: uniqueEmail,
      name: uniqueName,
    };

    // Step 1: Navigate to home page
    await homePage.navigateToHome();

    // Step 2: Verify that home page is visible successfully
    await homePage.verifyHomePageVisible();

    // Step 3: Click on 'Signup / Login' button
    await homePage.clickSignupLogin();

    // Step 4: Verify 'New User Signup!' is visible
    await signupLoginPage.verifySignupFormVisible();

    // Step 5: Enter name and email address
    await signupLoginPage.signupUser(userData.name, userData.email);

    // Step 6: Verify that 'ENTER ACCOUNT INFORMATION' is visible
    await accountInfoPage.verifyAccountInfoPageVisible();

    // Step 7: Fill details: Title, Name, Email, Password, Date of birth
    await accountInfoPage.fillAccountInformation(userData);

    // Step 8: Select checkbox 'Sign up for our newsletter!'
    // Step 9: Select checkbox 'Receive special offers from our partners!'
    // (These are handled in fillAccountInformation)

    // Step 10: Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
    // (Also handled in fillAccountInformation)

    // Step 11: Click 'Create Account button'
    await accountInfoPage.createAccount();

    // Step 12: Verify that 'ACCOUNT CREATED!' is visible
    await accountCreatedPage.verifyAccountCreated();

    // Step 13: Click 'Continue' button
    await accountCreatedPage.clickContinue();

    // Step 14: Verify that 'Logged in as username' is visible
    await homePage.verifyUserLoggedIn(userData.name);

    // Step 15: Click 'Delete Account' button
    await homePage.clickDeleteAccount();

    // Step 16: Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
    await expect(page.locator("text=Account Deleted!")).toBeVisible();
  });
});
