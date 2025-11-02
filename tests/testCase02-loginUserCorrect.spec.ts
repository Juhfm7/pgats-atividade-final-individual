import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SignupLoginPage } from "../pages/SignupLoginPage";
import { AccountInfoPage } from "../pages/AccountInfoPage";
import { AccountCreatedPage } from "../pages/AccountCreatedPage";
import { TestUtils } from "../utils/TestUtils";
import testData from "../data/testData.json";

test.describe("Test Case 2: Login User with correct email and password", () => {
  test("should successfully login with valid credentials", async ({ page }) => {
    const homePage = new HomePage(page);
    const signupLoginPage = new SignupLoginPage(page);
    const accountInfoPage = new AccountInfoPage(page);
    const accountCreatedPage = new AccountCreatedPage(page);

    // Generate unique user data for this test
    const uniqueEmail = TestUtils.generateUniqueEmail();
    const uniqueName = TestUtils.generateUniqueUsername();
    const userData = {
      ...testData.validUser,
      email: uniqueEmail,
      name: uniqueName,
    };

    // SETUP: First register a user that we can login with
    await homePage.navigateToHome();
    await homePage.clickSignupLogin();
    await signupLoginPage.signupUser(userData.name, userData.email);
    await accountInfoPage.fillAccountInformation(userData);
    await accountInfoPage.createAccount();
    await accountCreatedPage.verifyAccountCreated();
    await accountCreatedPage.clickContinue();

    // Logout to prepare for login test
    await homePage.clickLogout();

    // TEST CASE 2 STARTS HERE
    // Step 1: Navigate to home page
    await homePage.navigateToHome();

    // Step 2: Verify that home page is visible successfully
    await homePage.verifyHomePageVisible();

    // Step 3: Click on 'Signup / Login' button
    await homePage.clickSignupLogin();

    // Step 4: Verify 'Login to your account' is visible
    await signupLoginPage.verifyLoginFormVisible();

    // Step 5: Enter correct email address and password
    await signupLoginPage.loginUser(userData.email, userData.password);

    // Step 6: Verify that 'Logged in as username' is visible
    await homePage.verifyUserLoggedIn(userData.name);

    // Step 7: Click 'Delete Account' button
    await homePage.clickDeleteAccount();

    // Step 8: Verify that 'ACCOUNT DELETED!' is visible
    await expect(page.locator("text=Account Deleted!")).toBeVisible();
  });
});
