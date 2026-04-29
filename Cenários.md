# 📄 README — BDD Test Scenarios

Automação de testes **End-to-End (E2E)** utilizando **Playwright** na aplicação de demonstração **Sauce Demo**.

Os cenários abaixo seguem o padrão **BDD** utilizando **Gherkin**.

---

# 🔐 Feature: Login

```gherkin
Feature: Login
Como um usuário da aplicação
Quero realizar login
Para acessar a lista de produtos
```

### Cenário: Login válido

```gherkin
Cenário: Login com sucesso
Dado que estou na tela de login
E informo usuário "standard_user"
E informo senha "secret_sauce"
Quando clico em login
Então devo acessar a página de produtos
```

### Cenário: Usuário inválido

```gherkin
Cenário: Usuário inválido
Dado que estou na tela de login
Quando informo usuário inválido
E informo senha válida
E clico em login
Então devo ver uma mensagem de erro
```

### Cenário: Senha inválida

```gherkin
Cenário: Senha inválida
Dado que estou na tela de login
Quando informo usuário válido
E informo senha inválida
E clico em login
Então devo ver uma mensagem de erro
```

### Cenário: Usuário vazio

```gherkin
Cenário: Usuário obrigatório
Dado que estou na tela de login
Quando não informo usuário
E clico em login
Então devo ver a mensagem "Username is required"
```

### Cenário: Senha vazia

```gherkin
Cenário: Senha obrigatória
Dado que estou na tela de login
Quando informo usuário válido
E não informo senha
E clico em login
Então devo ver a mensagem "Password is required"
```

### Cenário: Usuário e Senha vazios

```gherkin
Cenário: Usuário e senha obrigatórios
Dado que estou na tela de login
Quando não informo usuário
E não informo senha
E clico em login
Então devo ver a mensagem "Username is required"
```

---

# 🛍 Feature: Ordenação de Produtos

```gherkin
Feature: Ordenação de produtos
Como usuário
Quero ordenar os produtos
Para visualizar itens de forma organizada
```

### Cenário: Ordenar produtos A → Z

```gherkin
Cenário: Ordenar por nome crescente
Dado que estou na lista de produtos
Quando seleciono "Name (A to Z)"
Então os produtos devem aparecer em ordem alfabética
```

### Cenário: Ordenar produtos Z → A

```gherkin
Cenário: Ordenar por nome decrescente
Dado que estou na lista de produtos
Quando seleciono "Name (Z to A)"
Então os produtos devem aparecer em ordem alfabética inversa
```

### Cenário: Ordenar por preço decrescente

```gherkin
Cenário: Ordenar por preço decrescente
Dado que estou na lista de produtos
Quando seleciono "Price (high to low)"
Então os produtos devem aparecer do maior para o menor preço
```

### Cenário: Ordenar por preço crescente

```gherkin
Cenário: Ordenar por preço crescente
Dado que estou na lista de produtos
Quando seleciono "Price (low to high)"
Então os produtos devem aparecer do menor para o maior preço
```

---

# 🛒 Feature: Carrinho de Compras

```gherkin
Feature: Carrinho de compras
Como usuário
Quero gerenciar produtos no carrinho
Para realizar uma compra
```

### Cenário: Adicionar produtos ao carrinho

```gherkin
Cenário: Adicionar produtos
Dado que estou logado
Quando adiciono três produtos
Então o carrinho deve mostrar 3 itens
```

### Cenário: Visualizar produtos no carrinho

```gherkin
Cenário: Visualizar carrinho
Dado que tenho produtos no carrinho
Quando acesso o carrinho
Então devo ver os produtos adicionados
```

### Cenário: Adicionar e remover produto

```gherkin
Cenário: Adicionar e remover o mesmo produto
Dado que estou na página de produtos
Quando adiciono um produto
E removo o produto
Então o carrinho deve ficar vazio
```

---

# 🛒 Feature: API Login

```gherkin
Feature: API - Login
Como um cliente da API
Quero autenticar no sistema
Para acessar recursos protegidos
```

### Cenário: Login com sucesso via API

```gherkin
Cenário: Login válido via API
Dado que possuo um usuário válido
Quando envio uma requisição de login com email "fulano@qa.com" e senha "teste"
Então a API deve retornar status 200
E a mensagem deve ser "Login realizado com sucesso"
```

### Cenário: Senha incorreta via API

```gherkin
Cenário: Senha inválida via API
Dado que possuo um usuário válido
Quando envio uma requisição de login com email "fulano@qa.com" e senha "SenhaIncorreta"
Então a API deve retornar status 401
E a mensagem deve ser "Email e/ou senha inválidos"
```

### Cenário: API - Produtos

```gherkin
Feature: API - Produtos
Como um cliente autenticado
Quero gerenciar produtos
Para manter o catálogo atualizado
```


# 🧪 Tecnologias utilizadas

* Cypress
* JavaScript
* BDD
* Gherkin