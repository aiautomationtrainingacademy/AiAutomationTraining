import { test, expect } from '@playwright/test';

test.describe('API testing basics for students', () => {
  test.beforeEach(async ({ request }, testInfo) => {
    console.log(`\n=== Before each test: ${testInfo.title} ===`);
    console.log('This hook runs before every API test.');
    console.log('It helps us understand the test setup phase and confirm the request fixture is ready.');
    console.log('Request fixture available?:', !!request);
  });



  test('GET all products list returns a successful response with products', async ({ request }) => {
    console.log('Step 1: Sending GET request to /api/productsList');
    const response = await request.get('/api/productsList');

    console.log('Step 2: Checking HTTP status and success flag');
    console.log('Status code:', response.status());
    console.log('Is response OK?:', response.ok());
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    console.log('Step 3: Reading JSON response body');
    const body = await response.json();
    console.log('Response JSON:', body);

    console.log('Step 4: Validating response structure');
    console.log('responseCode:', body.responseCode);
    console.log('Total products returned:', body.products.length);
    console.log('First product name:', body.products[0].name);
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);
    expect(body.products[0].name).toBe('Blue Top');
  });

  test('POST search product returns only matching products', async ({ request }) => {
    const searchValue = 'Blue Top';

    console.log('Step 1: Preparing POST request for product search');
    console.log('Search keyword:', searchValue);

    const response = await request.post('/api/searchProduct', {
      form: {
        search_product: searchValue,
      },
    });

    console.log('Step 2: Checking search response');
    console.log('Status code:', response.status());
    console.log('Is response OK?:', response.ok());
    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    console.log('Step 3: Reading JSON search results');
    const body = await response.json();
    console.log('Search response JSON:', body);

    console.log('Step 4: Verifying the matching product appears in results');
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    const matchedProduct = body.products.find((product: any) => product.name === searchValue);
    console.log('Matched product object:', matchedProduct);
    expect(matchedProduct).toBeTruthy();
    expect(matchedProduct.name).toBe(searchValue);
  });
  
    test.afterEach(async ({ request }, testInfo) => {
    console.log(`\n=== After each test: ${testInfo.title} ===`);
    console.log('This hook runs after every API test.');
    console.log('It is useful for cleanup, logging, and understanding the test lifecycle.');
    console.log('Request fixture still available?:', !!request);
  });
});
