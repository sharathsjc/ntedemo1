import { test, expect } from '@playwright/test';

test.describe('Patient Booking Flow', () => {
  test('should allow a patient to book an appointment', async ({ page }) => {
    // 1. Navigate to the dashboard
    await page.goto('/patient/dashboard');

    // 2. Click on "Book New Appointment"
    await page.click('text=Book New Appointment');

    // 3. Fill the form
    await page.selectOption('select', { label: 'Dr. John Doe (Cardiology)' });
    await page.fill('input[type="datetime-local"]', '2024-12-01T10:30');
    await page.fill('textarea', 'Annual heart checkup');

    // 4. Submit
    await page.click('button:has-text("Confirm Booking")');

    // 5. Verify success message or redirection
    await expect(page.locator('text=Appointment Booked Successfully')).toBeVisible();
    await expect(page.locator('table')).toContainText('Dr. John Doe');
  });

  test('should show error for conflicting slots', async ({ page }) => {
    // Mock existing appointment or perform a booking first
    // Then try to book the same slot again and verify error message
    await page.goto('/patient/book');
    await page.selectOption('select', { label: 'Dr. John Doe (Cardiology)' });
    await page.fill('input[type="datetime-local"]', '2024-12-01T10:30');
    await page.click('button:has-text("Confirm Booking")');

    await expect(page.locator('text=Doctor is not available')).toBeVisible();
  });
});
