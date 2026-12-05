
# Despensa Virtual

Projeto de controle de despensa e lista de compras desenvolvido com HTML, CSS e JavaScript puro, sem a utilização de frameworks. O site permite cadastrar os produtos disponíveis em casa, acompanhar suas datas de validade, consultar sugestões de receitas e organizar uma lista de compras.

A proposta é reunir essas funcionalidades em um só lugar, facilitando a organização dos produtos e ajudando a aproveitar os alimentos antes que vençam.

## Acessar o projeto

O projeto está disponível online pelo GitHub Pages:

[Despensa Virtual](https://orlandocesar-nunes.github.io/despensa-virtual/)

## Funcionalidades

- Cadastro de usuários, login e recuperação demonstrativa de senha.
- Cadastro, busca, filtragem, consumo e remoção de alimentos e produtos.
- Acompanhamento das datas de validade por meio de alertas visuais.
- Sugestões de receitas com base nos alimentos próximos do vencimento.
- Carrossel de imagens e janela com ingredientes e modo de preparo das receitas.
- Lista de compras com quantidades e marcação de itens comprados.
- Formulário de contato.
- Alternância entre tema claro e escuro.
- Recursos de acessibilidade, como alto contraste, leitura de textos e integração com VLibras.
- Layout adaptável a diferentes tamanhos de tela.

## Como utilizar

- Acesse o site e utilize os links de navegação para entrar nas demais páginas.
- Crie uma conta informando nome, e-mail e senha.
- Realize o login.
- Em Alimentos, selecione uma categoria, escolha um alimento, informe a quantidade, a unidade de medida e a data de validade. Depois, consulte os itens cadastrados, pesquise, filtre por categoria, registre o consumo de uma unidade ou remova produtos.
- Consulte as sugestões apresentadas com base nos alimentos próximos do vencimento. Selecione uma receita para visualizar seus ingredientes e modo de preparo.
- Na Lista de Compras, adicione os produtos que deseja comprar, informe as quantidades e marque os itens conforme forem adquiridos.
- Em Contato, utilize o formulário para enviar uma mensagem.

O site também permite alternar entre os temas claro e escuro e utilizar os recursos disponíveis na barra de acessibilidade.

## Como executar localmente

1. Clone ou baixe este repositório.
2. Abra a pasta do projeto em um editor de código, como o Visual Studio Code.
3. Inicie um servidor local, como o Live Server.
4. Acesse o endereço disponibilizado pelo servidor.

A utilização de um servidor local é necessária porque o cadastro e o login utilizam a API de criptografia do navegador (`crypto.subtle`).

## Organização dos arquivos

A estrutura principal do projeto está organizada da seguinte maneira:

```text
despensa-virtual/
│
├── index.html
├── alimentos.html
├── receitas.html
├── lista.html
├── cadastro.html
├── login.html
├── recuperar-senha.html
├── contato.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── acessibilidade.js
│   ├── alimentos.js
│   ├── cadastro-usuario.js
│   ├── comum.js
│   ├── contato.js
│   ├── dados.js
│   ├── lista.js
│   ├── login.js
│   ├── receitas.js
│   ├── recuperar-senha.js
│   └── tema.js
│
└── assets/
    └── imagens utilizadas no projeto
```

### Função dos principais arquivos

**Arquivos HTML:**

- `index.html`: estrutura da página inicial.
- `alimentos.html`: página de cadastro e consulta dos produtos da despensa.
- `receitas.html`: página de sugestões e detalhes das receitas.
- `lista.html`: página da lista de compras.
- `cadastro.html`: formulário de criação de usuários.
- `login.html`: página de acesso à conta.
- `recuperar-senha.html`: página de recuperação demonstrativa de senha.
- `contato.html`: formulário de contato.

**Arquivos CSS e JavaScript:**

- `css/style.css`: reúne os estilos e a organização visual das páginas.
- `js/dados.js`: contém o catálogo de alimentos e as receitas cadastradas no projeto.
- `js/comum.js`: reúne funções compartilhadas entre as páginas, como armazenamento de dados, validação de campos e montagem do cabeçalho.
- `js/alimentos.js`: controla o cadastro, a consulta, os filtros, o consumo e a remoção dos produtos.
- `js/receitas.js`: controla a exibição e a seleção das receitas.
- `js/lista.js`: controla as funcionalidades da lista de compras.
- `js/cadastro-usuario.js`: controla o cadastro de usuários.
- `js/login.js`: controla o processo de login.
- `js/recuperar-senha.js`: controla a recuperação demonstrativa de senha.
- `js/contato.js`: controla o formulário de contato.
- `js/acessibilidade.js`: controla os recursos de acessibilidade.
- `js/tema.js`: controla a alternância entre os temas claro e escuro.

A pasta `assets/` contém as imagens utilizadas nas páginas, incluindo imagens dos alimentos e das receitas.

## Armazenamento de dados

O projeto utiliza `localStorage` para armazenar informações diretamente no navegador. Cada conta possui sua própria despensa, enquanto a lista de compras é compartilhada no navegador utilizado.

As senhas são processadas por meio da API de criptografia do navegador (`crypto.subtle`). O projeto não utiliza servidor ou banco de dados externo.

## Observações

O projeto possui caráter demonstrativo. A recuperação de senha também é demonstrativa, pois o código de recuperação é exibido na própria página. Portanto, o cadastro, a autenticação e a recuperação de senha não substituem um sistema real com backend.

---

# Virtual Pantry

## Project description

Virtual Pantry is a pantry management and shopping list application developed using HTML, CSS and vanilla JavaScript, without frameworks. The website allows users to register products available at home, track expiration dates, view recipe suggestions and organize a shopping list.

The goal is to bring these features together in one place, making it easier to organize products and use food before it expires.

## Access the project

The project is available online through GitHub Pages:

[Virtual Pantry](https://orlandocesar-nunes.github.io/despensa-virtual/)

## Features

- User registration, login and demonstrative password recovery.
- Product registration, search, filtering, consumption and removal.
- Expiration date tracking through visual alerts.
- Recipe suggestions based on foods nearing their expiration dates.
- Recipe image carousel and details window with ingredients and preparation instructions.
- Shopping list with quantities and purchased item tracking.
- Contact form.
- Light and dark theme switching.
- Accessibility features, including high contrast, text-to-speech and VLibras integration.
- Responsive layout for different screen sizes.

## How to use

- Access the website and use the navigation links to visit the other pages.
- Create an account by providing your name, email and password.
- Log in.
- On the Foods page, select a category and a food item, then enter the quantity, measurement unit and expiration date. You can then view registered items, search, filter by category, register the consumption of one unit or remove products.
- View the recipe suggestions based on foods nearing their expiration dates. Select a recipe to see its ingredients and preparation instructions.
- On the Shopping List page, add the products you want to buy, enter their quantities and mark them as purchased when acquired.
- On the Contact page, use the form to send a message.

The website also allows users to switch between light and dark themes and use the features available in the accessibility toolbar.

## How to run locally

1. Clone or download this repository.
2. Open the project folder in a code editor, such as Visual Studio Code.
3. Start a local server, such as Live Server.
4. Access the address provided by the server.

A local server is required because registration and login use the browser's cryptographic API (`crypto.subtle`).

## File structure

The main project structure is organized as follows:

```text
despensa-virtual/
│
├── index.html
├── alimentos.html
├── receitas.html
├── lista.html
├── cadastro.html
├── login.html
├── recuperar-senha.html
├── contato.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── acessibilidade.js
│   ├── alimentos.js
│   ├── cadastro-usuario.js
│   ├── comum.js
│   ├── contato.js
│   ├── dados.js
│   ├── lista.js
│   ├── login.js
│   ├── receitas.js
│   ├── recuperar-senha.js
│   └── tema.js
│
└── assets/
    └── project images
```

### Main files

**HTML files:**

- `index.html`: home page structure.
- `alimentos.html`: product registration and pantry management page.
- `receitas.html`: recipe suggestions and details page.
- `lista.html`: shopping list page.
- `cadastro.html`: user registration form.
- `login.html`: login page.
- `recuperar-senha.html`: demonstrative password recovery page.
- `contato.html`: contact form.

**CSS and JavaScript files:**

- `css/style.css`: contains the website styles and visual layout.
- `js/dados.js`: contains the food catalog and predefined recipes.
- `js/comum.js`: contains shared functions, such as data storage, field validation and header generation.
- `js/alimentos.js`: controls product registration, search, filtering, consumption and removal.
- `js/receitas.js`: controls recipe display and selection.
- `js/lista.js`: controls shopping list features.
- `js/cadastro-usuario.js`: controls user registration.
- `js/login.js`: controls the login process.
- `js/recuperar-senha.js`: controls demonstrative password recovery.
- `js/contato.js`: controls the contact form.
- `js/acessibilidade.js`: controls accessibility features.
- `js/tema.js`: controls light and dark theme switching.

The `assets/` folder contains the images used throughout the website, including food and recipe images.

## Data storage

The project uses `localStorage` to store information directly in the browser. Each account has its own pantry, while the shopping list is shared within the browser being used.

Passwords are processed using the browser's cryptographic API (`crypto.subtle`). The project does not use an external server or database.

## Notes

This is a demonstration project. Password recovery is also demonstrative, as the recovery code is displayed directly on the page. Therefore, registration, authentication and password recovery are not substitutes for a real backend system.
