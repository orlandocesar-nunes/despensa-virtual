# Despensa Virtual

Projeto de controle de despensa e lista de compras desenvolvido com HTML, CSS e JavaScript puro.

## Funcionalidades

- Cadastro de usuários, login e recuperação demonstrativa de senha.
- Cadastro, busca, filtragem, consumo e remoção de alimentos.
- Acompanhamento da validade dos alimentos.
- Sugestões de receitas com base nos alimentos cadastrados.
- Carrossel de receitas e janela com detalhes.
- Lista de compras com quantidades e marcação de itens comprados.
- Formulário de contato.
- Alternância entre tema claro e escuro.
- Layout adaptável a diferentes tamanhos de tela.

## Acessar o projeto

O projeto está disponível online pelo GitHub Pages: [Despensa Virtual](https://orlandocesar-nunes.github.io/despensa-virtual/).

## Como executar localmente

1. Clone ou baixe este repositório.
2. Abra a pasta do projeto em um editor de código, como o Visual Studio Code.
3. Inicie um servidor local, como o Live Server.
4. Acesse o endereço disponibilizado pelo servidor.

O uso de um servidor local é necessário porque o cadastro e o login utilizam a API de criptografia do navegador (`crypto.subtle`).

## Organização dos arquivos

- Os arquivos `.html` definem a estrutura das páginas.
- `css/style.css` reúne os estilos utilizados no site.
- `js/dados.js` contém o catálogo de alimentos e as receitas fixas.
- `js/comum.js` reúne funções compartilhadas entre as páginas, como armazenamento de dados, validação de campos e montagem do cabeçalho.
- Os demais arquivos da pasta `js/` controlam as funcionalidades específicas de cada página.
- `assets/` armazena as imagens utilizadas no projeto.

## Armazenamento de dados

O projeto utiliza `localStorage` para armazenar informações no navegador. Cada conta possui sua própria despensa, enquanto a lista de compras é compartilhada no navegador.

## Observações

O projeto é demonstrativo e não possui servidor ou banco de dados externo. As informações ficam armazenadas no navegador utilizado.

A recuperação de senha também é demonstrativa: o código de recuperação é exibido na própria página. Por isso, o cadastro, a autenticação e a recuperação de senha não substituem um sistema real com backend.


---


# English version

## Project description

A pantry management and shopping list application developed using HTML, CSS and vanilla JavaScript.

## Features

- User registration, login and demonstrative password recovery.
- Food registration, search, filtering, consumption and removal.
- Food expiration date tracking.
- Recipe suggestions based on registered foods.
- Recipe carousel and details window.
- Shopping list with quantities and purchased item tracking.
- Contact form.
- Light and dark theme switching.
- Responsive layout for different screen sizes.

## Access the project

The project is available online through GitHub Pages: [Virtual Pantry](https://orlandocesar-nunes.github.io/despensa-virtual/).

## How to run locally

1. Clone or download this repository.
2. Open the project folder in a code editor, such as Visual Studio Code.
3. Start a local server, such as Live Server.
4. Access the address provided by the server.

A local server is required because user registration and login use the browser's cryptographic API (`crypto.subtle`).

## File structure

- `.html` files define the structure of the pages.
- `css/style.css` contains the website styles.
- `js/dados.js` contains the food catalog and predefined recipes.
- `js/comum.js` contains functions shared across pages, such as data storage, field validation and header generation.
- The other files in the `js/` folder control page-specific features.
- `assets/` stores the images used in the project.

## Data storage

The project uses `localStorage` to store information in the browser. Each account has its own pantry, while the shopping list is shared within the browser.

## Notes

This is a demonstration project and does not use an external server or database. All information is stored in the browser being used.

Password recovery is also demonstrative: the recovery code is displayed directly on the page. Therefore, registration, authentication and password recovery are not substitutes for a real backend system.