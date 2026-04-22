# Projeto de Automação com Playwright + Page Object Model + Fixtures

Este projeto utiliza o **Playwright** com a arquitetura **Page Object Model (POM)** e **Fixtures customizadas**, com foco em:

* organização
* legibilidade
* reutilização
* escalabilidade

---

# Tecnologias utilizadas

* **JavaScript**
* **Playwright**
* **Page Object Model (POM)**
* **Fixtures customizadas**

---

# Estrutura do projeto

```bash
src/
├── fixtures/
│   └── pagesFixture.js
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   └── CartPage.js
│
└── tests/
    ├── login/
    │   └── login.spec.js
    │
    ├── products/
    │   └── products.spec.js
    │
    └── cart/
        └── cart.spec.js
```

---

# Page Object Model (POM)

O projeto utiliza o padrão **Page Object Model**, onde cada página da aplicação possui sua própria classe.

Cada classe contém:

* seletores
* ações
* validações

---

# Como executar o projeto

## Instalar dependências

```bash
npm install
```

---

## Executar os testes

```bash
npx playwright test
```

---

## Executar em modo UI

```bash
npx playwright test --ui
```

---

## Gerar relatório

```bash
npx playwright show-report
```

---

# Objetivo do projeto

Este projeto foi desenvolvido para praticar:

* automação E2E com Playwright
* arquitetura Page Object Model
* uso de Fixtures customizadas
* boas práticas em testes automatizados

---

# Autor

Projeto desenvolvido para estudos de automação utilizando **Playwright + POM + Fixtures**.
