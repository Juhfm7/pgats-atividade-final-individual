import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SignupLoginPage } from "../pages/SignupLoginPage";
import testData from "../data/testData.json";

test.describe("Test Case 5: Register User with existing email", () => {
  test("should show error for existing email", async ({ page }) => {
    const homePage = new HomePage(page);
    const signupLoginPage = new SignupLoginPage(page);

    // Step 1: Navigate to home page
    await homePage.navigateToHome();

    // Step 2: Verify that home page is visible successfully
    await homePage.verifyHomePageVisible();

    // Step 3: Click on 'Signup / Login' button
    await homePage.clickSignupLogin();

    // Step 4: Verify 'New User Signup!' is visible
    await signupLoginPage.verifySignupFormVisible();

    // Step 5: Enter name and already registered email address
    await signupLoginPage.signupUser(
      testData.existingUser.name,
      testData.existingUser.email
    );

    // Step 6: Verify error 'Email Address already exist!' is visible
    await signupLoginPage.verifySignupError();
  });
});
