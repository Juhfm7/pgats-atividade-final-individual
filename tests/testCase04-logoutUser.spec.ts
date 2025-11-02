import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SignupLoginPage } from "../pages/SignupLoginPage";
import { AccountInfoPage } from "../pages/AccountInfoPage";
import { AccountCreatedPage } from "../pages/AccountCreatedPage";
import testData from "../data/testData.json";

test.describe("Test Case 4: Logout User", () => {
  test("should successfully logout user", async ({ page }) => {
    const homePage = new HomePage(page);
    const signupLoginPage = new SignupLoginPage(page);
    const accountInfoPage = new AccountInfoPage(page);
    const accountCreatedPage = new AccountCreatedPage(page);

    // Generate unique user data
    const timestamp = Date.now();
    const testUser = {
      name: `LogoutTestUser${timestamp}`,
      email: `logouttest${timestamp}@example.com`,
      password: "Test@123",
    };

    // Step 1: Navigate to home page
    await homePage.navigateToHome();

    // Step 2: Verify that home page is visible successfully
    await homePage.verifyHomePageVisible();

    // Step 3: Click on 'Signup / Login' button
    await homePage.clickSignupLogin();

    // Step 4: Register a new user first
    await signupLoginPage.signupUser(testUser.name, testUser.email);
    await accountInfoPage.fillAccountInformation({
      ...testData.validUser,
      name: testUser.name,
      email: testUser.email,
      password: testUser.password,
    });
    await accountInfoPage.createAccount();
    await accountCreatedPage.verifyAccountCreated();
    await accountCreatedPage.clickContinue();

    // Step 5: Verify that user is logged in
    await homePage.verifyUserLoggedIn(testUser.name);

    // Step 6: Click 'Logout' button
    await homePage.clickLogout();

    // Step 7: Verify that user is navigated to login page and logged out
    await homePage.verifyUserLoggedOut();

    // Step 8: Verify can login again with same credentials
    await signupLoginPage.verifyLoginFormVisible();
    await signupLoginPage.loginUser(testUser.email, testUser.password);
    await homePage.verifyUserLoggedIn(testUser.name);
  });
});
