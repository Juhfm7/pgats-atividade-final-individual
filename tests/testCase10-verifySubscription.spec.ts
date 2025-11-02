import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import testData from "../data/testData.json";

test.describe("Test Case 10: Verify Subscription in home page", () => {
  test("should successfully subscribe to newsletter from home page", async ({
    page,
  }) => {
    const homePage = new HomePage(page);

    // Step 1: Navigate to home page
    await homePage.navigateToHome();

    // Step 2: Verify that home page is visible successfully
    await homePage.verifyHomePageVisible();

    // Step 3: Scroll down to footer
    await homePage.scrollToSubscription();

    // Step 4: Verify text 'SUBSCRIPTION'
    // (Handled in scrollToSubscription method)

    // Step 5: Enter email address in input and click arrow button
    await homePage.subscribeToNewsletter(testData.subscription.email);

    // Step 6: Verify success message 'You have been successfully subscribed!' is visible
    await homePage.verifySubscriptionSuccess();
  });
});
