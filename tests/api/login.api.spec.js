import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test.describe('API - Testes funcionais', () => {

  test('Deve realizar login com sucesso', async ({ request }) => {

    const response = await request.post('http://localhost:3000/login', {
      data: {
        email: 'fulano@qa.com',
        password: 'teste'
      }
    });

    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.message).toBe('Login realizado com sucesso');
  });

  test('Deve validar senha incorreta', async ({ request }) => {

    const response = await request.post('http://localhost:3000/login', {
      data: {
        email: 'fulano@qa.com',
        password: 'SenhaIncorreta'
      }
    });

    const body = await response.json();

    expect(response.status()).toBe(401);
    expect(body.message).toBe('Email e/ou senha inválidos');
  });

  test('Deve criar produto com sucesso', async ({ request }) => {

    // LOGIN
    const loginResponse = await request.post('http://localhost:3000/login', {
      data: {
        email: 'fulano@qa.com',
        password: 'teste'
      }
    });

    const loginBody = await loginResponse.json();
    const token = loginBody.authorization;

    // PRODUTO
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
    expect(body.message).toBe('Cadastro realizado com sucesso');
    expect(body._id).toBeTruthy();
  });

});