import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

let token;

test.describe('API - Produtos', () => {

  test.beforeAll(async ({ request }) => {

    const response = await request.post('http://localhost:3000/login', {
      data: {
        email: 'fulano@qa.com',
        password: 'teste'
      }
    });

    const body = await response.json();
    token = body.authorization;
  });

  test('Deve cadastrar um produto com sucesso', async ({ request }) => {

    const produto = {
      nome: faker.commerce.productName(),
      preco: faker.number.int({ min: 10, max: 500 }),
      descricao: faker.commerce.productDescription(),
      quantidade: faker.number.int({ min: 1, max: 20 })
    };

    const response = await request.post('http://localhost:3000/produtos', {
      headers: {
        authorization: token
      },
      data: produto
    });

    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(produto.nome).toBeTruthy();
    expect(body.message).toBe('Cadastro realizado com sucesso');
  });

});