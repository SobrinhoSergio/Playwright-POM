# Projeto de Automação com Playwright

Este projeto foi desenvolvido para automatizar testes **E2E (interface)** e **API**, utilizando **Playwright** com organização baseada em **Page Objects**, cobrindo os fluxos de **Login**, **Produtos** e **Carrinho**.

---

## Tecnologias utilizadas

* **Playwright**
* **JavaScript**
* **Faker**
* **Serverest** (API para testes)

---

## Estrutura do projeto

```bash
POM-PLAYWRIGHT/
│── pages/
│   ├── CartPage.js
│   ├── LoginPage.js
│   └── ProductsPage.js
│
│── tests/
│   ├── api/
│   │   ├── login.api.spec.js
│   │   └── products.api.spec.js
│   │
│   ├── Cart/
│   │   └── cart.spec.js
│   │
│   ├── Login/
│   │   └── login.spec.js
│   │
│   └── Products/
│       └── products.spec.js
│
│── playwright.config.js
│── package.json
│── README.md
```

---

## Funcionalidades testadas

### Testes UI

* Login de usuário
* Adição de produtos ao carrinho
* Validação do carrinho

### Testes API

* Autenticação de usuário
* Cadastro de produtos
* Validação de respostas da API

---

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
```

### 2. Acessar a pasta do projeto

```bash
cd POM-PLAYWRIGHT
```

### 3. Instalar as dependências

```bash
npm install
```

---

## Testes de API

Este projeto utiliza a **Serverest**, uma API criada para testes automatizados.

### Iniciar a API:

```bash
npx serverest@latest
```

Após iniciar, a API estará disponível em:

```bash
http://localhost:3000
```

Documentação da API:

```bash
http://localhost:3000/docs
```

---

## Executar os testes

### Executar testes com interface gráfica:

```bash
npx playwright test --ui --headed
```

### Executar todos os testes no terminal:

```bash
npx playwright test
```

### Executar apenas testes de API:

```bash
npx playwright test tests/api
```

---

## Relatório de testes

Após a execução, o relatório pode ser aberto com:

```bash
npx playwright show-report
```

---

## Objetivo

Este projeto tem como objetivo praticar:

* Automação de testes E2E
* Automação de testes de API
* Estruturação com Page Objects
* Organização e escalabilidade dos testes com Playwright

---

Feito para fins de estudo e evolução na área de **Qualidade de Software e Automação de Testes**.
