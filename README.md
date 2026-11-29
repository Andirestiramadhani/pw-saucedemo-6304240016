# Otomasi Pengujian dengan Playwright

![Playwright Tests](https://github.com/Andirestiramadhani/pw-saucedemo-6304240016/actions/workflows/playwright.yml/badge.svg)

Test E2E untuk aplikasi Swag Labs (https://www.saucedemo.com) memakai Playwright dan GitHub Actions.

## Cara menjalankan di lokal
1. Pasang dependensi: `npm install`
2. Pasang browser: `npx playwright install`
3. Jalankan semua test: `npx playwright test`
4. Buka report: `npx playwright show-report`

## Struktur folder
```
pw-saucedemo/
├── .github/workflows/playwright.yml
├── pages/        (page object)
├── tests/        (file test dan fixture)
├── playwright.config.js
└── package.json
```