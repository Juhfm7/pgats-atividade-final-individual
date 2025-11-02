import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { ProductsPage } from "../pages/ProductsPage";
import testData from "../data/testData.json";

test.describe("Test Case 9: Search Product", () => {
  test("should successfully search for products", async ({ page }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);

    // Step 1: Navigate to home page
    await homePage.navigateToHome();

    // Step 2: Verify that home page is visible successfully
    await homePage.verifyHomePageVisible();

    // Step 3: Click on 'Products' button
    await homePage.clickProducts();

    // Step 4: Verify user is navigated to ALL PRODUCTS page successfully
    await productsPage.verifyAllProductsPageVisible();

    // Step 5: Enter product name in search input and click search button
    await productsPage.searchProduct(testData.searchProduct.searchTerm);

    // Step 6: Verify 'SEARCHED PRODUCTS' is visible
    await productsPage.verifySearchedProducts();

    // Step 7: Verify all the products related to search are visible
    await productsPage.verifySearchResults(testData.searchProduct.searchTerm);
  });
});
