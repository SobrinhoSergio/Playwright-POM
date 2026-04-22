import { test } from '../../fixtures/pagesFixture.js';

test.describe('E2E - Carrinho', () => {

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

  test('Deve adicionar produtos e validar ordem crescente de preço', async ({ productsPage, cartPage }) => {
    await productsPage.ordenar('Price (low to high)');

    for (const produto of produtosLowPrice) {
      await productsPage.adicionarProduto(produto.name);
    }

    await productsPage.abrirCarrinho();

    await cartPage.validarQuantidade(3);

    for (const [index, produto] of produtosLowPrice.entries()) {
      await cartPage.validarProduto(index, produto.name, produto.price);
    }
  });

  test('Deve adicionar produtos e validar ordem decrescente de preço', async ({ productsPage, cartPage }) => {
    await productsPage.ordenar('Price (high to low)');

    for (const produto of produtosHighPrice) {
      await productsPage.adicionarProduto(produto.name);
    }

    await productsPage.abrirCarrinho();

    await cartPage.validarQuantidade(3);

    for (const [index, produto] of produtosHighPrice.entries()) {
      await cartPage.validarProduto(index, produto.name, produto.price);
    }
  });

  test('Deve adicionar e remover o mesmo produto do carrinho', async ({ productsPage, cartPage }) => {
    await productsPage.adicionarProduto('Sauce Labs Onesie');

    await productsPage.validarQuantidadeCarrinho(1);

    await productsPage.abrirCarrinho();

    await cartPage.validarProdutoNoCarrinho('Sauce Labs Onesie');

    await cartPage.removerProduto('Sauce Labs Onesie');

    await cartPage.validarCarrinhoVazio();
  });

});