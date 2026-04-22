import { expect } from '@playwright/test';

export class ProductsPage {
  constructor(page) {
    this.page = page;

    this.sort = page.locator('[data-test="product-sort-container"]');
    this.productName = page.locator('.inventory_item_name');
    this.productItem = page.locator('.inventory_item');
    this.productPrice = page.locator('.inventory_item_price');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartButton = page.locator('.shopping_cart_link');
    this.title = page.locator('[data-test="title"]');
  }

  async validarTelaProdutos() {
    await expect(this.title).toHaveText('Products');
  }

  async ordenar(ordem) {
    await this.sort.selectOption({ label: ordem });
  }

  async adicionarProduto(nomeProduto) {
    const produto = this.page.locator('.inventory_item').filter({
      has: this.page.locator('.inventory_item_name', { hasText: nomeProduto })
    });

    await produto.getByRole('button', { name: 'Add to cart' }).click();
  }

  async abrirCarrinho() {
    await this.cartButton.click();
  }

  async validarQuantidadeCarrinho(qtd) {
    await expect(this.cartBadge).toHaveText(String(qtd));
  }

  async validarProduto(index, nome) {
    await expect(this.productName.nth(index)).toHaveText(nome);
  }

  async validarProdutoComPreco(index, nome, preco) {
    const produto = this.productItem.nth(index);

    await expect(produto.locator('.inventory_item_name')).toHaveText(nome);
    await expect(produto.locator('.inventory_item_price')).toHaveText(preco);
  }
}