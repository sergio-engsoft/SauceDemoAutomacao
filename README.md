![CI](https://github.com/sergio-engsoft/SauceDemoAutomacao/actions/workflows/main.yml/badge.svg?branch=main)
![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![License](https://img.shields.io/badge/license-Apache%202.0-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ESM-yellow)


# 🧪 Desafio Técnico Auvo — Automação de Testes com Playwright

![alt text](<gif SauceDemo.gif>)

Este projeto é uma **prova de conceito de automação de testes end-to-end** desenvolvida para o site [SauceDemo](https://www.saucedemo.com/), como parte de um desafio técnico.

O objetivo é validar os principais fluxos de um e-commerce (login, navegação e pesquisa, validação do produto, checkout, ordenação e detalhes de produtos), garantindo **cobertura de cenários positivos e negativos**.

---

## ⚙️ Tecnologias Utilizadas

- **Framework:** [Playwright](https://playwright.dev/) com `@playwright/test`
- **Linguagem:** JavaScript (ESM)
- **Arquitetura:** Page Object Model (POM)
- **Relatórios:** Allure + Playwright HTML
- **CI/CD:** GitHub Actions

---

## 📂 Estrutura do Projeto

```
desafio-auvo-playwright/
├── tests/
│   ├── pages/              # Page Objects
│   ├── specs/              # Cenários de teste 
│   └── fixtures/           # Massa de dados
├── .github/workflows/ci.yml # Pipeline CI/CD
├── playwright.config.js     # Configuração do Playwright
├── package.json             # Dependências e scripts
└── README.md                # Documentação
```

---

## ▶️ Execução dos Testes

### Pré-requisitos

- **Node.js 18+**
- **npm** (vem junto com Node)
- **Allure Commandline** (para visualizar relatórios Allure)
  ```bash
  npm install -g allure-commandline --save-dev
  ```

### Instalar dependências do projeto
```bash
npm install
npm run install-browsers
```

### Rodar todos os testes (headless)
```bash
npm test
```

### Rodar em modo visível (headed)
```bash
npm run test:headed
```

### Ver relatório HTML do Playwright
```bash
npm run show-report
```

### Gerar e abrir relatório Allure
```bash
npm run allure:generate
npm run allure:open
```

---

## ✅ Cenários Cobertos

### Fluxo de Login e Logout
- Login com sucesso
- Login com credenciais incorretas
- Login com usuário bloqueado
- Login com campos obrigatórios vazios (usuário e senha)
- Logout com sucesso

### Fluxo de Carrinho
- Adicionar e remover produto na tela de produtos
- Adicionar múltiplos produtos
- Acessar o carrinho e validar itens
- Remover itens dentro do carrinho
- Continuar comprando e voltar para a tela de produtos

### Fluxo de Checkout
- Iniciar checkout com sucesso
- Preencher informações de cliente e prosseguir
- Finalizar compra com sucesso
- Erros ao deixar campos obrigatórios vazios (First Name, Last Name, Postal Code)
- Cancelar checkout e voltar ao carrinho

### Fluxo de Produtos e Ordenação
- Validar informações de produto (nome, descrição, preço) na lista e na tela de detalhes
- Ordenar produtos por nome (A-Z e Z-A)
- Ordenar produtos por preço (menor-maior e maior-menor)

---

##  🧠 Planejamento e Estratégia de Testes
Antes da automação, foi realizado um planejamento completo de testes para garantir uma cobertura estratégica e alinhada aos objetivos de negócio. Este processo, documentado em um relatório técnico detalhado, incluiu:

 * Análise de Requisitos e Histórias de Usuário: As funcionalidades da aplicação foram traduzidas em Histórias de Usuário (User Stories) para capturar a perspectiva do cliente.
   
 * Definição de Critérios de Aceitação: Para cada história, foram definidos Critérios de Aceitação claros, que serviram como base para a validação dos testes.
   
 * Criação de Casos de Teste Manuais: Foram escritos 26 casos de teste detalhados em formato Gherkin (Dado-Quando-Então), descrevendo passo a passo as ações e os resultados esperados para cada cenário.    

Essa fase de planejamento manual foi fundamental para guiar o desenvolvimento dos scripts automatizados, garantindo que a automação estivesse focada nos fluxos de maior valor e risco para a aplicação.

 [Documentação tecnica SauceDemo.pdf](https://docs.google.com/document/d/1fhQWC1KsKy6bE_dWnv7czucsNw2uJl6uW9FfrsjktiQ/edit?usp=sharing)

##  ⚙️ Integração Contínua (CI/CD)

O projeto utiliza GitHub Actions para automação da Integração Contínua. O workflow, definido em `.github/workflows/ci.yml`, é acionado a cada `push` e `pull request` para a branch `main`, garantindo que a qualidade do código seja verificada automaticamente.

## 📜 Licença

Este projeto está licenciado sob a Licença Apache 2.0. Veja o arquivo(LICENSE.md) para mais detalhes.

## Links Úteis 🔗

* **Documentação Tecnica:** [Documentação tecnica SauceDemo.pdf](https://docs.google.com/document/d/1fhQWC1KsKy6bE_dWnv7czucsNw2uJl6uW9FfrsjktiQ/edit?usp=sharing)
* **Aplicação Testada:** [https://www.saucedemo.com/](https://www.saucedemo.com/)
* **Repositório no GitHub:** [https://github.com/sergio-engsoft?tab=repositories](https://github.com/sergio-engsoft?tab=repositories)
* **Meu LinkedIn:** [https://www.linkedin.com/in/sergio-dos-santos-soares/](https://www.linkedin.com/in/sergio-dos-santos-soares/)
* **E-mail:** sergiodossantossoares@hotmail.com
