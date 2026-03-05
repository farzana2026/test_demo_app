import { test, expect } from '@playwright/test';
import { login } from '../utils/login';

test.beforeEach(async ({ page }) => {
  await login(page);
});

//Test cases 1

test('Verify task and tags in Web Application board', async ({ page }) => {

  // 2️⃣ Navigate to "Web Application"
  await page.click('text=Web Application');

  //await page.waitForLoadState('load');

  // Ensure board loads
  await expect( page.getByRole('banner').getByRole('heading', { name: 'Web Application' }) ).toBeVisible();


  // 3️⃣ Verify task in "To Do" column

    await expect(page.getByText('To Do')).toBeVisible();
   
    await expect(page.getByText('Implement user authentication') ).toBeVisible();

// 4️⃣ Confirm tags
    await expect(page.getByText('Feature').first()).toBeVisible();
    await expect(page.getByText('High Priority').first()).toBeVisible();

});

//Test cases 2
test('Verify Fix navigation bug and tag in Web Application board', async ({ page }) => {

  // Ensure dashboard loads
  await expect(page.getByRole('heading', { name: /projects/i })).toBeVisible();

  // 2️⃣ Navigate to "Web Application"
  await page.getByRole('button', { name: 'Web Application' }).click();

  // 3️⃣ Verify "Fix navigation bug" in "To Do" column
  const todoColumn = page.locator('div').filter({
    has: page.getByText('To Do')
  });

  const taskCard = todoColumn.getByText('Fix navigation bug');
  await expect(taskCard).toBeVisible();

  // 4️⃣ Confirm tag "Bug"
   await taskCard.click();
  //await expect(page.getByText('Bug')).toBeVisible();
  await expect(page.getByText('Bug').first()).toBeVisible();

});

//Test case 3
test('Verify "Design system updates" in In Progress column with Design tag', async ({ page }) => {

  // Navigate to Web Application board
  await page.getByRole('button', { name: 'Web Application' }).click();
 // await expect(page.getByRole('heading', { name: 'Web Application' })).toBeVisible();

  // Locate "In Progress" column
  const inProgressColumn = page.locator('div').filter({
    has: page.getByText('In Progress')
  });

  // Verify task exists
  const taskCard = inProgressColumn.getByText('Design system updates');
  await expect(taskCard).toBeVisible();

  // Verify tag "Design"
  await taskCard.click(); // Open task details
  await expect(page.getByText('Design').first()).toBeVisible();
});

//Test case 4
test('Verify "Push notification system" in Mobile Application To Do column with Feature tag', async ({ page }) => {

  // Navigate to Mobile Application board
  await page.getByRole('button', { name: 'Mobile Application' }).click();
  await expect( page.getByRole('banner').getByRole('heading', { name: 'Mobile Application' }) ).toBeVisible();

  // Locate "To Do" column
  const todoColumn = page.locator('div').filter({
    has: page.getByText('To Do')
  });

  // Verify task exists
  const taskCard = todoColumn.getByText('Push notification system');
  await expect(taskCard).toBeVisible();

  // Verify tag "Feature"
  await taskCard.click(); // Open task details if needed
  await expect(page.getByText('Feature').first()).toBeVisible();

});
 //Test case 5
 test('Verify "Offline mode" in Mobile Application In Progress column with Feature and High Priority tags', async ({ page }) => {

  // Navigate to Mobile Application board
  await page.getByRole('button', { name: 'Mobile Application' }).click();
  //await expect(page.getByRole('heading', { name: 'Mobile Application' })).toBeVisible();

  // Locate "In Progress" column
  const inProgressColumn = page.locator('div').filter({
    has: page.getByText('In Progress')
  });

  // Verify task exists
  const taskCard = inProgressColumn.getByText('Offline mode');
  await expect(taskCard).toBeVisible();

  // Open task details
  await taskCard.click();

  // Confirm tags
  await expect(page.getByText('Feature').first()).toBeVisible();
  await expect(page.getByText('High Priority').first()).toBeVisible();

});

//Test case 6
test('Verify "App icon design" in Mobile Application Done column with Design tag', async ({ page }) => {

  // Navigate to Mobile Application board
  await page.getByRole('button', { name: 'Mobile Application' }).click();
  //await expect(page.getByRole('heading', { name: 'Mobile Application' })).toBeVisible();

  // Locate "Done" column
  const doneColumn = page.locator('div').filter({
    has: page.getByText('Done')
  });

  // Verify task exists
  const taskCard = doneColumn.getByText('App icon design');
  await expect(taskCard).toBeVisible();

  // Open task details
  await taskCard.click();

  // Confirm tag "Design"
  await expect(page.getByText('Design').first()).toBeVisible();

});