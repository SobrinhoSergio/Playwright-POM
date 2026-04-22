import { test } from '../../fixtures/pagesFixture.js';

test.describe('Teste funcional de Login', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.acessar();
  });

  test('Deve realizar login com sucesso', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await loginPage.validarLoginSucesso();
    await loginPage.validarLoginURLSucesso();
  });

  test('Deve validar erro de login incorreto', async ({ loginPage }) => {
    await loginPage.login('usuarioIncorreto', 'secret_sauce');

    await loginPage.validarErroLogin();
  });

  test('Deve validar erro de senha incorreta', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'senhaIncorreta');

    await loginPage.validarErroLogin();
  });

  test('Deve monstrar mensagem de Usuário obrigatório', async ({ loginPage }) => {
    await loginPage.login('', 'secret_sauce');

    await loginPage.validarUsuarioObrigatorio();
  });

  test('Deve monstrar mensagem de Senha obrigatória', async ({ loginPage }) => {
    await loginPage.login('standard_user', '');

    await loginPage.validarSenhaObrigatoria();
  });

  test('Deve monstrar mensagem de Usuário vazios', async ({ loginPage }) => {
    await loginPage.login('', '');

    await loginPage.validarUsuarioObrigatorio();
  });

});