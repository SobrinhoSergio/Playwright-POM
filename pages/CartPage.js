import { expect } from '@playwright/test';

export class CartPage {
    constructor(page) {
        this.page = page;

        this.cartItems = page.locator('.cart_item');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async validarQuantidade(qtd) {
        await expect(this.cartItems).toHaveCount(qtd);
    }

    async validarProduto(index, nome, preco) {
        const item = this.cartItems.nth(index);

        await expect(item.locator('.inventory_item_name')).toContainText(nome);
        await expect(item.locator('.inventory_item_price')).toContainText(preco);
        }

    async removerProduto(nome) {
        const produto = this.page.locator('.cart_item').filter({
            has: this.page.locator('.inventory_item_name', { hasText: nome })
    });

    await produto.getByRole('button', { name: 'Remove' }).click();
    }

    async clicarCheckout() {
        await this.checkoutButton.click();
    }

    async validarCarrinhoVazio() {
        await expect(this.cartItems).toHaveCount(0);
    }

    async validarProdutoNoCarrinho(produto) {
        await expect(this.page.locator('.inventory_item_name', { hasText: produto }))
            .toBeVisible();
    }
}