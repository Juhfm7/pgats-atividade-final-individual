import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { ProductsPage } from "../pages/ProductsPage";
import { ProductDetailPage } from "../pages/ProductDetailPage";

test.describe("Test Case 8: Verify All Products and product detail page", () => {
  test("should verify all products and product detail page", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);
    const productDetailPage = new ProductDetailPage(page);

    // Step 1: Navigate to home page
    await homePage.navigateToHome();

    // Step 2: Verify that home page is visible successfully
    await homePage.verifyHomePageVisible();

    // Step 3: Click on 'Products' button
    await homePage.clickProducts();

    // Step 4: Verify user is navigated to ALL PRODUCTS page successfully
    await productsPage.verifyAllProductsPageVisible();

    // Step 5: The products list is visible
    await productsPage.verifyProductsListVisible();

    // Step 6: Click on 'View Product' of first product
    await productsPage.clickFirstProductView();

    // Step 7: User is landed to product detail page
    // Step 8: Verify that detail detail is visible: product name, category, price, availability, condition, brand
    await productDetailPage.verifyProductDetailVisible();
    await productDetailPage.verifyProductImages();
  });
});
