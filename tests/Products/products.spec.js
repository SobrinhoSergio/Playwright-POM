import { test } from '../../fixtures/pagesFixture.js';

test.describe('E2E - Ordenação de produtos', () => {

  const produtosAZ = [
    "Sauce Labs Backpack",
    "Sauce Labs Bike Light",
    "Sauce Labs Bolt T-Shirt",
    "Sauce Labs Fleece Jacket",
    "Sauce Labs Onesie",
    "Test.allTheThings() T-Shirt (Red)"
  ];

  const produtosZA = [...produtosAZ].reverse();

  const produtosLowPrice = [
    { name: "Sauce Labs Onesie", price: "$7.99" },
    { name: "Sauce Labs Bike Light", price: "$9.99" },
    { name: "Sauce Labs Bolt T-Shirt", price: "$15.99" }
  ];

  const produtosHighPrice = [
    { name: "Sauce Labs Fleece Jacket", price: "$49.99" },
    { name: "Sauce Labs Backpack", price: "$29.99" },
    { name: "Sauce Labs Bolt T-Shirt", price: "$15.99" }
  ];

  test.beforeEach(async ({ page, loginPage, productsPage }) => {
    await page.goto('/');
    await loginPage.login('standard_user', 'secret_sauce');
    await productsPage.validarTelaProdutos();
  });

  test('Ordenar A → Z', async ({ productsPage }) => {
    await productsPage.ordenar('Name (A to Z)');

    for (const [index, produto] of produtosAZ.entries()) {
      await productsPage.validarProduto(index, produto);
    }
  });

  test('Ordenar Z → A', async ({ productsPage }) => {
    await productsPage.ordenar('Name (Z to A)');

    for (const [index, produto] of produtosZA.entries()) {
      await productsPage.validarProduto(index, produto);
    }
  });

  test('Ordenar por menor preço', async ({ productsPage }) => {
    await productsPage.ordenar('Price (low to high)');

    for (const [index, produto] of produtosLowPrice.entries()) {
      await productsPage.validarProdutoComPreco(index, produto.name, produto.price);
    }
  });

  test('Ordenar por maior preço', async ({ productsPage }) => {
    await productsPage.ordenar('Price (high to low)');

    for (const [index, produto] of produtosHighPrice.entries()) {
      await productsPage.validarProdutoComPreco(index, produto.name, produto.price);
    }
  });

});