
// Import the test function and Chromium browser from Playwright Test.
import test, { chromium, expect } from "@playwright/test";

// Declare a test case using the Playwright Test method.
test("Salesforce Login Functionality", async ({ page }) => {
    
    // Step1 Navigate to the salesforce login application URL.
    await page.goto("https://login.salesforce.com/");

    // Verify Salesforce login page
    await expect(page).toHaveURL("https://login.salesforce.com/");

    // Login with Username buttomn

    await page.getByRole("link", { name: "Log In with Username" }).click();

    await page.waitForTimeout(3000);

    // Locate the username textbox using its accessible role and name.
    await expect(page.getByRole("textbox", { name: "Username" })).toBeVisible();
    await page.getByRole("textbox", { name: "Username" }).fill("sivajothibabu7.4303262d15f1@agentforce.com");
    await page.waitForTimeout(3000);
    await page.getByRole("button", { name: "Log In" }).click();

    // Locate the Password textbox using its accessible role and name
    await expect(page.getByRole("textbox", { name: "Password" })).toBeVisible();
    await page.getByRole("textbox", { name: "Password" }).fill("Aarudhra@2026");
    await page.waitForTimeout(3000);

    //Remember me
    await expect(page.getByRole("checkbox", { name: "Remember me" })).toBeVisible();
    await page.getByRole("checkbox", { name: "Remember me" }).check();

    //ForgotPassword And Custom Domain
    await expect(page.getByRole("link", { name: "Forgot Your Password?" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Use Custom Domain" })).toBeVisible();

    //Login the button
    await page.getByRole("button", { name: "Log In" }).click();
    await page.waitForTimeout(3000);

    //Enter Codes 

    await page.getByRole("textbox", { name: "Verification Code" }).fill("465450");

    // //After Mobile verification should verify
    await page.getByRole("button", { name: "Verify" }).click();
});