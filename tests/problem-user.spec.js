import { test, expect, PASSWORD } from './fixtures.js';

const pengguna = ['standard_user', 'problem_user'];

for (const user of pengguna) {
  test(`urutkan harga termurah: ${user}`, async ({ loginPage, inventoryPage }) => {
        // Bug 1: pengurutan harga tidak bekerja pada problem_user
    test.fail(user === 'problem_user', 'Bug: pengurutan harga low to high tidak berfungsi');
    await loginPage.goto();
    await loginPage.login(user, PASSWORD);
    await inventoryPage.sortBy('lohi');
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    const urut = [...harga].sort((a, b) => a - b);
    expect(harga).toEqual(urut);
  });

  test(`checkout sampai Overview: ${user}`, async ({
    loginPage, inventoryPage, cartPage, checkoutPage, page,
  }) => {
        // Bug 2: kolom Last Name tidak terisi sehingga checkout tidak lanjut
    test.fail(user === 'problem_user', 'Bug: isian form checkout salah, Last Name kosong');
    await loginPage.goto();
    await loginPage.login(user, PASSWORD);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInformation({
      firstName: 'Budi', lastName: 'Santoso', postalCode: '28711',
    });
    await expect(page).toHaveURL(/checkout-step-two\.html/);
  });
}