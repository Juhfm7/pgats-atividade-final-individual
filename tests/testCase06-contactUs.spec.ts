import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { ContactUsPage } from "../pages/ContactUsPage";
import testData from "../data/testData.json";

test.describe("Test Case 6: Contact Us Form", () => {
  test("should successfully submit contact us form", async ({ page }) => {
    const homePage = new HomePage(page);
    const contactUsPage = new ContactUsPage(page);

    // Step 1: Navigate to home page
    await homePage.navigateToHome();

    // Step 2: Verify that home page is visible successfully
    await homePage.verifyHomePageVisible();

    // Step 3: Click on 'Contact Us' button
    await homePage.clickContactUs();

    // Step 4: Verify 'GET IN TOUCH' is visible
    await contactUsPage.verifyContactUsPageVisible();

    // Step 5: Enter name, email, subject and message
    await contactUsPage.fillContactForm(testData.contactForm);

    // Step 6: Upload file (Optional - creating a simple text file)
    // Note: For demo purposes, we'll skip file upload to avoid dependencies

    // Step 7: Click 'Submit' button
    await contactUsPage.submitForm();

    // Step 8: Click OK button on alert
    // (Handled in submitForm method)

    // Step 9: Verify success message is visible
    await contactUsPage.verifySuccessMessage();

    // Step 10: Click 'Home' button and verify navigated to home page
    await contactUsPage.clickHome();
    await homePage.verifyHomePageVisible();
  });
});
