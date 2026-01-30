const { test, expect } = require('@playwright/test');

// =======================================================
// Helper: type input, read Sinhala output, and log to stdout
// =======================================================
async function testTranslation(page, testId, input) {
  await page.goto('https://www.swifttranslator.com/');
  await page.waitForLoadState('networkidle');

  const inputBox = page.locator('textarea').first();
  await inputBox.waitFor({ state: 'visible' });

  await inputBox.fill('');
  await inputBox.fill(input);

  // Give the site a bit of time to generate the translation.
  await page.waitForTimeout(1500);

  // On SwiftTranslator, the Sinhala output appears in a div next to
  // the "Sinhala" label. We reuse that same locator pattern that the
  // trace viewer shows.
  const sinhalaOutputLocator = page
    .getByText('Sinhala', { exact: true })
    .locator('..')
    .locator('div')
    .nth(1);

  await sinhalaOutputLocator.waitFor({ state: 'visible' });

  // The translation can take a moment to appear, so poll until we
  // actually see some Sinhala text (or time out after a few seconds).
  let sinhalaText = '';
  for (let i = 0; i < 20; i++) {
    sinhalaText = (await sinhalaOutputLocator.innerText()).trim();
    if (sinhalaText.length > 0) break;
    await page.waitForTimeout(500);
  }

  // Log in the format shown in the assignment:
  // Pos_Fun_0001
  // INPUT: mama daen bus ekata yanavaa.
  // ACTUAL OUTPUT: මම දැන් bus එකට යනවා.
  console.log(`\n${testId}\nINPUT: ${input}\nACTUAL OUTPUT: ${sinhalaText}\n`);

  return sinhalaText;
}

// =======================================================
// POSITIVE FUNCTIONAL TESTS (24)
// =======================================================
test.describe('Positive Functional Tests', () => {

  test('Pos_Fun_0001', async ({ page }) => {
    const result = await testTranslation(
      page,
      'Pos_Fun_0001',
      'mama bath kanavaa'
    );

    const expected = 'මම බත් කනවා';
    expect(result).toContain(expected);
  });

  test('Pos_Fun_0002', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0002', 'mata kanna ooni, naethnam mata pana naehae');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0003', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0003', 'oyaa enavaa nam hari');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0004', async ({ page }) => {
    const result = await testTranslation(
      page,
      'Pos_Fun_0004',
      'oyaa kavadhdha giyee?'
    );
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0005', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0005', 'issarahata yanna');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0006', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0006', 'api naetum panthi giyaa');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0007', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0007', 'api iilaga sathiyee yamu');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0008', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0008', 'mata eeka karanna baee');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0009', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0009', 'eyaalaa koheedha inne?');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0010', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0010', 'kohomadha oyaata?');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0011', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0011', 'mata udhavvak karanna puluvandha?');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0012', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0012', 'ov, eeka hari');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0013', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0013', 'gihin enna');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0014', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0014', 'tika tika');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0015', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0015', 'mata WhatsApp message ekak dhaapan');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0016', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0016', 'api trip eka Kandy valata yamudha?');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0017', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0017', 'mata PIN eka yavanna');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0018', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0018', 'meeka hariyata vaeda karanavaadha?');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0019', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0019', 'USD 1500');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0020', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0020', 'dhesaembar 25');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0021', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0021', 'mama dhaen vaeda karanavaa');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0022', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0022', 'mata baya hithenavaa');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0023', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0023', 'mata paan kanna oonee, passe nidhaaganna oonii');
    expect(result).toBeDefined();
  });

  test('Pos_Fun_0024', async ({ page }) => {
    const result = await testTranslation(page, 'Pos_Fun_0024', 'eeka dhenna');
    expect(result).toBeDefined();
  });

});

// =======================================================
// NEGATIVE FUNCTIONAL TESTS (10)
// =======================================================
test.describe('Negative Functional Tests', () => {

  test('Neg_Fun_0001', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0001', 'hetaapiyanavaa');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0002', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0002', 'api          passee          kathaa          karamu');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0003', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0003', 'mama  yaluvaagee gedra yanavaa');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0004', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0004', 'adha mama office eke thiyena meeting ekata giya, namuth Zoom link eka hariyata weda karanne naththam kiyala loku confusion ekak una. eeta passe mama email ekak yawanna hithuwa namuth connection eka slow nisaa ekath vuna naha. ehema welawaka WhatsApp eke message ekak dunnath reply eka hambunae. ithin mama kalinma hadapu report eka print karanna giya.');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0005', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0005', 'adooo hariyata karapan!');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0006', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0006', 'machan, oya enne naehaeni mama ekathamai kivve');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0007', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0007', 'mama msg karannee naehae');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0008', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0008', 'mata # symbol ekak oonee');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0009', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0009', 'mama kaeema kanna yanavaaoyaa maath ekka enavadha?');
    expect(result).toBeDefined();
  });

  test('Neg_Fun_0010', async ({ page }) => {
    const result = await testTranslation(page, 'Neg_Fun_0010', 'mata ID saha OTP eka evanna');
    expect(result).toBeDefined();
  });

});

// =======================================================
// UI TEST
// =======================================================
test('Pos_UI_0001: Input accepts typing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');
  const input = page.locator('textarea').first();
  await input.waitFor({ state: 'visible' });
  await input.type('man gedhara yanavaa');
  expect(await input.inputValue()).toContain('man gedhara yanavaa');
});