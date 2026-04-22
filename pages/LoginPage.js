import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;

    this.username = page.locator('[data-test="username"]');
    this.password = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.error = page.locator('[data-test="error"]');
    this.title = page.locator('.header_secondary_container > span');
  }

  async acessar() {
    await this.page.goto('/');
  }

  async login(usuario, senha) {
    if (usuario) await this.username.fill(usuario);
    if (senha) await this.password.fill(senha);

    await this.loginButton.click();
  }

  async validarLoginSucesso() {
    await expect(this.title).toHaveText('Products');
  }

  async validarLoginURLSucesso() {
    await expect(this.page).toHaveURL(/inventory/);
  }

  async validarErroLogin() {
    await expect(this.error)
      .toContainText('Username and password do not match');
  }

  async validarUsuarioObrigatorio() {
    await expect(this.error)
      .toContainText('Username is required');
  }

  async validarSenhaObrigatoria() {
    await expect(this.error)
      .toContainText('Password is required');
  }
}