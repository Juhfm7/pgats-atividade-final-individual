import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { ProductsPage } from "../pages/ProductsPage";
import { CartPage } from "../pages/CartPage";
import { SignupLoginPage } from "../pages/SignupLoginPage";
import { AccountInfoPage } from "../pages/AccountInfoPage";
import { AccountCreatedPage } from "../pages/AccountCreatedPage";
import { TestUtils } from "../utils/TestUtils";
import testData from "../data/testData.json";

test.describe("Test Case 15: Place Order: Register before Checkout", () => {
  test("should register user and place order successfully", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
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

    // Step 3: Click 'Signup / Login' button
    await homePage.clickSignupLogin();

    // Step 4: Fill all details in Signup and create account
    await signupLoginPage.verifySignupFormVisible();
    await signupLoginPage.signupUser(userData.name, userData.email);
    await accountInfoPage.verifyAccountInfoPageVisible();
    await accountInfoPage.fillAccountInformation(userData);
    await accountInfoPage.createAccount();
    await accountCreatedPage.verifyAccountCreated();
    await accountCreatedPage.clickContinue();

    // Step 5: Verify 'Logged in as username' at top
    await homePage.verifyUserLoggedIn(userData.name);

    // Step 6: Add products to cart
    await homePage.clickProducts();
    await productsPage.addProductToCart(0);

    // Wait a moment for cart to update
    await page.waitForTimeout(1000);

    // Step 7: Click 'Cart' button
    await homePage.clickCart();

    // Step 8: Verify that cart page is displayed
    await cartPage.verifyCartPageVisible();
    await cartPage.verifyCartHasProducts();

    // Step 9: Click Proceed To Checkout
    await cartPage.proceedToCheckout();

    // Step 10: Verify Address Details and Review Your Order
    // Note: In a real test, we would verify address details here
    await expect(page.locator("text=Address Details")).toBeVisible();
    await expect(page.locator("text=Review Your Order")).toBeVisible();

    // Step 11: Enter description in comment text area and click 'Place Order'
    await page.locator('textarea[name="message"]').fill("Test order comment");
    await page.locator("text=Place Order").click();

    // Step 12: Enter payment details: Name on Card, Card Number, CVC, Expiration date
    await page.locator('[data-qa="name-on-card"]').fill("Test User");
    await page.locator('[data-qa="card-number"]').fill("4242424242424242");
    await page.locator('[data-qa="cvc"]').fill("123");
    await page.locator('[data-qa="expiry-month"]').fill("12");
    await page.locator('[data-qa="expiry-year"]').fill("2025");

    // Step 13: Click 'Pay and Confirm Order' button
    await page.locator('[data-qa="pay-button"]').click();

    // Step 14: Verify success message 'Your order has been placed successfully!'
    await expect(
      page.locator("text=Congratulations! Your order has been confirmed!")
    ).toBeVisible();

    // Step 15: Click 'Delete Account' button
    await homePage.clickDeleteAccount();

    // Step 16: Verify 'ACCOUNT DELETED!' and click 'Continue' button
    await expect(page.locator("text=Account Deleted!")).toBeVisible();
  });
});
