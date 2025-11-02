import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { SignupLoginPage } from "../pages/SignupLoginPage";
import testData from "../data/testData.json";

test.describe("Test Case 3: Login User with incorrect email and password", () => {
  test("should show error message for invalid credentials", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const signupLoginPage = new SignupLoginPage(page);

    // Step 1: Navigate to home page
    await homePage.navigateToHome();

    // Step 2: Verify that home page is visible successfully
    await homePage.verifyHomePageVisible();

    // Step 3: Click on 'Signup / Login' button
    await homePage.clickSignupLogin();

    // Step 4: Verify 'Login to your account' is visible
    await signupLoginPage.verifyLoginFormVisible();

    // Step 5: Enter incorrect email address and password
    await signupLoginPage.loginUser(
      testData.invalidLogin.email,
      testData.invalidLogin.password
    );

    // Step 6: Verify error 'Your email or password is incorrect!' is visible
    await signupLoginPage.verifyLoginError();
  });
});
